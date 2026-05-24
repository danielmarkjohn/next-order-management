import {
  createOrderFetcher,
} from "../fetchers/create-order.fetcher"

export async function createOrderService(
  productId: string
) {
  return createOrderFetcher({
    product_id: productId,
    customer_id:
      "59b99db4cfa9a34dcd7885b6",
    quantity: 1,
  })
}