import CatalogLoader from "@/shared/components/Loader/CatalogLoader"

export default function Loading() {
  return (
    <main className="min-h-screen bg-slate-100">
      <section className="sticky top-0 z-10 border-b bg-white">
        <div className="mx-auto max-w-7xl px-5 py-4">
          <div className="h-7 w-36 rounded bg-slate-200 animate-pulse" />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-6">
        <CatalogLoader />
      </section>
    </main>
  )
}