import { NextResponse } from "next/server";

import bcrypt from "bcryptjs";

import { SignJWT } from "jose";

import { prisma } from "@/lib/prisma";

const getAuthSecret = () => {
  const secret = process.env.AUTH_SECRET;

  if (!secret) {
    throw new Error("AUTH_SECRET is not configured.");
  }

  return new TextEncoder().encode(secret);
};

const isValidEmail = (email: string) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
    email
  );
};

export const POST = async (
  request: Request
) => {
  try {
    const body = await request.json();

    const email =
      typeof body.email === "string"
        ? body.email.trim().toLowerCase()
        : "";

    const password =
      typeof body.password === "string"
        ? body.password
        : "";

    if (!email || !password) {
      return NextResponse.json(
        {
          message:
            "Email and password are required.",
        },
        {
          status: 400,
        }
      );
    }

    if (email.length > 254) {
      return NextResponse.json(
        {
          message:
            "Email address is too long.",
        },
        {
          status: 400,
        }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        {
          message:
            "Please enter a valid email address.",
        },
        {
          status: 400,
        }
      );
    }

    if (password.length > 128) {
      return NextResponse.json(
        {
          message:
            "Password is too long.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * Look up the account.
     */
    const user =
      await prisma.user.findUnique({
        where: {
          email,
        },
      });

    /*
     * Use the same message whether the email
     * or password is wrong.
     */
    if (!user) {
      return NextResponse.json(
        {
          message:
            "Invalid email or password.",
        },
        {
          status: 401,
        }
      );
    }

    /*
     * Compare the entered password with
     * the bcrypt hash stored in PostgreSQL.
     */
    const passwordMatches =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!passwordMatches) {
      return NextResponse.json(
        {
          message:
            "Invalid email or password.",
        },
        {
          status: 401,
        }
      );
    }

    /*
     * Create the authentication token.
     */
    const token = await new SignJWT({
      userId: user.id,
      email: user.email,
    })
      .setProtectedHeader({
        alg: "HS256",
      })
      .setIssuedAt()
      .setExpirationTime("7d")
      .setIssuer("verde")
      .setAudience("verde-users")
      .sign(getAuthSecret());

    /*
     * Set the token in an httpOnly cookie.
     */
    const response = NextResponse.json(
      {
        message: "Login successful.",
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
      },
      {
        status: 200,
      }
    );

    response.cookies.set({
      name: "verde_token",
      value: token,
      httpOnly: true,
      secure:
        process.env.NODE_ENV ===
        "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (error) {
    console.error(
      "Login error:",
      error
    );

    return NextResponse.json(
      {
        message:
          "Something went wrong while logging in.",
      },
      {
        status: 500,
      }
    );
  }
};