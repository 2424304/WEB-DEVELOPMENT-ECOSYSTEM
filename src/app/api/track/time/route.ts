import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";

const MAX_SECONDS_PER_PING = 300; // cap each heartbeat

/**
 * Silent learning-time heartbeat. The client pings every 60 s while the tab is
 * visible; the server accumulates invested time and touches lastSeenAt.
 */
export async function POST(req: NextRequest) {
  try {
    const user = await getSessionUser(req);
    if (!user) return NextResponse.json({ ok: false }, { status: 401 });

    const body = await req.json().catch(() => null);
    const raw = Number(body?.seconds);
    const seconds = Number.isFinite(raw) ? Math.min(Math.max(Math.floor(raw), 0), MAX_SECONDS_PER_PING) : 0;

    if (seconds > 0) {
      await db.user.update({
        where: { id: user.id },
        data: {
          timeSpentSec: { increment: seconds },
          lastSeenAt: new Date(),
        },
      });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[track/time]", err);
    // Never surface analytics failures to the learner.
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}
