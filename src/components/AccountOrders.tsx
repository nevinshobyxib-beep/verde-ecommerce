"use client";

import { useEffect, useState } from "react";

type OrderItem = {
  id: number;
  productId: number;
  productName: string;
  unitPrice: number;
  quantity: number;
};

type Order = {
  id: number;
  status: string;
  subtotal: number;
  shipping: number;
  total: number;
  createdAt: string;
  items: OrderItem[];
};

const AccountOrders = () => {
  const [orders, setOrders] = useState<Order[]>(
    []
  );

  const [isLoading, setIsLoading] =
    useState(true);

  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setIsLoading(true);
        setError("");

        const response = await fetch(
          "/api/orders",
          {
            cache: "no-store",
          }
        );

        const data =
          await response.json();

        if (!response.ok) {
          throw new Error(
            data.message ||
              "Unable to load orders."
          );
        }

        setOrders(data.orders || []);
      } catch (error) {
        console.error(
          "Orders fetch error:",
          error
        );

        setError(
          "Unable to load your orders."
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (isLoading) {
    return (
      <div className="rounded-[2rem] border border-[#183C2B]/10 bg-[#F3F0DF]/20 p-6">
        <p className="text-xs uppercase tracking-[0.2em] text-[#183C2B]/40">
          Orders
        </p>

        <h2 className="mt-4 text-2xl font-medium">
          Your orders
        </h2>

        <p className="mt-3 text-sm text-[#183C2B]/55">
          Loading your order history...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-[2rem] border border-red-900/10 bg-[#F3F0DF]/20 p-6">
        <p className="text-xs uppercase tracking-[0.2em] text-[#183C2B]/40">
          Orders
        </p>

        <h2 className="mt-4 text-2xl font-medium">
          Your orders
        </h2>

        <p className="mt-3 text-sm text-red-700">
          {error}
        </p>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="rounded-[2rem] border border-[#183C2B]/10 bg-[#F3F0DF]/20 p-6">
        <p className="text-xs uppercase tracking-[0.2em] text-[#183C2B]/40">
          Orders
        </p>

        <h2 className="mt-4 text-2xl font-medium">
          Your orders
        </h2>

        <p className="mt-3 text-sm leading-6 text-[#183C2B]/55">
          Your order history will appear here
          once you place your first VERDE order.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-[2rem] border border-[#183C2B]/10 bg-[#F3F0DF]/20 p-6 sm:p-8">

      <div className="border-b border-[#183C2B]/10 pb-6">
        <p className="text-xs uppercase tracking-[0.2em] text-[#183C2B]/40">
          Orders
        </p>

        <h2 className="mt-4 text-2xl font-medium">
          Your order history
        </h2>

        <p className="mt-2 text-sm text-[#183C2B]/55">
          {orders.length}{" "}
          {orders.length === 1
            ? "order"
            : "orders"}
        </p>
      </div>

      <div className="mt-8 space-y-6">
        {orders.map((order) => (
          <div
            key={order.id}
            className="rounded-2xl border border-[#183C2B]/10 bg-[#F3F0DF]/25 p-5 sm:p-6"
          >

            {/* Order Header */}
            <div className="flex flex-col gap-4 border-b border-[#183C2B]/10 pb-5 sm:flex-row sm:items-center sm:justify-between">

              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#183C2B]/40">
                  Order #{order.id}
                </p>

                <p className="mt-2 text-sm text-[#183C2B]/55">
                  {new Date(
                    order.createdAt
                  ).toLocaleDateString(
                    "en-IN",
                    {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    }
                  )}
                </p>
              </div>

              <span className="w-fit rounded-full bg-[#183C2B] px-4 py-2 text-xs uppercase tracking-[0.15em] text-[#F3F0DF]">
                {order.status.toLowerCase()}
              </span>

            </div>

            {/* Items */}
            <div className="mt-6 space-y-4">
              {order.items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">
                      {item.productName}
                    </p>

                    <p className="mt-1 text-xs text-[#183C2B]/50">
                      {item.quantity} × $
                      {item.unitPrice.toFixed(2)}
                    </p>
                  </div>

                  <p className="shrink-0 text-sm">
                    $
                    {(
                      item.unitPrice *
                      item.quantity
                    ).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            {/* Totals */}
            <div className="mt-6 border-t border-[#183C2B]/10 pt-5">
              <div className="flex justify-between text-sm">
                <span className="text-[#183C2B]/55">
                  Subtotal
                </span>

                <span>
                  ${order.subtotal.toFixed(2)}
                </span>
              </div>

              <div className="mt-3 flex justify-between text-sm">
                <span className="text-[#183C2B]/55">
                  Shipping
                </span>

                <span>
                  {order.shipping === 0
                    ? "Free"
                    : `$${order.shipping.toFixed(
                        2
                      )}`}
                </span>
              </div>

              <div className="mt-4 flex justify-between border-t border-[#183C2B]/10 pt-4">
                <span className="font-medium">
                  Total
                </span>

                <span className="text-lg font-medium">
                  ${order.total.toFixed(2)}
                </span>
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};

export default AccountOrders;