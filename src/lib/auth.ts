
import { cookies } from "next/headers";
import { jwtVerify, type JWTPayload } from "jose";

import { prisma } from "@/lib/prisma";

type AuthPayload = JWTPayload & {
  userId: number;
  email: string;
};

const getAuthSecret = () => {
  const secret = process.env.AUTH_SECRET;

  if (!secret) {
    throw new Error("AUTH_SECRET is not configured.");
  }

  return new TextEncoder().encode(secret);
};

export const getCurrentUser = async () => {
  const cookieStore = await cookies();

  const token = cookieStore.get("verde_token")?.value;

  if (!token) {
    return null;
  }

  try {
    const { payload } = await jwtVerify<AuthPayload>(
      token,
      getAuthSecret(),
      {
        issuer: "verde",
        audience: "verde-users",
      }
    );

    if (typeof payload.userId !== "number") {
      return null;
    }

    const user = await prisma.user.findUnique({
      where: {
        id: payload.userId,
      },
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
      },
    });

    return user;
  } catch {
    return null;
  }
};

export const getAdmin = async () => {
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const user = await getCurrentUser();

  return adminEmail && user?.email === adminEmail ? user : null;
};
