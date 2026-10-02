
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

    const orders = await prisma.order.findMany({
      where: {
        userId: user.id,
      },
      orderBy: {
        createdAt: "desc",
      },
      include: {
        items: true,
      },
    });

    return NextResponse.json({
      orders: orders.map((order) => ({
        id: order.id,
        status: order.status,
        subtotal: Number(order.subtotal),
        shipping:
          order.shipping !== null
            ? Number(order.shipping)
            : Number(order.total) -
              Number(order.subtotal),
        total: Number(order.total),
        createdAt: order.createdAt,

        shippingAddress: {
          firstName: order.shippingFirstName,
          lastName: order.shippingLastName,
          email: order.shippingEmail,
          address: order.shippingAddress,
          city: order.shippingCity,
          postalCode: order.shippingPostalCode,
          country: order.shippingCountry,
        },

        items: order.items.map((item) => ({
          id: item.id,
          productId: item.productId,
          productName: item.productName,
          unitPrice: Number(item.unitPrice),
          quantity: item.quantity,
        })),
      })),
    });
  } catch (error) {
    console.error("Get orders error:", error);

    return NextResponse.json(
      {
        message: "Unable to load your orders.",
      },
      {
        status: 500,
      }
    );
  }
};

export const POST = async (request: Request) => {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        {
          message:
            "Please sign in before placing an order.",
        },
        {
          status: 401,
        }
      );
    }

    const body = await request.json();

    const {
      firstName,
      lastName,
      email,
      address,
      city,
      postalCode,
      country,
    } = body;

    if (
      !firstName?.trim() ||
      !lastName?.trim() ||
      !email?.trim() ||
      !address?.trim() ||
      !city?.trim() ||
      !postalCode?.trim() ||
      !country?.trim()
    ) {
      return NextResponse.json(
        {
          message:
            "All shipping fields are required.",
        },
        {
          status: 400,
        }
      );
    }

    const order = await prisma.$transaction(
      async (transaction) => {
        const cart =
          await transaction.cart.findUnique({
            where: {
              userId: user.id,
            },
            include: {
              items: {
                include: {
                  product: true,
                },
                orderBy: {
                  createdAt: "asc",
                },
              },
            },
          });

        if (
          !cart ||
          cart.items.length === 0
        ) {
          throw new Error("CART_EMPTY");
        }

        let subtotal = 0;

        for (const item of cart.items) {
          if (
            item.quantity >
            item.product.stock
          ) {
            throw new Error(
              `OUT_OF_STOCK:${item.product.name}`
            );
          }

          subtotal +=
            Number(item.product.price) *
            item.quantity;
        }

        const shipping =
          subtotal > 100 ? 0 : 10;

        const total =
          subtotal + shipping;

        const createdOrder =
          await transaction.order.create({
            data: {
              userId: user.id,
              status: "PENDING",

              subtotal: subtotal.toFixed(2),
              shipping: shipping.toFixed(2),
              total: total.toFixed(2),

              shippingFirstName:
                firstName.trim(),

              shippingLastName:
                lastName.trim(),

              shippingEmail:
                email.trim().toLowerCase(),

              shippingAddress:
                address.trim(),

              shippingCity:
                city.trim(),

              shippingPostalCode:
                postalCode.trim(),

              shippingCountry:
                country.trim(),

              items: {
                create:
                  cart.items.map(
                    (item) => ({
                      productId:
                        item.product.id,

                      productName:
                        item.product.name,

                      unitPrice:
                        item.product.price,

                      quantity:
                        item.quantity,
                    })
                  ),
              },
            },

            include: {
              items: true,
            },
          });

        for (const item of cart.items) {
          const updatedProduct =
            await transaction.product.updateMany({
              where: {
                id: item.product.id,
                stock: {
                  gte: item.quantity,
                },
              },

              data: {
                stock: {
                  decrement:
                    item.quantity,
                },
              },
            });

          if (
            updatedProduct.count !== 1
          ) {
            throw new Error(
              `OUT_OF_STOCK:${item.product.name}`
            );
          }
        }

        await transaction.cartItem.deleteMany({
          where: {
            cartId: cart.id,
          },
        });

        return createdOrder;
      }
    );

    return NextResponse.json(
      {
        message:
          "Order created successfully.",

        order: {
          id: order.id,
          status: order.status,

          subtotal: Number(
            order.subtotal
          ),

          shipping:
            order.shipping !== null
              ? Number(order.shipping)
              : 0,

          total: Number(
            order.total
          ),

          createdAt:
            order.createdAt,

          shippingAddress: {
            firstName:
              order.shippingFirstName,

            lastName:
              order.shippingLastName,

            email:
              order.shippingEmail,

            address:
              order.shippingAddress,

            city:
              order.shippingCity,

            postalCode:
              order.shippingPostalCode,

            country:
              order.shippingCountry,
          },

          items:
            order.items.map(
              (item) => ({
                id: item.id,

                productId:
                  item.productId,

                productName:
                  item.productName,

                unitPrice:
                  Number(
                    item.unitPrice
                  ),

                quantity:
                  item.quantity,
              })
            ),
        },
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === "CART_EMPTY"
    ) {
      return NextResponse.json(
        {
          message:
            "Your cart is empty.",
        },
        {
          status: 400,
        }
      );
    }

    if (
      error instanceof Error &&
      error.message.startsWith(
        "OUT_OF_STOCK:"
      )
    ) {
      const productName =
        error.message.replace(
          "OUT_OF_STOCK:",
          ""
        );

      return NextResponse.json(
        {
          message: `${productName} is no longer available in the requested quantity.`,
        },
        {
          status: 409,
        }
      );
    }

    console.error(
      "Create order error:",
      error
    );

    return NextResponse.json(
      {
        message:
          "Unable to create your order.",
      },
      {
        status: 500,
      }
    );
  }
};
