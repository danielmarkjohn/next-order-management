export interface CatalogItemDTO {
  product_id: string
  name: string
  category: string
  price: number
  stock: number
  vendor: string
}

export interface CatalogResponseDTO {
  status: string
  meta: {
    total_items: number
    total_pages: number
    current_page: number
    size: number
    has_next: boolean
    has_previous: boolean
  }
  data: CatalogItemDTO[]
}

export interface Product {
  id: string
  title: string
  category: string
  price: number
  stock: number
  vendor: string
}