import { ProductGridSkeleton } from "@/components/products/ProductCardSkeleton";

export default function ProductsLoading() {
  return (
    <div className="min-h-screen bg-cream">
      <div className="border-b border-ink-100 bg-parchment">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="h-8 skeleton rounded w-32" />
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex gap-8">
          <div className="hidden lg:block w-64 flex-shrink-0 space-y-6">
            <div className="h-4 skeleton rounded w-20" />
            <div className="h-10 skeleton rounded" />
            <div className="h-4 skeleton rounded w-20 mt-4" />
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-8 skeleton rounded" />
            ))}
          </div>
          <div className="flex-1">
            <ProductGridSkeleton count={12} />
          </div>
        </div>
      </div>
    </div>
  );
}
