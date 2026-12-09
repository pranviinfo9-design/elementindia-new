import { NextResponse } from "next/server";
import { listProductCategories } from "@/lib/server/product-categories-store";

export async function GET() {
  try {
    const categories = await listProductCategories();
    return NextResponse.json(
      { categories },
      { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } },
    );
  } catch {
    return NextResponse.json({ categories: [] });
  }
}
