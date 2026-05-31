import { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { ApiResponse } from "@/lib/api/response";

export async function POST(req: NextRequest) {
  const secret = req.headers.get("x-revalidate-secret");
  if (secret !== process.env.REVALIDATE_SECRET) return ApiResponse.unauthorized();
  const { tag } = await req.json().catch(() => ({}));
  if (!tag) return ApiResponse.badRequest("Tag is required");
  revalidateTag(tag);
  return ApiResponse.success({ revalidated: true, tag });
}
