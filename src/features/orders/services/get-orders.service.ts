import { getOrdersFetcher } from "../fetchers/get-orders.fetcher"
import { transformOrder } from "../transformers/order.transformer"

export async function getOrdersService() {
  const response =
    await getOrdersFetcher()

  return response.data.map(
    transformOrder
  )
}