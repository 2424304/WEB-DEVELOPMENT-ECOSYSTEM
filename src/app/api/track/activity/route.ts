import { NextRequest, NextResponse } from "next/server";
import { getSessionUser, logActivity } from "@/lib/auth";

const ALLOWED = new Set([
  "lesson_completed", "lesson_unmarked",
  "exercise_completed", "exercise_unmarked",
  "weekly_completed", "weekly_unmarked",
  "quiz_attempted",
  "project_saved", "project_removed",
]);

/** Silent learning-activity log — fire-and-forget from the client. */
export async function POST(req: NextRequest) {
  try {
    const user = await getSessionUser(req);
    if (!user) return NextResponse.json({ ok: false }, { status: 401 });

    const body = await req.json().catch(() => null);
    const type = typeof body?.type === "string" ? body.type : "";
    const detail = typeof body?.detail === "string" ? body.detail.slice(0, 200) : undefined;

    if (!ALLOWED.has(type)) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }

    await logActivity(user.id, type, detail);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[track/activity]", err);
    // Never surface analytics failures to the learner.
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}
