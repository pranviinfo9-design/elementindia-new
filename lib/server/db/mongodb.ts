import { MongoClient, type Db } from "mongodb";

declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
  // eslint-disable-next-line no-var
  var _mongoUnavailableUntil: number | undefined;
}

/** Driver timeouts — DNS SRV can still hang longer than these alone. */
const CLIENT_OPTIONS = {
  maxPoolSize: 5,
  serverSelectionTimeoutMS: 2500,
  connectTimeoutMS: 2500,
  socketTimeoutMS: 8000,
};

/** Hard cap so pages never wait on stuck Atlas DNS (querySrv). */
const CONNECT_HARD_TIMEOUT_MS = 2500;

/** After a failure, skip Mongo for a bit and use seed/empty fallbacks. */
const UNAVAILABLE_COOLDOWN_MS = 60_000;

export function isMongoConfigured() {
  return Boolean(process.env.MONGODB_URI?.trim());
}

export function getMongoDatabaseName(): string | undefined {
  const explicit = process.env.MONGODB_DB?.trim();
  if (explicit) return explicit;

  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) return undefined;

  const match = uri.match(/mongodb(?:\+srv)?:\/\/[^/]+\/([^/?]+)/i);
  return match?.[1] ? decodeURIComponent(match[1]) : undefined;
}

export function resetMongoClient() {
  global._mongoClientPromise = undefined;
}

function markUnavailable() {
  global._mongoUnavailableUntil = Date.now() + UNAVAILABLE_COOLDOWN_MS;
  resetMongoClient();
}

function isCircuitOpen() {
  return Date.now() < (global._mongoUnavailableUntil ?? 0);
}

function withTimeout<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error(`${label} timed out after ${ms}ms`));
    }, ms);

    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (err) => {
        clearTimeout(timer);
        reject(err);
      },
    );
  });
}

function getClientPromise() {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    throw new Error("MONGODB_URI is not set in environment variables.");
  }

  if (!global._mongoClientPromise) {
    global._mongoClientPromise = MongoClient.connect(uri, CLIENT_OPTIONS).catch((err) => {
      resetMongoClient();
      throw err;
    });
  }

  return global._mongoClientPromise;
}

export async function getDb(): Promise<Db> {
  if (!isMongoConfigured()) {
    throw new Error("MONGODB_URI is not set in environment variables.");
  }

  if (isCircuitOpen()) {
    throw new Error("MongoDB temporarily unavailable (circuit open after recent timeout)");
  }

  try {
    const client = await withTimeout(
      getClientPromise(),
      CONNECT_HARD_TIMEOUT_MS,
      "MongoDB connect",
    );
    const dbName = getMongoDatabaseName();
    return dbName ? client.db(dbName) : client.db();
  } catch (err) {
    markUnavailable();
    throw err;
  }
}

/** Ping MongoDB; returns false when not configured or unreachable. */
export async function pingMongo(): Promise<{ ok: boolean; dbName?: string; error?: string }> {
  if (!isMongoConfigured()) {
    return { ok: false, error: "MONGODB_URI is not set" };
  }

  try {
    const db = await getDb();
    await withTimeout(db.command({ ping: 1 }), CONNECT_HARD_TIMEOUT_MS, "MongoDB ping");
    return { ok: true, dbName: db.databaseName };
  } catch (err) {
    markUnavailable();
    const message = err instanceof Error ? err.message : "MongoDB connection failed";
    return { ok: false, dbName: getMongoDatabaseName(), error: message };
  }
}

export const PRODUCTS_COLLECTION = "products";
export const BLOGS_COLLECTION = "blogs";
export const PRODUCT_CATEGORIES_COLLECTION = "product_categories";
export const CUSTOMERS_COLLECTION = "customers";
