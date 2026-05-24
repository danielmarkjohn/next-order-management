import {
  CatalogItemDTO,
  Product,
} from "../types/catalog.types"

export function transformCatalogItem(
  dto: CatalogItemDTO
): Product {
  return {
    id: dto.product_id,
    title: dto.name,
    category: dto.category,
    price: dto.price,
    stock: dto.stock,
    vendor: dto.vendor,
  }
}