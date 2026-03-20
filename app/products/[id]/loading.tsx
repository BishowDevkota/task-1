export default function ProductLoading() {
  return (
    <div className="min-h-screen bg-cream">
      <div className="border-b border-ink-100 bg-parchment">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="h-4 skeleton rounded w-64" />
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="aspect-square skeleton" />
          <div className="space-y-6">
            <div className="h-3 skeleton rounded w-24" />
            <div className="h-8 skeleton rounded w-full" />
            <div className="h-8 skeleton rounded w-2/3" />
            <div className="h-12 skeleton rounded w-28" />
            <div className="space-y-2 mt-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className={`h-4 skeleton rounded w-${['full','5/6','full','4/5'][i-1]}`} />
              ))}
            </div>
            <div className="h-14 skeleton rounded mt-6" />
          </div>
        </div>
      </div>
    </div>
  );
}
