import { fetcher } from "@/shared/api/fetcher"
import { OrdersResponseDTO } from "../types/order.types"

export async function getOrdersFetcher() {
  return fetcher<OrdersResponseDTO>({
    url: "/orders/",
    method: "GET",
  })
}