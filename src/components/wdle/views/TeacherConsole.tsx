"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Activity as ActivityIcon,
  BadgeCheck,
  Bookmark,
  BookCheck,
  CircleMinus,
  Clock,
  Flame,
  GraduationCap,
  ListChecks,
  LogIn,
  RefreshCw,
  ShieldCheck,
  Trophy,
  UserPlus,
  Users,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { MODULES } from "@/content/curriculum";
import { ASSESSMENTS } from "@/content/assessments";
import { PRACTICE_EXERCISES, WEEKLY_MINI_PROJECTS } from "@/content/practice";
import { PROJECTS } from "@/content/projects";
import { useAuth } from "@/hooks/use-auth";
import type { WDLEProgress } from "@/hooks/use-progress";

/* ------------------------------ data shapes ------------------------------ */

interface StudentSummary {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  lastSeenAt: string | null;
  timeSpentSec: number;
  lessons: number;
  exercises: number;
  weekly: number;
  quizzes: number;
  avgQuizPct: number | null;
  saved: number;
}

interface Stats {
  total: number;
  activeWeek: number;
  totalTimeSec: number;
  totalQuizzes: number;
}

interface Activity {
  id: string;
  type: string;
  detail: string | null;
  createdAt: string;
}

interface StudentDetail {
  student: {
    id: string;
    name: string;
    email: string;
    createdAt: string;
    lastSeenAt: string | null;
    timeSpentSec: number;
  };
  progress: WDLEProgress | null;
  activities: Activity[];
}

/* --------------------------- lookup / formatting -------------------------- */

const lessonTitles = new Map<string, string>();
MODULES.forEach((m) => m.lessons.forEach((l) => lessonTitles.set(l.id, l.title)));
const exerciseTitles = new Map<string, string>(PRACTICE_EXERCISES.map((e) => [e.id, e.title]));
const weeklyTitles = new Map<string, string>(WEEKLY_MINI_PROJECTS.map((w) => [w.id, w.title]));
const projectTitles = new Map<string, string>(PROJECTS.map((p) => [p.id, p.title]));
const assessmentTitles = new Map<string, string>(ASSESSMENTS.map((a) => [a.id, a.title]));

function fmtDuration(sec: number): string {
  if (sec < 60) return sec > 0 ? "<1m" : "—";
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

function fmtWhen(iso: string | null): string {
  if (!iso) return "Never";
  try {
    return formatDistanceToNow(new Date(iso), { addSuffix: true });
  } catch {
    return "—";
  }
}

function lessonLabel(id: string): string {
  return lessonTitles.get(id) ?? lessonTitles.get(id.split("/").pop() ?? "") ?? id;
}

const ROLE_LABEL: Record<string, string> = { student: "a student", teacher: "a teacher", other: "other" };

function activityLabel(a: Activity): string {
  const d = a.detail ?? "";
  switch (a.type) {
    case "register": return "Created their WDLE account";
    case "login": return "Signed in to WDLE";
    case "role_selected": return `Joined as ${ROLE_LABEL[d] ?? d}`;
    case "lesson_completed": return `Completed lesson: ${lessonLabel(d)}`;
    case "lesson_unmarked": return `Unmarked lesson: ${lessonLabel(d)}`;
    case "exercise_completed": return `Solved exercise: ${exerciseTitles.get(d) ?? d}`;
    case "exercise_unmarked": return `Reopened exercise: ${exerciseTitles.get(d) ?? d}`;
    case "weekly_completed": return `Submitted weekly project: ${weeklyTitles.get(d) ?? d}`;
    case "weekly_unmarked": return `Unmarked weekly project: ${weeklyTitles.get(d) ?? d}`;
    case "quiz_attempted": {
      const [id, score] = d.split(" ");
      return `Attempted quiz: ${assessmentTitles.get(id) ?? id} (${score ?? ""})`;
    }
    case "project_saved": return `Bookmarked project: ${projectTitles.get(d) ?? d}`;
    case "project_removed": return `Removed bookmark: ${projectTitles.get(d) ?? d}`;
    default: return a.type;
  }
}

function activityIcon(type: string) {
  if (type.startsWith("lesson")) return BookCheck;
  if (type.startsWith("exercise") || type.startsWith("weekly")) return ListChecks;
  if (type === "quiz_attempted") return Trophy;
  if (type.startsWith("project")) return Bookmark;
  if (type === "register") return UserPlus;
  if (type === "role_selected") return ShieldCheck;
  return LogIn;
}

/* ------------------------------- component ------------------------------- */

export function TeacherConsole({ navigate }: { navigate: (v: string) => void }) {
  const { user } = useAuth();
  const [students, setStudents] = useState<StudentSummary[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [detail, setDetail] = useState<StudentDetail | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/teacher/students");
      if (!res.ok) throw new Error("Could not load the class data.");
      const data = await res.json();
      setStudents(data.students ?? []);
      setStats(data.stats ?? null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load the class data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // Load detail when a student row is opened.
  useEffect(() => {
    if (!selected) return;
    setDetail(null);
    setDetailLoading(true);
    fetch(`/api/teacher/students/${selected}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("Not found"))))
      .then((d) => setDetail(d))
      .catch(() => setDetail(null))
      .finally(() => setDetailLoading(false));
  }, [selected]);

  const initials = useMemo(
    () =>
      (detail?.student.name ?? "")
        .trim()
        .split(/\s+/)
        .map((p) => p[0])
        .slice(0, 2)
        .join("")
        .toUpperCase(),
    [detail]
  );

  // Defensive: only teachers ever reach this component.
  if (user?.role !== "teacher") return null;

  const cards = [
    { icon: Users, label: "Students on WDLE", value: String(stats?.total ?? 0) },
    { icon: Flame, label: "Active this week", value: String(stats?.activeWeek ?? 0) },
    { icon: Clock, label: "Total learning time", value: fmtDuration(stats?.totalTimeSec ?? 0) },
    { icon: Trophy, label: "Quiz attempts", value: String(stats?.totalQuizzes ?? 0) },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-electric-600">
            <ShieldCheck className="h-3.5 w-3.5" /> Faculty console
          </p>
          <h1 className="mt-1 text-3xl font-bold text-navy-800">Classroom insights</h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">
            A private workspace for teachers: see how each student is progressing through the
            curriculum, how much time they have invested in the platform, and the activities they
            have completed. Click a student for their full timeline.
          </p>
        </div>
        <Button variant="outline" onClick={load} disabled={loading}>
          <RefreshCw className={`mr-2 h-4 w-4 ${loading ? "animate-spin" : ""}`} aria-hidden />
          Refresh
        </Button>
      </header>

      {error && (
        <div role="alert" className="mt-6 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Overview */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <div key={c.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-electric-50 text-electric-600">
                <c.icon className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <p className="text-xl font-bold text-navy-800">{c.value}</p>
                <p className="text-xs text-slate-500">{c.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Students table */}
      <section className="mt-8" aria-labelledby="students-heading">
        <h2 id="students-heading" className="text-lg font-bold text-navy-800">
          Students ({students.length})
        </h2>
        {loading ? (
          <div className="mt-4 flex h-40 items-center justify-center rounded-2xl border border-slate-200 bg-white">
            <div className="flex items-center gap-3 text-sm text-slate-500">
              <RefreshCw className="h-4 w-4 animate-spin" aria-hidden /> Loading class data…
            </div>
          </div>
        ) : students.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
            <GraduationCap className="mx-auto h-8 w-8 text-slate-400" aria-hidden />
            <p className="mt-3 text-sm font-medium text-slate-600">No students yet</p>
            <p className="mt-1 text-xs text-slate-500">
              Students appear here once they create accounts and choose &ldquo;Student&rdquo;.
            </p>
          </div>
        ) : (
          <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <Table>
              <TableHeader>
                <TableRow className="bg-slate-50">
                  <TableHead>Student</TableHead>
                  <TableHead className="text-center">Lessons</TableHead>
                  <TableHead className="text-center">Exercises</TableHead>
                  <TableHead className="text-center">Weekly</TableHead>
                  <TableHead className="text-center">Quizzes</TableHead>
                  <TableHead className="text-center">Avg. score</TableHead>
                  <TableHead className="text-center">Time invested</TableHead>
                  <TableHead className="text-center">Last active</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {students.map((s) => (
                  <TableRow
                    key={s.id}
                    onClick={() => setSelected(s.id)}
                    className="cursor-pointer transition-colors hover:bg-electric-50/50"
                  >
                    <TableCell>
                      <p className="font-semibold text-navy-800">{s.name}</p>
                      <p className="text-xs text-slate-500">{s.email}</p>
                    </TableCell>
                    <TableCell className="text-center font-medium">{s.lessons}</TableCell>
                    <TableCell className="text-center font-medium">{s.exercises}</TableCell>
                    <TableCell className="text-center font-medium">{s.weekly}</TableCell>
                    <TableCell className="text-center font-medium">{s.quizzes}</TableCell>
                    <TableCell className="text-center">
                      {s.avgQuizPct === null ? (
                        <span className="text-slate-400">—</span>
                      ) : (
                        <span className={s.avgQuizPct >= 60 ? "font-semibold text-green-600" : s.avgQuizPct >= 40 ? "font-semibold text-amber-600" : "font-semibold text-red-500"}>
                          {s.avgQuizPct}%
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="text-center font-medium">{fmtDuration(s.timeSpentSec)}</TableCell>
                    <TableCell className="text-center text-xs text-slate-500">{fmtWhen(s.lastSeenAt)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </section>

      <p className="mt-6 flex items-start gap-2 rounded-xl bg-slate-50 p-4 text-xs text-slate-500">
        <ActivityIcon className="mt-0.5 h-4 w-4 shrink-0" />
        Learning time is measured while WDLE is open in the foreground. Activity history covers
        lessons, exercises, weekly projects, quizzes, bookmarks and sign-ins. This console is
        available only to teacher accounts.
      </p>

      {/* Student detail dialog */}
      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-h-[85vh] max-w-2xl overflow-y-auto" aria-describedby={undefined}>
          {detailLoading || !detail ? (
            <>
              <DialogTitle className="sr-only">Loading student details</DialogTitle>
              <div className="flex h-48 items-center justify-center">
                <div className="flex items-center gap-3 text-sm text-slate-500">
                  <RefreshCw className="h-4 w-4 animate-spin" aria-hidden /> Loading student…
                </div>
              </div>
            </>
          ) : (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-3 text-left">
                  <span aria-hidden className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-electric-600 text-sm font-bold text-white">
                    {initials}
                  </span>
                  <span>
                    {detail.student.name}
                    <span className="block text-xs font-normal text-slate-500">{detail.student.email}</span>
                  </span>
                </DialogTitle>
                <DialogDescription className="text-left">
                  Member since {new Date(detail.student.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}{" "}
                  · invested <strong>{fmtDuration(detail.student.timeSpentSec)}</strong> · last active{" "}
                  <strong>{fmtWhen(detail.student.lastSeenAt)}</strong>
                </DialogDescription>
              </DialogHeader>

              {/* Progress bars */}
              <div className="mt-2 space-y-3">
                {(() => {
                  const p = detail.progress;
                  const rows = [
                    { label: "Lessons", done: p ? Object.keys(p.lessons).length : 0, total: MODULES.reduce((a, m) => a + m.lessons.length, 0) },
                    { label: "Exercises", done: p ? Object.keys(p.exercises).length : 0, total: PRACTICE_EXERCISES.length },
                    { label: "Weekly projects", done: p ? Object.keys(p.weekly).length : 0, total: WEEKLY_MINI_PROJECTS.length },
                  ];
                  return rows.map((r) => {
                    const pct = Math.round((r.done / r.total) * 100) || 0;
                    return (
                      <div key={r.label}>
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-navy-800">{r.label}</span>
                          <span className="text-slate-500">{r.done}/{r.total} ({pct}%)</span>
                        </div>
                        <div className="mt-1 h-2 overflow-hidden rounded-full bg-slate-100">
                          <div className="h-full rounded-full bg-gradient-to-r from-electric-600 to-aqua-500" style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    );
                  });
                })()}
              </div>

              {/* Quiz scores */}
              {detail.progress && Object.keys(detail.progress.quizScores).length > 0 && (
                <div className="mt-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Quiz attempts</p>
                  <div className="mt-2 grid gap-2 sm:grid-cols-2">
                    {Object.entries(detail.progress.quizScores).map(([id, s]) => {
                      const pct = Math.round((s.score / s.total) * 100);
                      return (
                        <div key={id} className="rounded-xl border border-slate-200 p-3">
                          <p className="text-xs font-semibold text-navy-800">{assessmentTitles.get(id) ?? id}</p>
                          <p className="mt-0.5 text-sm font-bold text-electric-700">{s.score}/{s.total} <span className="text-xs font-normal text-slate-500">· {pct}% · {fmtWhen(s.at)}</span></p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Activity timeline */}
              <div className="mt-5">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Recent activity</p>
                {detail.activities.length === 0 ? (
                  <p className="mt-2 rounded-xl border border-dashed border-slate-300 p-4 text-center text-xs text-slate-500">
                    No recorded activity yet.
                  </p>
                ) : (
                  <ul className="mt-2 max-h-72 space-y-1.5 overflow-y-auto pr-1">
                    {detail.activities.map((a) => {
                      const Icon = activityIcon(a.type);
                      return (
                        <li key={a.id} className="flex items-start gap-2.5 rounded-lg border border-slate-100 bg-slate-50/50 px-3 py-2">
                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white text-electric-600 shadow-sm">
                            <Icon className="h-3.5 w-3.5" aria-hidden />
                          </span>
                          <span className="flex-1 text-xs leading-relaxed text-slate-700">{activityLabel(a)}</span>
                          <span className="shrink-0 text-[11px] text-slate-400">{fmtWhen(a.createdAt)}</span>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <p className="flex items-center gap-1.5 text-[11px] text-slate-400">
                  <BadgeCheck className="h-3.5 w-3.5" aria-hidden /> Visible only to teacher accounts
                </p>
                <Button size="sm" variant="outline" onClick={() => setSelected(null)}>
                  <CircleMinus className="mr-1.5 h-3.5 w-3.5" aria-hidden /> Close
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
