import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { ApiResponse } from "@/lib/api/response";
import { validateRequest, createProjectSchema } from "@/lib/validation";
import { slugify } from "@/lib/utils";
import { logger } from "@/lib/logger";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const page = Math.max(1, Number(searchParams.get("page") ?? 1));
  const limit = Math.min(Number(searchParams.get("limit") ?? 12), 50);
  const category = searchParams.get("category") ?? undefined;
  const status = searchParams.get("status") ?? "PUBLISHED";
  const skip = (page - 1) * limit;

  const where = {
    ...(status ? { status: status as any } : {}),
    ...(category ? { category: category as any } : {}),
  };

  const [items, total] = await db.$transaction([
    db.project.findMany({
      where,
      skip,
      take: limit,
      orderBy: [{ featured: "desc" }, { publishedAt: "desc" }],
      include: {
        coverImage: { select: { url: true, alt: true, width: true, height: true } },
        tags: { include: { tag: true } },
        createdBy: { select: { name: true } },
      },
    }),
    db.project.count({ where }),
  ]);

  return ApiResponse.success(items, { page, limit, total, totalPages: Math.ceil(total / limit) });
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) return ApiResponse.unauthorized();
  if (!["ADMIN", "EDITOR", "SUPER_ADMIN"].includes(session.role)) return ApiResponse.forbidden();

  const body = await req.json().catch(() => ({}));
  const validation = validateRequest(createProjectSchema, body);
  if (!validation.success) return ApiResponse.validationError(validation.errors);

  const slug = slugify(validation.data.title);

  const project = await db.project.create({
    data: {
      ...validation.data,
      slug,
      createdById: session.sub,
      tags: validation.data.tagIds
        ? { create: validation.data.tagIds.map((tagId) => ({ tag: { connect: { id: tagId } } })) }
        : undefined,
      features: validation.data.features
        ? { create: validation.data.features }
        : undefined,
    },
  });

  logger.info({ projectId: project.id, userId: session.sub }, "Project created");
  return ApiResponse.created(project);
}
