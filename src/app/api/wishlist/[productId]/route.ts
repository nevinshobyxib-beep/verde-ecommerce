
import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

type WishlistRouteProps = {
  params: Promise<{
    productId: string;
  }>;
};

export const DELETE = async (
  request: Request,
  { params }: WishlistRouteProps
) => {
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

    const { productId: productIdParam } =
      await params;

    const productId = Number(
      productIdParam
    );

    if (!Number.isInteger(productId)) {
      return NextResponse.json(
        {
          message:
            "Invalid product ID.",
        },
        {
          status: 400,
        }
      );
    }

    const deletedItem =
      await prisma.wishlistItem.deleteMany({
        where: {
          userId: user.id,
          productId,
        },
      });

    if (deletedItem.count === 0) {
      return NextResponse.json(
        {
          message:
            "Product was not in your wishlist.",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json({
      message:
        "Product removed from wishlist.",
    });
  } catch (error) {
    console.error(
      "Remove wishlist error:",
      error
    );

    return NextResponse.json(
      {
        message:
          "Unable to remove product from wishlist.",
      },
      {
        status: 500,
      }
    );
  }
};
