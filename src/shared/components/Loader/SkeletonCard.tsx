export default function SkeletonCard() {
  return (
    <div className="animate-pulse overflow-hidden rounded-3xl border border-slate-200 bg-white">
      <div className="h-36 bg-slate-200" />

      <div className="space-y-3 p-4">
        <div className="h-4 w-3/4 rounded bg-slate-200" />
        <div className="h-3 w-1/2 rounded bg-slate-200" />

        <div className="flex justify-between">
          <div className="h-5 w-20 rounded bg-slate-200" />
          <div className="h-5 w-16 rounded bg-slate-200" />
        </div>

        <div className="h-10 rounded-2xl bg-slate-200" />
      </div>
    </div>
  )
}