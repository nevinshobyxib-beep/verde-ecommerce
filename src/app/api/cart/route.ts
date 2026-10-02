import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";

const formatCartItems = (
  items: Array<{
    id: number;
    quantity: number;
    product: {
      id: number;
      name: string;
      slug: string;
      description: string;
      price: unknown;
      image: string;
      category: string;
      stock: number;
    };
  }>
) => {
  return items.map((item) => ({
    product: {
      id: item.product.id,
      name: item.product.name,
      slug: item.product.slug,
      description: item.product.description,
      price: Number(item.product.price),
      image: item.product.image,
      category: item.product.category,
    },
    quantity: item.quantity,
  }));
};

export const GET = async () => {
  try {
    const user = await import("@/lib/auth").then(
      ({ getCurrentUser }) => getCurrentUser()
    );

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

    const cart = await prisma.cart.findUnique({
      where: {
        userId: user.id,
      },
      include: {
        items: {
          orderBy: {
            createdAt: "asc",
          },
          include: {
            product: true,
          },
        },
      },
    });

    if (!cart) {
      return NextResponse.json({
        items: [],
      });
    }

    return NextResponse.json({
      items: formatCartItems(cart.items),
    });
  } catch (error) {
    console.error("Get cart error:", error);

    return NextResponse.json(
      {
        message: "Unable to load your cart.",
      },
      {
        status: 500,
      }
    );
  }
};

export const POST = async (request: Request) => {
  try {
    const { getCurrentUser } = await import("@/lib/auth");

    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        {
          message: "Please sign in to add items to your cart.",
        },
        {
          status: 401,
        }
      );
    }

    const body = await request.json();

    const productId = Number(body.productId);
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

    if (product.stock < quantity) {
      return NextResponse.json(
        {
          message: "Not enough stock available.",
        },
        {
          status: 400,
        }
      );
    }

    await prisma.$transaction(async (transaction) => {
      const cart = await transaction.cart.upsert({
        where: {
          userId: user.id,
        },
        update: {},
        create: {
          userId: user.id,
        },
      });

      const existingItem =
        await transaction.cartItem.findUnique({
          where: {
            cartId_productId: {
              cartId: cart.id,
              productId,
            },
          },
        });

      if (existingItem) {
        const newQuantity =
          existingItem.quantity + quantity;

        if (newQuantity > product.stock) {
          throw new Error(
            "NOT_ENOUGH_STOCK"
          );
        }

        await transaction.cartItem.update({
          where: {
            id: existingItem.id,
          },
          data: {
            quantity: newQuantity,
          },
        });
      } else {
        await transaction.cartItem.create({
          data: {
            cartId: cart.id,
            productId,
            quantity,
          },
        });
      }
    });

    return NextResponse.json({
      message: "Product added to cart.",
    });
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === "NOT_ENOUGH_STOCK"
    ) {
      return NextResponse.json(
        {
          message: "Not enough stock available.",
        },
        {
          status: 400,
        }
      );
    }

    console.error("Add to cart error:", error);

    return NextResponse.json(
      {
        message: "Unable to add product to cart.",
      },
      {
        status: 500,
      }
    );
  }
};

export const DELETE = async () => {
  try {
    const { getCurrentUser } = await import("@/lib/auth");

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

    await prisma.cart.deleteMany({
      where: {
        userId: user.id,
      },
    });

    return NextResponse.json({
      message: "Cart cleared.",
    });
  } catch (error) {
    console.error("Clear cart error:", error);

    return NextResponse.json(
      {
        message: "Unable to clear your cart.",
      },
      {
        status: 500,
      }
    );
  }
};