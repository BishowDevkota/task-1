import type { Metadata } from "next";
import { Suspense } from "react";
import { productsApi } from "@/lib/api";
import { ProductsClient } from "@/components/products/ProductsClient";
import { ProductGridSkeleton } from "@/components/products/ProductCardSkeleton";
import { ProductsPageProps, SortOrder } from "@/types";

function getString(val: string | string[] | undefined): string | undefined {
  if (Array.isArray(val)) return val[0];
  return val;
}

export async function generateMetadata({
  searchParams,
}: ProductsPageProps): Promise<Metadata> {
  // Next.js 15: await the searchParams Promise
  const sp = await searchParams;
  const category = getString(sp.category);
  const title = category
    ? `${category.charAt(0).toUpperCase() + category.slice(1)} — Products`
    : "All Products";
  return {
    title,
    description: `Browse our curated collection${category ? ` of ${category}` : ""}`,
  };
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  // Next.js 15: await the searchParams Promise
  const sp = await searchParams;

  const sort = (getString(sp.sort) as SortOrder) || "asc";

  // SSR: fetch products and categories server-side in parallel
  const [productsResult, categoriesResult] = await Promise.all([
    productsApi.getAll(sort),
    productsApi.getCategories(),
  ]);

  const products = productsResult.data ?? [];
  const categories = categoriesResult.data ?? [];
  const error = productsResult.error?.message ?? null;

  const rawMax = getString(sp.maxPrice);
  const parsedMax = rawMax ? parseFloat(rawMax) : Infinity;

  // Parse initial filter state from URL params to hydrate client
  const initialFilters = {
    category: getString(sp.category) ?? "all",
    search: getString(sp.search) ?? "",
    sort,
    page: parseInt(getString(sp.page) ?? "1", 10),
    minPrice: parseFloat(getString(sp.minPrice) ?? "0"),
    maxPrice: isNaN(parsedMax) ? Infinity : parsedMax,
  };

  return (
    // Suspense required because ProductsClient uses useSearchParams()
    <Suspense
      fallback={
        <div className="min-h-screen bg-cream">
          <div className="border-b border-ink-100 bg-parchment">
            <div className="max-w-7xl mx-auto px-6 py-4">
              <div className="h-8 skeleton rounded w-32" />
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-6 py-8">
            <ProductGridSkeleton count={12} />
          </div>
        </div>
      }
    >
      <ProductsClient
        initialProducts={products}
        categories={categories}
        initialFilters={initialFilters}
        error={error}
      />
    </Suspense>
  );
}
