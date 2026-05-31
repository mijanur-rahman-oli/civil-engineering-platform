import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (session) {
    const token = req.cookies.get("access_token")?.value;
    if (token) await db.session.deleteMany({ where: { token } }).catch(() => {});
  }

  const res = NextResponse.json({ success: true });
  res.cookies.delete("access_token");
  res.cookies.delete("refresh_token");
  return res;
}
