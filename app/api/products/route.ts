import { NextResponse } from "next/server";
import { listProducts } from "@/lib/server/catalog-store";

export async function GET() {
  try {
    const products = await listProducts();
    return NextResponse.json(
      { products },
      { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } },
    );
  } catch {
    return NextResponse.json({ products: [] });
  }
}
