/** Suspense fallback while a route chunk loads: dark hero band + card skeletons. */
export function PageSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading page">
      <div className="h-[60svh] bg-oven" />
      <div className="shell grid gap-5 py-12 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="overflow-hidden rounded-card bg-parchment">
            <div className="skeleton aspect-[4/3]" />
            <div className="space-y-3 p-5">
              <div className="skeleton h-5 w-2/3 rounded-full" />
              <div className="skeleton h-4 w-1/3 rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
