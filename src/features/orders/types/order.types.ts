export interface OrderDTO {
  _id: string
  product_id: string
  customer_id: string
  quantity: number
  amount: number
  status: string
  tracking_number?: string
}

export interface OrdersResponseDTO {
  status: string
  data: OrderDTO[]
}

export interface Order {
  id: string
  productId: string
  customerId: string
  quantity: number
  amount: number
  status: string
  trackingNumber?: string
}