import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { ApiResponse } from "@/lib/api/response";
import { validateRequest, updateProjectSchema } from "@/lib/validation";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = await db.project.findUnique({
    where: { id },
    include: {
      coverImage: true,
      tags: { include: { tag: true } },
      gallery: { include: { media: true }, orderBy: { order: "asc" } },
      features: true,
      createdBy: { select: { name: true } },
    },
  });
  if (!project) return ApiResponse.notFound("Project");
  return ApiResponse.success(project);
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) return ApiResponse.unauthorized();
  if (!["ADMIN", "EDITOR", "SUPER_ADMIN"].includes(session.role)) return ApiResponse.forbidden();

  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  const validation = validateRequest(updateProjectSchema, body);
  if (!validation.success) return ApiResponse.validationError(validation.errors);

  const project = await db.project.update({
    where: { id },
    data: {
      ...validation.data,
      ...(validation.data.status === "PUBLISHED" ? { publishedAt: new Date() } : {}),
    },
  });
  return ApiResponse.success(project);
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) return ApiResponse.unauthorized();
  if (!["ADMIN", "SUPER_ADMIN"].includes(session.role)) return ApiResponse.forbidden();

  const { id } = await params;
  await db.project.update({ where: { id }, data: { status: "ARCHIVED" } });
  return ApiResponse.noContent();
}
