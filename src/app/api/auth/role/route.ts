import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSessionUser, logActivity, publicUser, ROLES } from "@/lib/auth";

/** Save the answer to the post-login "Who are you?" question. */
export async function PUT(req: NextRequest) {
  try {
    const user = await getSessionUser(req);
    if (!user) return NextResponse.json({ error: "Not signed in." }, { status: 401 });

    const body = await req.json().catch(() => null);
    const role = typeof body?.role === "string" ? body.role : "";
    if (!(ROLES as readonly string[]).includes(role)) {
      return NextResponse.json({ error: "Please choose Student, Teacher or Other." }, { status: 400 });
    }

    const updated = await db.user.update({
      where: { id: user.id },
      data: { role },
    });
    await logActivity(user.id, "role_selected", role).catch(() => undefined);

    return NextResponse.json({ user: publicUser({ ...user, role: updated.role }) });
  } catch (err) {
    console.error("[auth/role]", err);
    return NextResponse.json({ error: "Could not save your choice. Please try again." }, { status: 500 });
  }
}
