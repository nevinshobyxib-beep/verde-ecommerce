
import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export const GET = async () => {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        {
          message: "Not authenticated.",
        },
        {
          status: 401,
        }
      );
    }

    const wishlist =
      await prisma.wishlistItem.findMany({
        where: {
          userId: user.id,
        },
        orderBy: {
          createdAt: "desc",
        },
        include: {
          product: true,
        },
      });

    return NextResponse.json({
      items: wishlist.map((item) => ({
        id: item.id,
        createdAt: item.createdAt,
        product: {
          id: item.product.id,
          name: item.product.name,
          slug: item.product.slug,
          description: item.product.description,
          price: Number(item.product.price),
          image: item.product.image,
          category: item.product.category,
          stock: item.product.stock,
        },
      })),
    });
  } catch (error) {
    console.error(
      "Get wishlist error:",
      error
    );

    return NextResponse.json(
      {
        message:
          "Unable to load your wishlist.",
      },
      {
        status: 500,
      }
    );
  }
};

export const POST = async (
  request: Request
) => {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        {
          message:
            "Please sign in to save products.",
        },
        {
          status: 401,
        }
      );
    }

    const body = await request.json();

    const productId = Number(
      body.productId
    );

    if (!Number.isInteger(productId)) {
      return NextResponse.json(
        {
          message: "Invalid product ID.",
        },
        {
          status: 400,
        }
      );
    }

    const product =
      await prisma.product.findUnique({
        where: {
          id: productId,
        },
      });

    if (!product) {
      return NextResponse.json(
        {
          message: "Product not found.",
        },
        {
          status: 404,
        }
      );
    }

    const wishlistItem =
      await prisma.wishlistItem.upsert({
        where: {
          userId_productId: {
            userId: user.id,
            productId,
          },
        },
        update: {},
        create: {
          userId: user.id,
          productId,
        },
      });

    return NextResponse.json(
      {
        message:
          "Product added to wishlist.",
        item: {
          id: wishlistItem.id,
          productId:
            wishlistItem.productId,
        },
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error(
      "Add wishlist error:",
      error
    );

    return NextResponse.json(
      {
        message:
          "Unable to add product to wishlist.",
      },
      {
        status: 500,
      }
    );
  }
};
