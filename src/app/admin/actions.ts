"use server";

import { revalidatePath } from "next/cache";

import { getAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const STATUSES = ["PENDING", "CONFIRMED", "SHIPPED", "DELIVERED"] as const;

export const updateOrderStatus = async (formData: FormData) => {
  if (!(await getAdmin())) throw new Error("Not allowed.");

  const id = Number(formData.get("id"));
  const status = STATUSES.find((s) => s === formData.get("status"));

  if (!Number.isInteger(id) || !status) throw new Error("Invalid order.");

  await prisma.order.update({ where: { id }, data: { status } });
  revalidatePath("/admin");
};

export const updateStock = async (formData: FormData) => {
  if (!(await getAdmin())) throw new Error("Not allowed.");

  const id = Number(formData.get("id"));
  const text = String(formData.get("stock") ?? "");

  if (!Number.isInteger(id) || !/^\d{1,6}$/.test(text)) {
    throw new Error("Invalid stock.");
  }

  await prisma.product.update({ where: { id }, data: { stock: Number(text) } });
  revalidatePath("/admin");
};
