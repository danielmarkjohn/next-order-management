import { fetcher } from "@/shared/api/fetcher"

export interface CreateOrderRequest {
  product_id: string
  customer_id: string
  quantity: number
}

export interface CreateOrderResponse {
  status: string
  message: string
  order_id: string
  calculated_amount: number
}

export async function createOrderFetcher(
  payload: CreateOrderRequest
) {
  return fetcher<CreateOrderResponse>({
    url: "/orders/",
    method: "POST",
    data: payload,
  })
}