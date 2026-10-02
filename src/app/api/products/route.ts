
import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";

export const GET = async () => {
  try {
    const products = await prisma.product.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json({
      products,
    });
  } catch (error) {
    console.error("Products API error:", error);

    return NextResponse.json(
      {
        message: "Unable to fetch products.",
      },
      {
        status: 500,
      }
    );
  }
};
