import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { ApiResponse } from "@/lib/api/response";

export async function GET() {
  const session = await getSession();
  if (!session) return ApiResponse.unauthorized();
  if (!["ADMIN", "SUPER_ADMIN"].includes(session.role)) return ApiResponse.forbidden();

  const users = await db.user.findMany({
    orderBy: { createdAt: "desc" },
    select: { id: true, name: true, email: true, role: true, isActive: true, createdAt: true, lastLoginAt: true },
  });
  return ApiResponse.success(users);
}
