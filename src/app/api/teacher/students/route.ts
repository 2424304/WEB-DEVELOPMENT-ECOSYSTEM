import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";

/** Faculty-only: per-student learning summary. Non-teachers get a plain 404. */
export async function GET(req: NextRequest) {
  try {
    const user = await getSessionUser(req);
    if (!user || user.role !== "teacher") {
      return NextResponse.json({ error: "Not found." }, { status: 404 });
    }

    const rows = await db.user.findMany({
      where: { role: "student" },
      include: { progress: true },
      orderBy: { createdAt: "desc" },
    });

    const students = rows.map((u) => {
      let p = { lessons: {} as Record<string, unknown>, exercises: {} as Record<string, unknown>, weekly: {} as Record<string, unknown>, quizScores: {} as Record<string, { score: number; total: number; at: string }>, savedProjects: [] as string[] };
      try {
        const parsed = JSON.parse(u.progress?.data ?? "{}");
        p = { ...p, ...parsed };
      } catch {
        // keep empty defaults
      }
      const scores = Object.values(p.quizScores ?? {});
      const avgQuizPct = scores.length
        ? Math.round((scores.reduce((a, s) => a + s.score / s.total, 0) / scores.length) * 100)
        : null;

      return {
        id: u.id,
        name: u.name,
        email: u.email,
        createdAt: u.createdAt,
        lastSeenAt: u.lastSeenAt,
        timeSpentSec: u.timeSpentSec,
        lessons: Object.keys(p.lessons ?? {}).length,
        exercises: Object.keys(p.exercises ?? {}).length,
        weekly: Object.keys(p.weekly ?? {}).length,
        quizzes: scores.length,
        avgQuizPct,
        saved: (p.savedProjects ?? []).length,
      };
    });

    const WEEK = 7 * 24 * 60 * 60 * 1000;
    const stats = {
      total: students.length,
      activeWeek: students.filter((s) => s.lastSeenAt && Date.now() - new Date(s.lastSeenAt).getTime() < WEEK).length,
      totalTimeSec: students.reduce((a, s) => a + s.timeSpentSec, 0),
      totalQuizzes: students.reduce((a, s) => a + s.quizzes, 0),
    };

    return NextResponse.json({ students, stats });
  } catch (err) {
    console.error("[teacher/students]", err);
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }
}
