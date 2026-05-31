import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { ApiResponse } from "@/lib/api/response";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return ApiResponse.unauthorized();
  return ApiResponse.success(user);
}
