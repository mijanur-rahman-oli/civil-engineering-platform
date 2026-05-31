import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { verifyPassword, signAccessToken, signRefreshToken } from "@/lib/auth";
import { ApiResponse } from "@/lib/api/response";
import { validateRequest } from "@/lib/validation";
import { loginSchema } from "@/lib/validation/auth.schema";
import { logger } from "@/lib/logger";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const validation = validateRequest(loginSchema, body);
  if (!validation.success) return ApiResponse.validationError(validation.errors);

  const { email, password } = validation.data;

  const user = await db.user.findUnique({ where: { email } });
  if (!user || !user.isActive) return ApiResponse.unauthorized();

  const valid = await verifyPassword(password, user.passwordHash);
  if (!valid) return ApiResponse.unauthorized();

  const [accessToken, refreshToken] = await Promise.all([
    signAccessToken({ sub: user.id, role: user.role, name: user.name }),
    signRefreshToken({ sub: user.id }),
  ]);

  // Store session
  await db.session.create({
    data: {
      userId: user.id,
      token: accessToken,
      refreshToken,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      ipAddress: req.ip,
      userAgent: req.headers.get("user-agent"),
    },
  });

  await db.user.update({ where: { id: user.id }, data: { lastLoginAt: new Date() } });

  const response = ApiResponse.success({
    user: { id: user.id, name: user.name, email: user.email, role: user.role, avatarUrl: user.avatarUrl },
  });

  response.cookies.set("access_token", accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 15 * 60,
    path: "/",
  });

  response.cookies.set("refresh_token", refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60,
    path: "/",
  });

  logger.info({ userId: user.id }, "User logged in");
  return response;
}
