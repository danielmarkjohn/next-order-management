"use client"

import { useState } from "react"
import { createOrderService } from "@/features/orders/services/create-order.service"

type Props = {
  productId: string
}

export default function BuyButton({
  productId,
}: Props) {
  const [confirming, setConfirming] =
    useState(false)

  const [loading, setLoading] =
    useState(false)

  const [success, setSuccess] =
    useState(false)

  async function handleOrder() {
    try {
      setLoading(true)

      const response =
        await createOrderService(
          productId
        )

      if (
        response.status ===
        "accepted"
      ) {
        setSuccess(true)
      }
    } catch (error) {
      console.error(error)
      alert("Order failed")
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="rounded-2xl bg-emerald-500 py-3 text-center text-sm font-semibold text-white">
        Order Accepted ✓
      </div>
    )
  }

  if (!confirming) {
    return (
      <button
        type="button"
        onClick={() =>
          setConfirming(true)
        }
        className="w-full rounded-2xl border border-orange-500 py-3 font-semibold text-orange-500 transition hover:bg-orange-500 hover:text-white cursor-pointer"
      >
        BUY
      </button>
    )
  }

  return (
    <div className="space-y-2">
      <div className="rounded-2xl bg-orange-50 p-3 text-center text-sm text-orange-700 ">
        Confirm purchase?
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() =>
            setConfirming(false)
          }
          disabled={loading}
          className="flex-1 rounded-2xl border border-slate-300 py-3 text-sm font-medium text-slate-700"
        >
          Cancel
        </button>

        <button
          type="button"
          onClick={handleOrder}
          disabled={loading}
          className="flex-1 rounded-2xl bg-orange-500 py-3 text-sm font-semibold cursor-pointer text-white hover:bg-orange-600 disabled:opacity-50"
        >
          {loading
            ? "Processing..."
            : "Complete Order"}
        </button>
      </div>
    </div>
  )
}