import type { ProductCategoryItem } from "@/lib/catalog-types";

const TTL_MS = 60_000;

let cachedCategories: ProductCategoryItem[] | null = null;
let cachedAt = 0;
let inFlight: Promise<ProductCategoryItem[]> | null = null;

/**
 * Shared client-side fetcher for `/api/product-categories` so MainNav and
 * ProductsCatalog deduplicate into a single network request per minute.
 */
export async function fetchProductCategoriesClient(): Promise<ProductCategoryItem[]> {
  if (cachedCategories && Date.now() - cachedAt < TTL_MS) {
    return cachedCategories;
  }

  if (!inFlight) {
    inFlight = fetch("/api/product-categories")
      .then((res) => (res.ok ? res.json() : { categories: [] }))
      .then((data) => {
        const categories = (data.categories || []) as ProductCategoryItem[];
        cachedCategories = categories;
        cachedAt = Date.now();
        return categories;
      })
      .catch(() => cachedCategories ?? [])
      .finally(() => {
        inFlight = null;
      });
  }

  return inFlight;
}
