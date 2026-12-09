type CacheEntry<T> = {
  value: T;
  expiresAt: number;
};

declare global {
  // eslint-disable-next-line no-var
  var _elemenServerCache: Map<string, CacheEntry<unknown>> | undefined;
  // eslint-disable-next-line no-var
  var _elemenInFlight: Map<string, Promise<unknown>> | undefined;
}

function getStore() {
  if (!global._elemenServerCache) {
    global._elemenServerCache = new Map();
  }
  return global._elemenServerCache;
}

function getInFlight() {
  if (!global._elemenInFlight) {
    global._elemenInFlight = new Map();
  }
  return global._elemenInFlight;
}

/**
 * In-memory TTL cache with request deduplication so concurrent SSR/API calls
 * share a single MongoDB roundtrip and subsequent reads return in <1ms.
 */
export async function cached<T>(
  key: string,
  ttlMs: number,
  loader: () => Promise<T>,
): Promise<T> {
  const store = getStore();
  const hit = store.get(key) as CacheEntry<T> | undefined;
  if (hit && Date.now() < hit.expiresAt) {
    return hit.value;
  }

  const inFlight = getInFlight();
  const existing = inFlight.get(key) as Promise<T> | undefined;
  if (existing) {
    return existing;
  }

  const promise = loader()
    .then((value) => {
      store.set(key, { value, expiresAt: Date.now() + ttlMs });
      return value;
    })
    .finally(() => {
      inFlight.delete(key);
    });

  inFlight.set(key, promise);
  return promise;
}

/** Remove all cached entries whose key starts with `prefix`. */
export function invalidateCache(prefix: string) {
  const store = getStore();
  for (const key of store.keys()) {
    if (key.startsWith(prefix)) {
      store.delete(key);
    }
  }
}
