import { Product, ProductFilters } from "@/types";

// ─── Product Filtering ────────────────────────────────────────────────────────

export function filterProducts(
  products: Product[],
  filters: Partial<ProductFilters>
): Product[] {
  let result = [...products];

  if (filters.category && filters.category !== "all") {
    result = result.filter((p) => p.category === filters.category);
  }

  if (filters.minPrice !== undefined && filters.minPrice > 0) {
    result = result.filter((p) => p.price >= filters.minPrice!);
  }

  if (filters.maxPrice !== undefined && filters.maxPrice < Infinity) {
    result = result.filter((p) => p.price <= filters.maxPrice!);
  }

  if (filters.search && filters.search.trim()) {
    const q = filters.search.toLowerCase().trim();
    result = result.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }

  return result;
}

// ─── Pagination ───────────────────────────────────────────────────────────────

export const PRODUCTS_PER_PAGE = 12;

export function paginateProducts<T>(
  items: T[],
  page: number,
  perPage = PRODUCTS_PER_PAGE
): { items: T[]; totalPages: number; total: number } {
  const totalPages = Math.ceil(items.length / perPage);
  const safePage = Math.max(1, Math.min(page, totalPages || 1));
  const start = (safePage - 1) * perPage;
  const end = start + perPage;
  return {
    items: items.slice(start, end),
    totalPages,
    total: items.length,
  };
}

// ─── Formatting ───────────────────────────────────────────────────────────────

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
}

export function formatCategory(category: string): string {
  return category
    .split(" ")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength).trim() + "…";
}

// ─── Price Range ──────────────────────────────────────────────────────────────

export function getMaxPrice(products: Product[]): number {
  if (!products.length) return 1000;
  return Math.ceil(Math.max(...products.map((p) => p.price)));
}

// ─── URL Params ───────────────────────────────────────────────────────────────

export function buildProductsUrl(
  params: Partial<ProductFilters>
): string {
  const searchParams = new URLSearchParams();
  if (params.sort) searchParams.set("sort", params.sort);
  if (params.category && params.category !== "all")
    searchParams.set("category", params.category);
  if (params.search) searchParams.set("search", params.search);
  if (params.page && params.page > 1)
    searchParams.set("page", String(params.page));
  if (params.minPrice && params.minPrice > 0)
    searchParams.set("minPrice", String(params.minPrice));
  if (params.maxPrice && params.maxPrice < Infinity)
    searchParams.set("maxPrice", String(params.maxPrice));
  const query = searchParams.toString();
  return `/products${query ? `?${query}` : ""}`;
}
