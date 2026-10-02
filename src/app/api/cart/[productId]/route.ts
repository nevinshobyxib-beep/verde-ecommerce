import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";

type CartItemRouteProps = {
  params: Promise<{
    productId: string;
  }>;
};

const getAuthenticatedUser = async () => {
  const { getCurrentUser } = await import("@/lib/auth");

  return getCurrentUser();
};

export const PATCH = async (
  request: Request,
  { params }: CartItemRouteProps
) => {
  try {
    const user = await getAuthenticatedUser();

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

    const { productId: productIdParam } =
      await params;

    const productId = Number(productIdParam);

    const body = await request.json();

    const quantity = Number(body.quantity);

    if (
      !Number.isInteger(productId) ||
      !Number.isInteger(quantity) ||
      quantity < 1
    ) {
      return NextResponse.json(
        {
          message: "Invalid product or quantity.",
        },
        {
          status: 400,
        }
      );
    }

    const product = await prisma.product.findUnique({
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

    if (quantity > product.stock) {
      return NextResponse.json(
        {
          message: "Not enough stock available.",
        },
        {
          status: 400,
        }
      );
    }

    const cart = await prisma.cart.findUnique({
      where: {
        userId: user.id,
      },
    });

    if (!cart) {
      return NextResponse.json(
        {
          message: "Cart not found.",
        },
        {
          status: 404,
        }
      );
    }

    const cartItem =
      await prisma.cartItem.findUnique({
        where: {
          cartId_productId: {
            cartId: cart.id,
            productId,
          },
        },
      });

    if (!cartItem) {
      return NextResponse.json(
        {
          message: "Cart item not found.",
        },
        {
          status: 404,
        }
      );
    }

    await prisma.cartItem.update({
      where: {
        id: cartItem.id,
      },
      data: {
        quantity,
      },
    });

    return NextResponse.json({
      message: "Cart updated.",
    });
  } catch (error) {
    console.error("Update cart error:", error);

    return NextResponse.json(
      {
        message: "Unable to update your cart.",
      },
      {
        status: 500,
      }
    );
  }
};

export const DELETE = async (
  request: Request,
  { params }: CartItemRouteProps
) => {
  try {
    const user = await getAuthenticatedUser();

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

    const { productId: productIdParam } =
      await params;

    const productId = Number(productIdParam);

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

    const cart = await prisma.cart.findUnique({
      where: {
        userId: user.id,
      },
    });

    if (!cart) {
      return NextResponse.json({
        message: "Cart already empty.",
      });
    }

    await prisma.cartItem.deleteMany({
      where: {
        cartId: cart.id,
        productId,
      },
    });

    return NextResponse.json({
      message: "Product removed from cart.",
    });
  } catch (error) {
    console.error("Remove cart item error:", error);

    return NextResponse.json(
      {
        message: "Unable to remove product from cart.",
      },
      {
        status: 500,
      }
    );
  }
};