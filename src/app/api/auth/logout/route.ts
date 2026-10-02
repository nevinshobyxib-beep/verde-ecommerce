
import { NextResponse } from "next/server";

export const POST = async (request: Request) => {
  const response = NextResponse.redirect(
    new URL("/login", request.url),
    303
  );

  response.cookies.delete("verde_token");

  return response;
};
