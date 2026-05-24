import ProductCard from "./ProductCard"
import { Product } from "../types/catalog.types"

type Props = {
  products: Product[]
}

export default function CatalogGrid({
  products,
}: Props) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}
    </div>
  )
}