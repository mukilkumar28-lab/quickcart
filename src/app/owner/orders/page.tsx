"use client";

import { useState } from "react";
import Badge from "@/components/Badge";
import {
  sampleOrders,
  statusColor,
  type Order,
  type OrderStatus,
} from "@/lib/sample-owner";

export default function OwnerOrdersPage() {
  const [orders, setOrders] = useState<Order[]>(sampleOrders);

  function updateStatus(orderId: string, status: OrderStatus) {
    setOrders((previous) =>
      previous.map((order) =>
        order.id === orderId ? { ...order, status } : order
      )
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-green-700">Incoming Orders</h1>
      <p className="mt-1 text-gray-600">
        Accept, pack and mark orders ready. Changes reset on refresh for now.
      </p>

      <div className="mt-6 space-y-4">
        {orders.map((order) => (
          <div
            key={order.id}
            className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-gray-200 bg-white p-5"
          >
            <div>
              <p className="font-semibold">
                {order.id} · {order.customer}
              </p>
              <p className="text-sm text-gray-600">
                {order.itemCount} items · ₹{order.total} · pickup {order.pickupTime}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Badge color={statusColor[order.status]}>{order.status}</Badge>

              {order.status === "New" && (
                <>
                  <button
                    onClick={() => updateStatus(order.id, "Accepted")}
                    className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700"
                  >
                    Accept
                  </button>
                  <button
                    onClick={() => updateStatus(order.id, "Rejected")}
                    className="rounded-lg border border-red-500 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
                  >
                    Reject
                  </button>
                </>
              )}

              {order.status === "Accepted" && (
                <button
                  onClick={() => updateStatus(order.id, "Packing")}
                  className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700"
                >
                  Start packing
                </button>
              )}

              {order.status === "Packing" && (
                <button
                  onClick={() => updateStatus(order.id, "Ready")}
                  className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700"
                >
                  Mark ready
                </button>
              )}

              {order.status === "Ready" && (
                <span className="text-sm text-gray-500">
                  Waiting for customer QR scan
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
