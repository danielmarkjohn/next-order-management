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

      <div className="space-y-3 p-4">
        <div>
          <h2 className="line-clamp-1 text-lg font-bold text-slate-900">
            {product.title}
          </h2>

          <p className="text-sm text-slate-500">
            {product.vendor}           <span
              className={`rounded-full px-3 py-1 ml-8 mr-2 text-xs font-medium bg-red-100 text-red-600`}
            >
              {product.category}
            </span> <span
              className={`rounded-full px-3 py-1 text-xs font-medium ${inStock
                ? "bg-emerald-100 text-emerald-700"
                : "bg-red-100 text-red-600"
                }`}
            >
              {inStock ? "Available" : "Sold Out"}
            </span>


          </p>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-slate-900">
            ₹{product.price}
          </span>

        </div>

        <BuyButton productId={product.id} />

      </div>
    </div>
  )
}