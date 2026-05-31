import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { ApiResponse } from "@/lib/api/response";

export async function GET() {
  const jobs = await db.jobPosting.findMany({
    where: { isActive: true },
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { applications: true } } },
  });
  return ApiResponse.success(jobs);
}
