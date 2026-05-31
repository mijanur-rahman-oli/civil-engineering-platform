import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { hashPassword, signAccessToken } from "@/lib/auth";
import { ApiResponse } from "@/lib/api/response";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const { name, email, password } = body;

  if (!name || !email || !password) return ApiResponse.badRequest("Name, email, and password are required");
  if (password.length < 8) return ApiResponse.badRequest("Password must be at least 8 characters");

  const existing = await db.user.findUnique({ where: { email } });
  if (existing) return ApiResponse.badRequest("An account with this email already exists");

  const passwordHash = await hashPassword(password);
  const user = await db.user.create({
    data: { name, email, passwordHash, role: "VIEWER" },
    select: { id: true, name: true, email: true, role: true },
  });

  return ApiResponse.created(user);
}
