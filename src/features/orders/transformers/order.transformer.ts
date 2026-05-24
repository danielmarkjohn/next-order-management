import {
  Order,
  OrderDTO,
} from "../types/order.types"

export function transformOrder(
  dto: OrderDTO
): Order {
  return {
    id: dto._id,
    productId: dto.product_id,
    customerId: dto.customer_id,
    quantity: dto.quantity,
    amount: dto.amount,
    status: dto.status,
    trackingNumber: dto.tracking_number,
  }
}