import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { ApiResponse } from "@/lib/api/response";
import { sendApplicationConfirmation } from "@/lib/email";
import { logger } from "@/lib/logger";

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id: jobId } = await params;
  const body = await req.json().catch(() => ({}));

  const job = await db.jobPosting.findUnique({ where: { id: jobId, isActive: true } });
  if (!job) return ApiResponse.notFound("Job posting");

  const { firstName, lastName, email, phone, linkedinUrl, portfolioUrl, coverLetter } = body;
  if (!firstName || !lastName || !email) return ApiResponse.badRequest("Name and email are required");

  const application = await db.application.create({
    data: {
      jobId, firstName, lastName, email,
      phone: phone ?? null,
      linkedinUrl: linkedinUrl ?? null,
      portfolioUrl: portfolioUrl ?? null,
      coverLetter: coverLetter ?? null,
      resumeKey: `resumes/${jobId}/${Date.now()}-${email}`,
    },
  });

  sendApplicationConfirmation({ to: email, name: `${firstName} ${lastName}`, jobTitle: job.title })
    .catch((err) => logger.error({ err }, "Failed to send application confirmation"));

  return ApiResponse.created({ message: "Application submitted successfully!", id: application.id });
}
