import { Order } from "../types/order.types"
import OrderCard from "./OrderCard"

type Props = {
  orders: Order[]
}

export default function OrderTable({
  orders,
}: Props) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {orders.map((order) => (
        <OrderCard
          key={order.id}
          order={order}
        />
      ))}
    </div>
  )
}