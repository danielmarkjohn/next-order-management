import Header from "@/shared/components/Header/Header"
import CatalogGrid from "@/features/catalog/components/CatalogGrid"
import { getCatalogService } from "@/features/catalog/services/catalog.service"

export default async function HomePage() {
  const products =
    await getCatalogService()

  return (
    <main className="min-h-screen bg-slate-100">
      <Header
        title="QMS Marketplace"
        subtitle="Browse catalogue inventory"
      />

      <section className="mx-auto max-w-7xl px-5 pt-6">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-orange-500 to-red-500 p-6 text-white shadow-lg">
          <div className="space-y-3">
            <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium">
              Enterprise Commerce
            </span>

            <h1 className="max-w-xl text-3xl font-bold leading-tight">
              Discover and purchase inventory instantly
            </h1>

            <p className="max-w-lg text-sm text-orange-50">
              Browse products, place orders and track fulfillment in real time.
            </p>

            <div className="pt-2">
              <div className="rounded-2xl bg-white p-1 shadow-md">
                <input
                  disabled
                  placeholder="Search products..."
                  className="w-full rounded-2xl px-4 py-3 text-sm text-slate-700 outline-none"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-5">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <div className="rounded-3xl bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">
              Products
            </p>

            <h3 className="mt-2 text-2xl font-bold">
              {products.length}
            </h3>
          </div>

          <div className="rounded-3xl bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">
              Categories
            </p>

            <h3 className="mt-2 text-2xl font-bold">
              {
                new Set(
                  products.map(
                    (p) => p.category
                  )
                ).size
              }
            </h3>
          </div>

          <div className="rounded-3xl bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">
              Inventory
            </p>

            <h3 className="mt-2 text-2xl font-bold">
              {
                products.reduce(
                  (sum, p) =>
                    sum + p.stock,
                  0
                )
              }
            </h3>
          </div>

          <div className="rounded-3xl bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">
              Vendors
            </p>

            <h3 className="mt-2 text-2xl font-bold">
              {
                new Set(
                  products.map(
                    (p) => p.vendor
                  )
                ).size
              }
            </h3>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Recommended Products
            </h2>

            <p className="text-sm text-slate-500">
              Available catalogue inventory
            </p>
          </div>
        </div>

        <CatalogGrid products={products} />
      </section>
    </main>
  )
}