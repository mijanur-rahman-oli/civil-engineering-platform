import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { ApiResponse } from "@/lib/api/response";
import { validateRequest, leadSchema } from "@/lib/validation";
import { sendLeadNotification } from "@/lib/email";
import { logger } from "@/lib/logger";

export async function GET(req: NextRequest) {
  const session = await getSession();
  if (!session) return ApiResponse.unauthorized();

  const page = Math.max(1, Number(req.nextUrl.searchParams.get("page") ?? 1));
  const limit = Math.min(Number(req.nextUrl.searchParams.get("limit") ?? 20), 50);
  const skip = (page - 1) * limit;

  const [items, total] = await db.$transaction([
    db.lead.findMany({
      skip, take: limit,
      orderBy: { createdAt: "desc" },
      include: { assignedTo: { select: { name: true } } },
    }),
    db.lead.count(),
  ]);

  return ApiResponse.success(items, { page, limit, total });
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const validation = validateRequest(leadSchema, body);
  if (!validation.success) return ApiResponse.validationError(validation.errors);

  const lead = await db.lead.create({
    data: {
      ...validation.data,
      source: req.headers.get("referer") ?? "website",
      phone: validation.data.phone || null,
    },
  });

  // Send notification email async
  sendLeadNotification(lead).catch((err) => logger.error({ err }, "Failed to send lead notification"));

  logger.info({ leadId: lead.id }, "New lead created");
  return ApiResponse.created({ message: "Thank you! We'll be in touch within one business day." });
}
