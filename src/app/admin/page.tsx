import { notFound } from "next/navigation";

import Navbar from "@/components/Navbar";
import { getAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

import { updateOrderStatus, updateStock } from "./actions";

export const dynamic = "force-dynamic";

const button = "rounded-full bg-[#183C2B] px-5 py-2 text-sm text-[#F3F0DF]";
const field = "rounded-xl border border-[#183C2B]/30 bg-white px-3 py-2 text-sm";
const card = "rounded-2xl bg-[#F3F0DF]/60 p-5";

const AdminPage = async () => {
  if (!(await getAdmin())) notFound();

  const [orders, products] = await Promise.all([
    // Shows the latest 100 orders. Add pages when the shop needs more.
    prisma.order.findMany({
      orderBy: { createdAt: "desc" },
      take: 100,
      include: { items: true },
    }),
    prisma.product.findMany({ orderBy: { name: "asc" } }),
  ]);

  return (
    <main className="min-h-screen bg-[#B7B89A] text-[#183C2B]">
      <Navbar />

      <div className="mx-auto max-w-5xl px-4 pb-24 pt-32">
        <h1 className="text-5xl font-medium">Admin</h1>

        <h2 className="mt-12 text-2xl font-medium">Orders</h2>
        {orders.length === 0 && <p className="mt-4">No orders yet.</p>}

        <ul className="mt-4 space-y-4">
          {orders.map((order) => (
            <li key={order.id} className={card}>
              <p className="font-medium">
                Order #{order.id} · ${order.total.toFixed(2)}
              </p>
              <p className="mt-1 text-sm">
                {order.shippingFirstName} {order.shippingLastName} ·{" "}
                {order.shippingEmail}
              </p>
              <p className="text-sm">
                {order.shippingAddress}, {order.shippingCity},{" "}
                {order.shippingPostalCode}, {order.shippingCountry}
              </p>
              <ul className="mt-3 text-sm">
                {order.items.map((item) => (
                  <li key={item.id}>
                    {item.quantity} × {item.productName}
                  </li>
                ))}
              </ul>

              {order.status === "CANCELLED" ? (
                <p className="mt-4 text-sm">Cancelled</p>
              ) : (
                <form action={updateOrderStatus} className="mt-4 flex gap-3">
                  <input type="hidden" name="id" value={order.id} />
                  <select
                    key={order.status}
                    name="status"
                    aria-label={`Status of order ${order.id}`}
                    defaultValue={order.status}
                    className={field}
                  >
                    <option value="PENDING">Pending</option>
                    <option value="CONFIRMED">Confirmed</option>
                    <option value="SHIPPED">Shipped</option>
                    <option value="DELIVERED">Delivered</option>
                  </select>
                  <button className={button}>Save</button>
                </form>
              )}
            </li>
          ))}
        </ul>

        <h2 className="mt-12 text-2xl font-medium">Stock</h2>
        <ul className="mt-4 space-y-3">
          {products.map((product) => (
            <li key={product.id} className={card}>
              <form
                action={updateStock}
                className="flex flex-wrap items-center gap-3"
              >
                <span className="flex-1">{product.name}</span>
                <input type="hidden" name="id" value={product.id} />
                <input
                  key={product.stock}
                  type="number"
                  name="stock"
                  min={0}
                  max={999999}
                  required
                  aria-label={`Stock of ${product.name}`}
                  defaultValue={product.stock}
                  className={`${field} w-28`}
                />
                <button className={button}>Save</button>
              </form>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
};

export default AdminPage;
