import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
// Import ONLY from the edge-safe jwt module — never from lib/auth (has bcrypt/prisma)
import { verifyAccessToken } from "@/lib/auth/jwt";

const PROTECTED_PREFIXES = ["/dashboard"];
const AUTH_PREFIXES = ["/login", "/register", "/forgot-password"];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // ── Security headers ────────────────────────────────────────────────────
  const response = NextResponse.next();
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=()"
  );

  const isProtected = PROTECTED_PREFIXES.some((p) => pathname.startsWith(p));
  const isAuthPage  = AUTH_PREFIXES.some((p) => pathname.startsWith(p));
  const accessToken = request.cookies.get("access_token")?.value;

  // ── Protected routes ────────────────────────────────────────────────────
  if (isProtected) {
    if (!accessToken) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("from", pathname);
      return NextResponse.redirect(loginUrl);
    }
    try {
      await verifyAccessToken(accessToken);
      return response; // valid token — pass through with security headers
    } catch {
      // Expired / tampered — wipe cookies and redirect
      const loginUrl = new URL("/login", request.url);
      const redirect = NextResponse.redirect(loginUrl);
      redirect.cookies.delete("access_token");
      redirect.cookies.delete("refresh_token");
      return redirect;
    }
  }

  // ── Auth pages — skip if already logged in ──────────────────────────────
  if (isAuthPage && accessToken) {
    try {
      await verifyAccessToken(accessToken);
      return NextResponse.redirect(new URL("/dashboard", request.url));
    } catch {
      // Bad token — let them reach the login page
    }
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon\\.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
