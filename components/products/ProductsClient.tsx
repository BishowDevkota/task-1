"use client";

import { useState, useMemo, useEffect, useCallback, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Product, ProductFilters, SortOrder } from "@/types";
import {
  filterProducts,
  paginateProducts,
  getMaxPrice,
  buildProductsUrl,
} from "@/lib/utils";
import { ProductCard } from "./ProductCard";
import { ProductFiltersPanel } from "./ProductFiltersPanel";
import { Pagination } from "@/components/ui/Pagination";
import { ErrorMessage } from "@/components/ui/ErrorMessage";
import { SlidersHorizontal, X } from "lucide-react";

interface ProductsClientProps {
  initialProducts: Product[];
  categories: string[];
  initialFilters: Partial<ProductFilters>;
  error: string | null;
}

const PRODUCTS_PER_PAGE = 12;

export function ProductsClient({
  initialProducts,
  categories,
  initialFilters,
  error,
}: ProductsClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [filters, setFilters] = useState<ProductFilters>({
    category: initialFilters.category ?? "all",
    search: initialFilters.search ?? "",
    sort: (initialFilters.sort as SortOrder) ?? "asc",
    page: initialFilters.page ?? 1,
    minPrice: initialFilters.minPrice ?? 0,
    maxPrice: initialFilters.maxPrice ?? Infinity,
  });

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Prevent re-syncing from URL when the URL change came from us
  const isSelfUpdate = useRef(false);

  const maxPossiblePrice = useMemo(
    () => getMaxPrice(initialProducts),
    [initialProducts]
  );

  const syncUrl = useCallback(
    (newFilters: ProductFilters) => {
      isSelfUpdate.current = true;
      router.replace(buildProductsUrl(newFilters), { scroll: false });
    },
    [router]
  );

  const updateFilter = useCallback(
    <K extends keyof ProductFilters>(key: K, value: ProductFilters[K]) => {
      setFilters((prev) => {
        const updated = {
          ...prev,
          [key]: value,
          page: key !== "page" ? 1 : (value as number),
        };
        syncUrl(updated);
        return updated;
      });
    },
    [syncUrl]
  );

  // Sync state from URL only on browser back/forward (not our own router.replace)
  useEffect(() => {
    if (isSelfUpdate.current) {
      isSelfUpdate.current = false;
      return;
    }
    const rawMax = searchParams.get("maxPrice");
    const parsedMax = rawMax ? parseFloat(rawMax) : Infinity;
    setFilters({
      sort: (searchParams.get("sort") as SortOrder) ?? "asc",
      category: searchParams.get("category") ?? "all",
      search: searchParams.get("search") ?? "",
      page: parseInt(searchParams.get("page") ?? "1", 10),
      minPrice: parseFloat(searchParams.get("minPrice") ?? "0"),
      maxPrice: isNaN(parsedMax) ? Infinity : parsedMax,
    });
  }, [searchParams]);

  // Client-side filtering (runs after SSR products are passed down)
  const filtered = useMemo(
    () => filterProducts(initialProducts, filters),
    [initialProducts, filters]
  );

  const {
    items: paginatedProducts,
    totalPages,
    total,
  } = useMemo(
    () => paginateProducts(filtered, filters.page, PRODUCTS_PER_PAGE),
    [filtered, filters.page]
  );

  const activeFilterCount = [
    filters.category !== "all",
    filters.search !== "",
    filters.minPrice > 0,
    filters.maxPrice < Infinity && filters.maxPrice < maxPossiblePrice,
  ].filter(Boolean).length;

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-24">
        <ErrorMessage message={error} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream">
      {/* Sticky toolbar */}
      <div className="border-b border-ink-100 bg-parchment sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <h1 className="font-display text-2xl font-light text-ink-900">
              Products
            </h1>
            <span className="font-mono text-xs text-ink-400 bg-white border border-ink-100 px-2 py-0.5 rounded-full">
              {total}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Sort select */}
            <select
              value={filters.sort}
              onChange={(e) =>
                updateFilter("sort", e.target.value as SortOrder)
              }
              className="text-sm bg-white border border-ink-200 text-ink-700 px-3 py-2 focus:outline-none focus:border-gold transition-colors font-body"
            >
              <option value="asc">Price: Low to High</option>
              <option value="desc">Price: High to Low</option>
            </select>

            {/* Mobile filter toggle */}
            <button
              onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
              className="lg:hidden flex items-center gap-2 text-sm bg-white border border-ink-200 text-ink-700 px-3 py-2 hover:border-gold transition-colors"
            >
              <SlidersHorizontal size={14} />
              Filters
              {activeFilterCount > 0 && (
                <span className="w-4 h-4 bg-gold text-ink-950 text-[10px] font-bold rounded-full flex items-center justify-center font-mono">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Active filter chips */}
        {activeFilterCount > 0 && (
          <div className="max-w-7xl mx-auto px-6 pb-3 flex items-center gap-2 flex-wrap">
            <span className="text-xs text-ink-400">Active:</span>

            {filters.category !== "all" && (
              <FilterChip
                label={filters.category}
                onRemove={() => updateFilter("category", "all")}
              />
            )}

            {filters.search && (
              <FilterChip
                label={`"${filters.search}"`}
                onRemove={() => updateFilter("search", "")}
              />
            )}

            {(filters.minPrice > 0 ||
              (filters.maxPrice < Infinity &&
                filters.maxPrice < maxPossiblePrice)) && (
              <FilterChip
                label={`$${filters.minPrice}–${
                  filters.maxPrice < Infinity ? `$${filters.maxPrice}` : "∞"
                }`}
                onRemove={() => {
                  setFilters((prev) => {
                    const reset = {
                      ...prev,
                      minPrice: 0,
                      maxPrice: Infinity,
                      page: 1,
                    };
                    syncUrl(reset);
                    return reset;
                  });
                }}
              />
            )}

            <button
              onClick={() => {
                const reset: ProductFilters = {
                  ...filters,
                  category: "all",
                  search: "",
                  minPrice: 0,
                  maxPrice: Infinity,
                  page: 1,
                };
                setFilters(reset);
                syncUrl(reset);
              }}
              className="text-xs text-ink-400 hover:text-red-500 transition-colors ml-1"
            >
              Clear all
            </button>
          </div>
        )}
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex gap-8">
          {/* Filters sidebar */}
          <aside
            className={`
              fixed inset-0 z-40 bg-cream p-6 overflow-y-auto transition-transform duration-300
              lg:static lg:z-auto lg:bg-transparent lg:p-0 lg:w-64 lg:flex-shrink-0 lg:translate-x-0 lg:overflow-visible
              ${mobileFiltersOpen ? "translate-x-0" : "-translate-x-full"}
            `}
          >
            <div className="flex items-center justify-between mb-6 lg:hidden">
              <h2 className="font-display text-xl font-light">Filters</h2>
              <button
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
              >
                <X size={18} className="text-ink-500" />
              </button>
            </div>

            <ProductFiltersPanel
              filters={filters}
              categories={categories}
              maxPrice={maxPossiblePrice}
              onFilterChange={updateFilter}
            />
          </aside>

          {/* Mobile backdrop */}
          {mobileFiltersOpen && (
            <div
              className="fixed inset-0 bg-ink-950/30 z-30 lg:hidden"
              onClick={() => setMobileFiltersOpen(false)}
              aria-hidden="true"
            />
          )}

          {/* Products grid */}
          <div className="flex-1 min-w-0">
            {paginatedProducts.length === 0 ? (
              <div className="text-center py-24">
                <p className="font-display text-3xl font-light text-ink-400 mb-3">
                  No products found
                </p>
                <p className="text-ink-400 text-sm">
                  Try adjusting your filters
                </p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {paginatedProducts.map((product, i) => (
                    <div
                      key={product.id}
                      className="animate-slide-up"
                      style={{ animationDelay: `${(i % 12) * 0.04}s` }}
                    >
                      <ProductCard product={product} />
                    </div>
                  ))}
                </div>

                {totalPages > 1 && (
                  <div className="mt-12">
                    <Pagination
                      currentPage={filters.page}
                      totalPages={totalPages}
                      onPageChange={(p) => updateFilter("page", p)}
                    />
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function FilterChip({
  label,
  onRemove,
}: {
  label: string;
  onRemove: () => void;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 bg-white border border-ink-200 text-ink-700 text-xs px-2.5 py-1 rounded-full">
      <span className="capitalize">{label}</span>
      <button
        onClick={onRemove}
        className="text-ink-400 hover:text-ink-700 transition-colors"
        aria-label={`Remove ${label} filter`}
      >
        <X size={10} />
      </button>
    </span>
  );
}
