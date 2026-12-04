import { NextRequest, NextResponse } from "next/server";
import { clearSessionCookie, destroySession } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    await destroySession(req);
  } catch (err) {
    console.error("[auth/logout]", err);
  }
  const res = NextResponse.json({ ok: true });
  clearSessionCookie(res);
  return res;
}
