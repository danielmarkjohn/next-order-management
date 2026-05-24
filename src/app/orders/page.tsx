import Header from "@/shared/components/Header/Header"
import OrderTable from "@/features/orders/components/OrderTable"
import { getOrdersService } from "@/features/orders/services/get-orders.service"

export default async function OrdersPage() {
  const orders =
    await getOrdersService()

  return (
    <main className="min-h-screen bg-slate-100">
      <Header
        title="Orders"
        subtitle="Track your purchases"
      />

      <section className="mx-auto max-w-7xl px-5 py-6">
        <OrderTable orders={orders} />
      </section>
    </main>
  )
}