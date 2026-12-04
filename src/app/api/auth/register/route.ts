import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import {
  createSession,
  hashPassword,
  logActivity,
  publicUser,
  setSessionCookie,
  validateRegistration,
} from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body?.password === "string" ? body.password : "";

    const invalid = validateRegistration(name, email, password);
    if (invalid) {
      return NextResponse.json({ error: invalid }, { status: 400 });
    }

    const existing = await db.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { error: "An account with this email already exists. Try logging in instead." },
        { status: 409 }
      );
    }

    const passwordHash = await hashPassword(password);
    const user = await db.user.create({
      data: { name, email, passwordHash },
    });

    const { token, expiresAt } = await createSession(user.id);
    await logActivity(user.id, "register").catch(() => undefined);
    const res = NextResponse.json(
      { user: { id: user.id, name: user.name, email: user.email, role: user.role, createdAt: user.createdAt } },
      { status: 201 }
    );
    setSessionCookie(res, token, expiresAt);
    return res;
  } catch (err) {
    console.error("[auth/register]", err);
    return NextResponse.json(
      { error: "Could not create your account right now. Please try again." },
      { status: 500 }
    );
  }
}
