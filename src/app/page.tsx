import Header from "@/shared/components/Header/Header"
import CatalogGrid from "@/features/catalog/components/CatalogGrid"
import { getCatalogService } from "@/features/catalog/services/catalog.service"

export default async function HomePage() {
  const products =
    await getCatalogService()

  return (
    <main className="min-h-screen bg-slate-100">
      <Header title={"Catalog"} subtitle="Track your catalog" />
      <section className="mx-auto max-w-7xl px-5 py-6">
        <CatalogGrid products={products} />
      </section>
    </main>
  )
}