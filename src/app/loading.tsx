/** Route-level skeleton shown while the dashboard streams in. */
function Block({ className }: { className?: string }) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl bg-ink-100 skeleton-shimmer ${className ?? ""}`}
    />
  );
}

export default function Loading() {
  return (
    <div className="min-h-screen lg:pl-[280px]">
      <div className="h-[68px] border-b border-ink-200" />
      <div className="mx-auto w-full max-w-[1240px] space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <Block className="h-7 w-56" />
            <Block className="h-4 w-40" />
          </div>
          <div className="hidden gap-3 sm:flex">
            <Block className="h-10 w-32" />
            <Block className="h-10 w-28" />
            <Block className="h-10 w-28" />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
          <Block className="h-44" />
          <Block className="h-44" />
        </div>

        <div className="space-y-4">
          <Block className="h-6 w-48" />
          <Block className="h-[480px]" />
        </div>
      </div>
    </div>
  );
}
