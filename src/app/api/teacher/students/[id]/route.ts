import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";

/** Faculty-only: one student's full progress + activity timeline. Non-teachers get a plain 404. */
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getSessionUser(req);
    if (!user || user.role !== "teacher") {
      return NextResponse.json({ error: "Not found." }, { status: 404 });
    }

    const { id } = await params;

    const student = await db.user.findFirst({
      where: { id, role: "student" },
      include: { progress: true },
    });
    if (!student) return NextResponse.json({ error: "Not found." }, { status: 404 });

    let progress = null;
    try {
      progress = JSON.parse(student.progress?.data ?? "null");
    } catch {
      progress = null;
    }

    const activities = await db.activity.findMany({
      where: { userId: student.id },
      orderBy: { createdAt: "desc" },
      take: 100,
    });

    return NextResponse.json({
      student: {
        id: student.id,
        name: student.name,
        email: student.email,
        createdAt: student.createdAt,
        lastSeenAt: student.lastSeenAt,
        timeSpentSec: student.timeSpentSec,
      },
      progress,
      activities,
    });
  } catch (err) {
    console.error("[teacher/student-detail]", err);
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }
}
