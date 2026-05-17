"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams } from "next/navigation";
import { fetchOrder, Order } from "@/lib/api";
import OrderStatusBadge from "@/components/OrderStatusBadge";
import Link from "next/link";
import Image from "next/image";

const POLL_INTERVAL_MS = 5000;

export default function OrderStatusPage() {
  const params = useParams();
  const id = params?.id as string;

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const loadOrder = useCallback(async () => {
    try {
      const data = await fetchOrder(id);
      setOrder(data);
      setLastUpdated(new Date());
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to load order");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadOrder();
    const interval = setInterval(loadOrder, POLL_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [loadOrder]);

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="animate-spin text-4xl mb-4">🌀</div>
        <p className="text-gray-500">Loading your order…</p>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="text-5xl mb-4">😕</div>
        <h2 className="text-xl font-bold text-gray-800 mb-2">Order not found</h2>
        <p className="text-gray-500 text-sm mb-6">{error}</p>
        <Link href="/" className="btn-primary inline-block">Go to Menu</Link>
      </div>
    );
  }

  const isDelivered = order.status === "Delivered";

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className={`rounded-2xl p-6 mb-6 text-white ${isDelivered ? "bg-green-500" : "bg-orange-500"}`}>
        <p className="text-sm font-medium opacity-90">Order #{order.id.slice(0, 8).toUpperCase()}</p>
        <h1 className="text-2xl font-bold mt-1">
          {isDelivered ? "Order Delivered! 🎉" : "Tracking Your Order"}
        </h1>
        <p className="text-sm mt-1 opacity-80">
          Placed on {new Date(order.createdAt).toLocaleString()}
        </p>
        {lastUpdated && (
          <p className="text-xs mt-2 opacity-70">
            {isDelivered ? "Delivered at" : "Last updated:"} {lastUpdated.toLocaleTimeString()}
            {!isDelivered && (
              <span className="ml-2 inline-flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                Live
              </span>
            )}
          </p>
        )}
      </div>

      {/* Status tracker */}
      <div className="card p-6 mb-5">
        <h2 className="font-semibold text-gray-800 mb-5">Order Status</h2>
        <OrderStatusBadge status={order.status} />
      </div>

      {/* Customer details */}
      <div className="card p-5 mb-5">
        <h2 className="font-semibold text-gray-800 mb-3">Delivery To</h2>
        <div className="text-sm text-gray-700 space-y-1">
          <p className="font-medium">{order.customer.name}</p>
          <p className="text-gray-500">{order.customer.address}</p>
          <p className="text-gray-500">{order.customer.phone}</p>
        </div>
      </div>

      {/* Items */}
      <div className="card p-5 mb-6">
        <h2 className="font-semibold text-gray-800 mb-4">Items Ordered</h2>
        <div className="space-y-3">
          {order.items.map((item, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <div className="relative h-10 w-10 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
                <Image src={item.image} alt={item.name} fill className="object-cover" sizes="40px" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{item.name}</p>
                <p className="text-xs text-gray-500">x{item.quantity}</p>
              </div>
              <span className="text-sm font-semibold text-gray-900">${item.subtotal.toFixed(2)}</span>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-100 pt-3 mt-4 flex justify-between font-bold text-gray-900 text-base">
          <span>Total</span>
          <span className="text-orange-600">${order.total.toFixed(2)}</span>
        </div>
      </div>

      <Link href="/" className="btn-primary block text-center w-full">
        Order More Food
      </Link>
    </div>
  );
}
