import { Product } from "../types/catalog.types"
import BuyButton from "./BuyButton"

type Props = {
  product: Product
}

export default function ProductCard({
  product,
}: Props) {
  const inStock = product.stock > 0

  return (
    <div className="group overflow-hidden rounded-3xl bg-white shadow-sm transition hover:shadow-xl">
      <div className="relative h-40 overflow-hidden bg-gradient-to-br from-orange-300 to-red-400">
        <div className="flex h-full items-center justify-center text-5xl">
          🍔
        </div>

        <div className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-800">
          {product.category}
        </div>
      </div>

      <div className="space-y-3 p-4">
        <div>
          <h2 className="line-clamp-1 text-lg font-bold text-slate-900">
            {product.title}
          </h2>

          <p className="text-sm text-slate-500">
            {product.vendor}
          </p>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-slate-900">
            ₹{product.price}
          </span>

          <span
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              inStock
                ? "bg-emerald-100 text-emerald-700"
                : "bg-red-100 text-red-600"
            }`}
          >
            {inStock ? "Available" : "Sold Out"}
          </span>
        </div>

        <BuyButton productId={product.id} />
      </div>
    </div>
  )
}