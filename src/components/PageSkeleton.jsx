export function PageSkeleton() {
  return (
    <div
      aria-label="Loading page"
      className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8"
    >
      <div className="h-8 w-56 animate-pulse rounded-xl bg-slate-200" />
      <div className="mt-3 h-4 w-80 animate-pulse rounded-lg bg-slate-200" />
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, idx) => (
          <div
            key={idx}
            className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-4"
          >
            <div className="aspect-[4/3] w-full animate-pulse rounded-xl bg-slate-200" />
            <div className="mt-4 h-4 w-3/4 animate-pulse rounded bg-slate-200" />
            <div className="mt-2 h-3 w-1/2 animate-pulse rounded bg-slate-200" />
            <div className="mt-4 h-9 w-full animate-pulse rounded-xl bg-slate-200" />
          </div>
        ))}
      </div>
    </div>
  );
}
