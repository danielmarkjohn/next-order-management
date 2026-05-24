import { Order } from "../types/order.types"

type Props = {
  order: Order
}

export default function OrderCard({
  order,
}: Props) {
  const shipped =
    order.status === "shipped"

  return (
    <div className="rounded-3xl bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="font-bold text-slate-900">
            {order.productId}
          </h2>

          <p className="mt-1 text-xs text-slate-500">
            Order #{order.id.slice(-6)}
          </p>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            shipped
              ? "bg-emerald-100 text-emerald-700"
              : "bg-orange-100 text-orange-700"
          }`}
        >
          {order.status}
        </span>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div>
          <p className="text-xs text-slate-400">
            Amount
          </p>

          <p className="text-lg font-bold">
            ₹{order.amount}
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-400">
            Quantity
          </p>

          <p className="text-sm font-medium">
            {order.quantity}
          </p>
        </div>
      </div>

      {order.trackingNumber && (
        <div className="mt-4 rounded-2xl bg-slate-100 px-3 py-2 text-xs text-slate-600">
          Tracking: {order.trackingNumber}
        </div>
      )}
    </div>
  )
}