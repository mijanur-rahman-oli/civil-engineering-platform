import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { ApiResponse } from "@/lib/api/response";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await db.post.findUnique({
    where: { slug },
    include: { author: { select: { name: true, avatarUrl: true } }, tags: { include: { tag: true } } },
  });
  if (!post) return ApiResponse.notFound("Post");
  await db.post.update({ where: { slug }, data: { views: { increment: 1 } } });
  return ApiResponse.success(post);
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const session = await getSession();
  if (!session) return ApiResponse.unauthorized();

  const { slug } = await params;
  const body = await req.json().catch(() => ({}));

  const post = await db.post.update({
    where: { slug },
    data: {
      ...body,
      ...(body.status === "PUBLISHED" ? { publishedAt: new Date() } : {}),
    },
  });
  return ApiResponse.success(post);
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const session = await getSession();
  if (!session) return ApiResponse.unauthorized();
  if (!["ADMIN", "SUPER_ADMIN"].includes(session.role)) return ApiResponse.forbidden();

  const { slug } = await params;
  await db.post.update({ where: { slug }, data: { status: "ARCHIVED" } });
  return ApiResponse.noContent();
}
