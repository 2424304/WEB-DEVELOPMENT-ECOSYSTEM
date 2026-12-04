import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import type { NextRequest } from "next/server";
import type { NextResponse } from "next/server";
import { db } from "@/lib/db";

const scryptAsync = promisify(scrypt);

export const SESSION_COOKIE = "wdle_session";
const SESSION_TTL_DAYS = 30;
const KEY_LENGTH = 64;

/* ------------------------------ passwords ------------------------------ */

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16).toString("hex");
  const derived = (await scryptAsync(password, salt, KEY_LENGTH)) as Buffer;
  return `${salt}:${derived.toString("hex")}`;
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const [salt, key] = stored.split(":");
  if (!salt || !key) return false;
  const derived = (await scryptAsync(password, salt, KEY_LENGTH)) as Buffer;
  const keyBuf = Buffer.from(key, "hex");
  return keyBuf.length === derived.length && timingSafeEqual(keyBuf, derived);
}

/* ------------------------------- sessions ------------------------------ */

export function sessionExpiry(): Date {
  return new Date(Date.now() + SESSION_TTL_DAYS * 24 * 60 * 60 * 1000);
}

export async function createSession(userId: string) {
  const token = randomBytes(32).toString("hex");
  const expiresAt = sessionExpiry();
  await db.session.create({ data: { token, userId, expiresAt } });
  return { token, expiresAt };
}

/** Attach the session cookie to a response. */
export function setSessionCookie(res: NextResponse, token: string, expiresAt: Date) {
  res.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
}

export function clearSessionCookie(res: NextResponse) {
  res.cookies.set(SESSION_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

/** Resolve the signed-in user (or null) from the request's session cookie. */
export async function getSessionUser(req: NextRequest) {
  const token = req.cookies.get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const session = await db.session.findUnique({
    where: { token },
    include: { user: true },
  });
  if (!session) return null;

  // Expired or revoked session — clean it up so the table stays small.
  if (session.expiresAt.getTime() < Date.now()) {
    await db.session.delete({ where: { id: session.id } }).catch(() => undefined);
    return null;
  }

  return {
    id: session.user.id,
    name: session.user.name,
    email: session.user.email,
    role: session.user.role,
    createdAt: session.user.createdAt,
  };
}

export type SessionUser = NonNullable<Awaited<ReturnType<typeof getSessionUser>>>;

/** Delete the session row backing the request's cookie (logout). */
export async function destroySession(req: NextRequest) {
  const token = req.cookies.get(SESSION_COOKIE)?.value;
  if (!token) return;
  await db.session.deleteMany({ where: { token } });
}

/* ------------------------------ validation ----------------------------- */

export const ROLES = ["student", "teacher", "other"] as const;
export type Role = (typeof ROLES)[number];

export function validateRegistration(name: string, email: string, password: string): string | null {
  if (name.trim().length < 2 || name.trim().length > 60) {
    return "Please enter your full name (2–60 characters).";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return "Please enter a valid email address.";
  }
  if (password.length < 8) {
    return "Password must be at least 8 characters long.";
  }
  if (password.length > 100) {
    return "Password must be at most 100 characters long.";
  }
  return null;
}

/** Silently record a learning-activity event and touch lastSeenAt. */
export async function logActivity(
  userId: string,
  type: string,
  detail?: string
) {
  await db.activity.create({
    data: { userId, type, detail: detail ?? null },
  });

  await db.user.update({
    where: { id: userId },
    data: { lastSeenAt: new Date() },
  });
}

export function publicUser(user: SessionUser) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
  };
}
