import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";

const MAX_BYTES = 256 * 1024; // 256 KB ceiling — progress is small key/value data

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

/** Loose shape check: every known key keeps its expected container type. */
function isShapedLikeProgress(v: unknown): v is Record<string, unknown> {
  if (!isPlainObject(v)) return false;
  for (const key of ["lessons", "exercises", "weekly", "quizScores"]) {
    if (key in v && !isPlainObject(v[key])) return false;
  }
  if ("savedProjects" in v && !Array.isArray(v.savedProjects)) return false;
  return true;
}

export async function GET(req: NextRequest) {
  try {
    const user = await getSessionUser(req);
    if (!user) return NextResponse.json({ error: "Not signed in." }, { status: 401 });

    const row = await db.userProgress.findUnique({ where: { userId: user.id } });
    if (!row) return NextResponse.json({ progress: null });

    try {
      const parsed = JSON.parse(row.data);
      if (!isShapedLikeProgress(parsed)) {
        return NextResponse.json({ progress: null });
      }
      return NextResponse.json({ progress: parsed });
    } catch {
      return NextResponse.json({ progress: null });
    }
  } catch (err) {
    console.error("[progress/GET]", err);
    return NextResponse.json({ error: "Could not load your progress." }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const user = await getSessionUser(req);
    if (!user) return NextResponse.json({ error: "Not signed in." }, { status: 401 });

    const body = await req.json().catch(() => null);
    const progress = body?.progress;
    if (!isShapedLikeProgress(progress)) {
      return NextResponse.json({ error: "Invalid progress payload." }, { status: 400 });
    }

    const data = JSON.stringify(progress);
    if (data.length > MAX_BYTES) {
      return NextResponse.json({ error: "Progress payload too large." }, { status: 413 });
    }

    await db.userProgress.upsert({
      where: { userId: user.id },
      update: { data },
      create: { userId: user.id, data },
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[progress/PUT]", err);
    return NextResponse.json({ error: "Could not save your progress." }, { status: 500 });
  }
}
