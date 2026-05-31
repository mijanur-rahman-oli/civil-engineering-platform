import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { ApiResponse } from "@/lib/api/response";
import { slugify } from "@/lib/utils";
import { logger } from "@/lib/logger";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const page = Math.max(1, Number(searchParams.get("page") ?? 1));
  const limit = Math.min(Number(searchParams.get("limit") ?? 10), 50);
  const status = searchParams.get("status") ?? "PUBLISHED";
  const skip = (page - 1) * limit;

  const [items, total] = await db.$transaction([
    db.post.findMany({
      where: { status: status as any },
      skip, take: limit,
      orderBy: [{ featured: "desc" }, { publishedAt: "desc" }],
      include: { author: { select: { name: true } }, tags: { include: { tag: true } } },
    }),
    db.post.count({ where: { status: status as any } }),
  ]);

  return ApiResponse.success(items, { page, limit, total });
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) return ApiResponse.unauthorized();
  if (!["ADMIN", "EDITOR", "SUPER_ADMIN"].includes(session.role)) return ApiResponse.forbidden();

  const body = await req.json().catch(() => ({}));
  const { title, excerpt, content, status, featured, metaTitle, metaDesc, tagIds } = body;

  if (!title || !content) return ApiResponse.badRequest("Title and content are required");

  const wordCount = content.trim().split(/\s+/).length;
  const readingTime = Math.ceil(wordCount / 200);
  const slug = slugify(title);

  const post = await db.post.create({
    data: {
      title, excerpt: excerpt ?? "", content, status: status ?? "DRAFT",
      featured: featured ?? false, metaTitle, metaDesc, readingTime,
      slug, authorId: session.sub,
      ...(status === "PUBLISHED" ? { publishedAt: new Date() } : {}),
      tags: tagIds ? { create: tagIds.map((id: string) => ({ tag: { connect: { id } } })) } : undefined,
    },
  });

  logger.info({ postId: post.id }, "Blog post created");
  return ApiResponse.created(post);
}
