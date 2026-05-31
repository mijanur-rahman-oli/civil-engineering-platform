/**
 * Edge-runtime safe JWT helpers.
 * Uses only `jose` — no Node.js APIs, no Prisma, no bcrypt.
 * Imported by middleware.ts which runs on the Edge runtime.
 */
import { SignJWT, jwtVerify } from "jose";

const ACCESS_SECRET = new TextEncoder().encode(
  process.env.JWT_ACCESS_SECRET ??
    "fallback-secret-for-development-only-change-in-prod"
);
const REFRESH_SECRET = new TextEncoder().encode(
  process.env.JWT_REFRESH_SECRET ??
    "fallback-refresh-secret-for-development-only"
);

export async function signAccessToken(payload: {
  sub: string;
  role: string;
  name: string;
}) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("15m")
    .sign(ACCESS_SECRET);
}

export async function signRefreshToken(payload: { sub: string }) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(REFRESH_SECRET);
}

export async function verifyAccessToken(token: string) {
  const { payload } = await jwtVerify(token, ACCESS_SECRET);
  return payload as {
    sub: string;
    role: string;
    name: string;
    iat: number;
    exp: number;
  };
}

export async function verifyRefreshToken(token: string) {
  const { payload } = await jwtVerify(token, REFRESH_SECRET);
  return payload as { sub: string; iat: number; exp: number };
}
