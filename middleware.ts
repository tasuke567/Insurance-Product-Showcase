import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

// Edge-compatible JWT secret (jose works in Edge runtime)
const SECRET_KEY = new TextEncoder().encode(
  process.env.JWT_SECRET ?? "insurance-showcase-secret-key-2024"
);

const PROTECTED_ROUTES = ["/my-policies"];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isProtected = PROTECTED_ROUTES.some((route) =>
    pathname.startsWith(route)
  );

  if (!isProtected) return NextResponse.next();

  const token = request.cookies.get("auth-token")?.value;

  if (!token) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  try {
    await jwtVerify(token, SECRET_KEY);
    return NextResponse.next();
  } catch {
    // Token invalid or expired — clear cookie and redirect to login
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    const response = NextResponse.redirect(loginUrl);
    response.cookies.delete("auth-token");
    return response;
  }
}

export const config = {
  matcher: ["/my-policies/:path*"],
};
