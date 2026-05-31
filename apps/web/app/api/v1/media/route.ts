import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { ApiResponse } from "@/lib/api/response";
import { getPresignedUploadUrl } from "@/lib/storage";

export async function GET(req: NextRequest) {
  const session = await getSession();
  if (!session) return ApiResponse.unauthorized();

  const media = await db.media.findMany({
    orderBy: { createdAt: "desc" },
    take: 100,
  });
  return ApiResponse.success(media);
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) return ApiResponse.unauthorized();

  const { filename, contentType } = await req.json().catch(() => ({}));
  if (!filename || !contentType) return ApiResponse.badRequest("filename and contentType required");

  const key = `media/${Date.now()}-${filename}`;
  const uploadUrl = await getPresignedUploadUrl(key, contentType);

  return ApiResponse.success({ uploadUrl, key });
}
