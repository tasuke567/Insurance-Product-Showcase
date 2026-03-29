// Skeleton loader for product detail page
export default function ProductDetailLoading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-pulse">
      {/* Breadcrumb skeleton */}
      <div className="flex items-center gap-2 mb-6">
        <div className="h-4 bg-gray-200 rounded w-12" />
        <div className="h-4 bg-gray-200 rounded w-2" />
        <div className="h-4 bg-gray-200 rounded w-24" />
        <div className="h-4 bg-gray-200 rounded w-2" />
        <div className="h-4 bg-gray-200 rounded w-32" />
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Image skeleton */}
        <div className="aspect-[3/2] bg-gray-200 rounded-2xl" />

        {/* Info skeleton */}
        <div className="space-y-4">
          <div className="h-6 bg-gray-200 rounded-full w-24" />
          <div className="h-8 bg-gray-200 rounded w-3/4" />
          <div className="h-8 bg-gray-200 rounded w-1/2" />
          <div className="space-y-2 pt-2">
            <div className="h-4 bg-gray-200 rounded" />
            <div className="h-4 bg-gray-200 rounded w-5/6" />
          </div>
          <div className="grid grid-cols-2 gap-4 pt-4">
            <div className="h-20 bg-gray-200 rounded-xl" />
            <div className="h-20 bg-gray-200 rounded-xl" />
          </div>
          <div className="space-y-3 pt-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex gap-3">
                <div className="h-5 w-5 bg-gray-200 rounded-full flex-shrink-0" />
                <div className="h-5 bg-gray-200 rounded flex-grow" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
