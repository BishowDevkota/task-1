export function ProductCardSkeleton() {
  return (
    <div className="bg-white border border-ink-100 overflow-hidden">
      <div className="aspect-square skeleton" />
      <div className="p-5 space-y-3">
        <div className="h-3 skeleton rounded w-1/3" />
        <div className="h-4 skeleton rounded w-full" />
        <div className="h-4 skeleton rounded w-3/4" />
        <div className="flex items-center justify-between pt-2">
          <div className="h-6 skeleton rounded w-16" />
          <div className="h-8 skeleton rounded w-16" />
        </div>
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 12 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}
