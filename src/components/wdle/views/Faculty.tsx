"use client";

import { useMemo, useState } from "react";
import { BadgeCheck, CloudUpload, GraduationCap, Info, LogOut, Search, ShieldCheck, UserPlus, Users } from "lucide-react";
import { TEACHING_PLANS, VIVA_QUESTIONS, RUBRIC_FULL, ACADEMIC_INTEGRITY } from "@/content/faculty";
import { MODULES, allLessons } from "@/content/curriculum";
import { ASSESSMENTS } from "@/content/assessments";
import { PROJECTS } from "@/content/projects";
import { CHEAT_SHEETS } from "@/content/resources";
import type { NavFn } from "../nav";
import type { WDLEProgress } from "@/hooks/use-progress";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";

/* ------------------------------- FACULTY ------------------------------- */
export function FacultyView({ navigate }: { navigate: NavFn }) {
  const totalHours = MODULES.reduce((a, m) => a + m.hours, 0);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <header>
        <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-electric-600"><GraduationCap className="h-3.5 w-3.5" /> Faculty teaching guide</p>
        <h1 className="mt-1 text-3xl font-bold text-navy-800">Teach with WDLE</h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">
          WDLE is designed for teachers as much as students: a sequenced curriculum with suggested
          hours, per-module teaching plans, a curated question bank, viva questions, project
          supervision guidance and a transparent evaluation rubric. These materials are the
          internship team&apos;s teaching suggestions — not an officially approved syllabus — and are
          meant to be adapted by faculty.
        </p>
      </header>

      <section className="mt-8 grid gap-4 sm:grid-cols-4">
        {[
          { v: MODULES.length, l: "modules sequenced" },
          { v: `${totalHours}h`, l: "suggested teaching+practice time" },
          { v: allLessons().length, l: "handbook lessons ready" },
          { v: ASSESSMENTS.reduce((a, q) => a + q.questions.length, 0), l: "MCQs in the question bank" },
        ].map((s) => (
          <div key={s.l} className="rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm">
            <p className="text-2xl font-bold text-electric-700">{s.v}</p>
            <p className="mt-1 text-xs text-slate-500">{s.l}</p>
          </div>
        ))}
      </section>

      <section className="mt-10" aria-labelledby="tp-heading">
        <h2 id="tp-heading" className="text-xl font-bold text-navy-800">Curriculum planning & teaching plans</h2>
        <p className="mt-1 text-sm text-slate-500">
          One compact plan per module: duration, approach, demo ideas, classroom exercise, homework
          and the assessment checkpoint. Suggested pacing: ~1 level (3–4 modules) per month.
        </p>
        <div className="mt-5 space-y-3">
          {TEACHING_PLANS.map((tp) => (
            <details key={tp.moduleId} className="rounded-2xl border border-slate-200 bg-white shadow-sm">
              <summary className="flex cursor-pointer items-center gap-3 p-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-navy-800 text-xs font-bold text-white">
                  {MODULES.find((m) => m.id === tp.moduleId)?.number}
                </span>
                <span className="font-semibold text-navy-800">{tp.moduleTitle}</span>
                <span className="ml-auto text-xs text-slate-400">{tp.sessions.length} session{tp.sessions.length > 1 ? "s" : ""}</span>
              </summary>
              <div className="border-t border-slate-100 p-4">
                {tp.sessions.map((s, i) => (
                  <div key={i} className="mb-4 last:mb-0 rounded-xl bg-slate-50 p-4">
                    <p className="text-sm font-bold text-navy-800">{s.topic} <span className="ml-1 text-xs font-normal text-slate-500">· {s.duration}</span></p>
                    <div className="mt-2 grid gap-2 text-[13px] text-slate-600 sm:grid-cols-2">
                      <p><strong>Approach: </strong>{s.approach}</p>
                      <p><strong>Demo idea: </strong>{s.demo}</p>
                      <p><strong>Classroom exercise: </strong>{s.exercise}</p>
                      <p><strong>Homework: </strong>{s.homework}</p>
                      <p className="sm:col-span-2"><strong>Assessment checkpoint: </strong>{s.assessment}</p>
                    </div>
                  </div>
                ))}
              </div>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-12" aria-labelledby="qb-heading">
        <h2 id="qb-heading" className="text-xl font-bold text-navy-800">Question bank & viva questions</h2>
        <p className="mt-1 text-sm text-slate-500">
          All {ASSESSMENTS.reduce((a, q) => a + q.questions.length, 0)} MCQs (with answer keys and
          explanations) live in the Assessment Center — every quiz is reusable as a weekly
          assessment by instructing students to attempt it and report their practice score.
        </p>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {VIVA_QUESTIONS.map((v) => (
            <div key={v.module} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-sm font-bold uppercase tracking-wider text-electric-700">{v.module}</h3>
              <ul className="mt-2.5 space-y-1.5 text-sm text-slate-700">
                {v.questions.map((q) => <li key={q}>❓ {q}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12" aria-labelledby="rubric-heading">
        <h2 id="rubric-heading" className="text-xl font-bold text-navy-800">Project evaluation rubric — 100 points</h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead><tr className="bg-navy-800 text-white"><th className="px-4 py-2.5 font-semibold">Criterion</th><th className="px-4 py-2.5 font-semibold">Max marks</th><th className="px-4 py-2.5 font-semibold">Satisfactory work looks like</th></tr></thead>
            <tbody>
              {RUBRIC_FULL.map((r, i) => (
                <tr key={r.criterion} className={i % 2 ? "bg-slate-50" : ""}>
                  <td className="border-t border-slate-100 px-4 py-2.5 font-semibold text-navy-800">{r.criterion}</td>
                  <td className="border-t border-slate-100 px-4 py-2.5 font-bold text-electric-700">{r.marks}</td>
                  <td className="border-t border-slate-100 px-4 py-2.5 text-slate-600">{r.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Button className="mt-3" variant="outline" onClick={() => navigate("projects")}>View per-project rubric variants →</Button>
      </section>

      <section className="mt-12 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="inline-flex items-center gap-2 font-bold text-navy-800"><Users className="h-4 w-4 text-electric-600" /> Project supervision guide</h2>
          <ul className="mt-3 space-y-1.5 text-sm text-slate-700">
            <li>Assign from the 11-project library by level; require the live URL + repo at submission.</li>
            <li>Set minimum requirements from each project&apos;s features list; extensions are for stretch goals.</li>
            <li>Review source code AND commit history — the history shows the real process.</li>
            <li>Test responsiveness by resizing to 320px; test accessibility by keyboard-only navigation.</li>
            <li>Use the testing + accessibility checklists on each project page as your review script.</li>
            <li>Give feedback against rubric criteria, not personal taste — it keeps grading fair.</li>
          </ul>
        </div>
        <div className="rounded-2xl border border-violet-200 bg-violet-50/50 p-5">
          <h2 className="inline-flex items-center gap-2 font-bold text-navy-800"><ShieldCheck className="h-4 w-4 text-violet-600" /> Academic integrity</h2>
          <ul className="mt-3 space-y-1.5 text-sm text-slate-700">
            {ACADEMIC_INTEGRITY.principles.map((p) => <li key={p}>• {p}</li>)}
          </ul>
          <h3 className="mt-4 text-xs font-bold uppercase tracking-wider text-violet-700">Fair review techniques</h3>
          <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
            {ACADEMIC_INTEGRITY.facultyChecks.map((c) => <li key={c}>✓ {c}</li>)}
          </ul>
        </div>
      </section>

      <p className="mt-8 flex items-start gap-2 rounded-xl bg-slate-50 p-4 text-xs text-slate-500">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        WDLE is an internship deliverable. Teaching plans, question banks and rubrics here are
        proposed educational material for departmental use and improvement — they do not represent
        official university curriculum or policy, and no institutional endorsement is claimed.
      </p>
    </div>
  );
}

function initialsOf(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

/* ------------------------------- DASHBOARD ------------------------------- */
export function Dashboard({
  navigate,
  progress,
  reset,
}: {
  navigate: NavFn;
  progress: WDLEProgress;
  reset: () => void;
}) {
  const { user, logout } = useAuth();
  const { toast } = useToast();
  const totalLessons = allLessons().length;
  const doneLessons = Object.keys(progress.lessons).length;
  const doneExercises = Object.keys(progress.exercises).length;
  const doneWeekly = Object.keys(progress.weekly).length;
  const quizzesTaken = Object.keys(progress.quizScores).length;
  const overall = Math.round(((doneLessons / totalLessons) * 100) || 0);

  const currentModule = useMemo(
    () => MODULES.find((m) => m.lessons.some((l) => !progress.lessons[l.id])) ?? MODULES[MODULES.length - 1],
    [progress]
  );
  const nextLesson = currentModule?.lessons.find((l) => !progress.lessons[l.id]) ?? currentModule?.lessons[0];

  const stats = [
    { v: `${doneLessons}/${totalLessons}`, l: "lessons completed" },
    { v: `${doneExercises}/${16}`, l: "exercises completed" },
    { v: `${doneWeekly}/${6}`, l: "weekly projects" },
    { v: `${quizzesTaken}`, l: "quizzes attempted" },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <header>
        <p className="text-xs font-bold uppercase tracking-wider text-electric-600">My learning progress</p>
        <h1 className="mt-1 text-3xl font-bold text-navy-800">Your dashboard</h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">
          {user ? (
            <>
              Signed in as <strong>{user.name}</strong> ({user.email}) — every lesson mark, quiz
              score and bookmark below syncs to your account automatically.
            </>
          ) : (
            <>
              Progress is currently stored <strong>locally in this browser only</strong> (localStorage).
              Reading content never needs login — but a free account keeps your progress safe and
              synced across devices.
            </>
          )}
        </p>
      </header>

      {user ? (
        <section
          aria-label="Your account"
          className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-electric-100 bg-gradient-to-br from-electric-50 to-white p-6"
        >
          <div className="flex items-center gap-4">
            <span
              aria-hidden
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-electric-600 text-lg font-bold text-white"
            >
              {initialsOf(user.name)}
            </span>
            <div>
              <p className="flex items-center gap-1.5 text-lg font-bold text-navy-800">
                {user.name}
                <BadgeCheck className="h-4 w-4 text-electric-600" aria-label="Signed in" />
              </p>
              <p className="text-sm text-slate-600">{user.email}</p>
              <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                <CloudUpload className="h-3.5 w-3.5 text-green-600" aria-hidden />
                Progress synced to your account · member since{" "}
                {new Date(user.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            onClick={async () => {
              await logout();
              toast({ title: "Logged out", description: "Your progress is saved to your account for next time." });
              navigate("home");
            }}
          >
            <LogOut className="mr-2 h-4 w-4" aria-hidden />
            Log out
          </Button>
        </section>
      ) : (
        <section
          aria-label="Create an account"
          className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-electric-100 bg-gradient-to-br from-electric-50 to-white p-6"
        >
          <div>
            <p className="font-bold text-navy-800">Keep your progress forever</p>
            <p className="mt-1 max-w-md text-sm text-slate-600">
              Create a free account and your lessons, quiz scores and bookmarks sync to it —
              continue on any device, even if this browser clears its data.
            </p>
          </div>
          <Button onClick={() => navigate("register")}>
            <UserPlus className="mr-2 h-4 w-4" aria-hidden />
            Create a free account
          </Button>
        </section>
      )}

      <div className="mt-8 rounded-2xl border border-electric-100 bg-gradient-to-br from-electric-50 to-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-slate-600">Overall completion</p>
            <p className="text-4xl font-bold text-navy-800">{overall}%</p>
          </div>
          {nextLesson && (
            <div className="text-right">
              <p className="text-xs font-semibold uppercase tracking-wider text-electric-600">Recommended next lesson</p>
              <p className="mt-1 font-bold text-navy-800">{nextLesson.title}</p>
              <p className="text-xs text-slate-500">Module {currentModule?.number}: {currentModule?.title}</p>
              <Button size="sm" className="mt-2" onClick={() => navigate("lesson", currentModule.id, nextLesson.id)}>
                Continue learning →
              </Button>
            </div>
          )}
        </div>
        <div className="mt-4 h-3 overflow-hidden rounded-full bg-white">
          <div className="h-full rounded-full bg-gradient-to-r from-electric-600 to-aqua-500 transition-all" style={{ width: `${overall}%` }} />
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.l} className="rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm">
            <p className="text-2xl font-bold text-navy-800">{s.v}</p>
            <p className="mt-1 text-xs text-slate-500">{s.l}</p>
          </div>
        ))}
      </div>

      {Object.keys(progress.quizScores).length > 0 && (
        <section className="mt-8" aria-labelledby="qs-heading">
          <h2 id="qs-heading" className="text-lg font-bold text-navy-800">Quiz scores (practice)</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {Object.entries(progress.quizScores).map(([id, s]) => {
              const a = ASSESSMENTS.find((x) => x.id === id);
              const pct = Math.round((s.score / s.total) * 100);
              return (
                <div key={id} className="rounded-xl border border-slate-200 bg-white p-4">
                  <p className="text-sm font-semibold text-navy-800">{a?.title ?? id}</p>
                  <p className="mt-1 text-2xl font-bold text-electric-700">{s.score}/{s.total}</p>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
                    <div className={`h-full rounded-full ${pct >= 80 ? "bg-green-500" : pct >= 50 ? "bg-amber-500" : "bg-red-400"}`} style={{ width: `${pct}%` }} />
                  </div>
                  <button onClick={() => navigate("assessment", id)} className="mt-2 text-xs font-semibold text-electric-600 hover:underline">Retake →</button>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {progress.savedProjects.length > 0 && (
        <section className="mt-8" aria-labelledby="sp-heading">
          <h2 id="sp-heading" className="text-lg font-bold text-navy-800">Bookmarked projects</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {progress.savedProjects.map((pid) => {
              const p = PROJECTS.find((x) => x.id === pid);
              if (!p) return null;
              return (
                <button key={pid} onClick={() => navigate("project", pid)} className="rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm transition-colors hover:border-electric-300">
                  <p className="text-sm font-semibold text-navy-800">{p.emoji} {p.title}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{p.level} · ~{p.hours}h</p>
                </button>
              );
            })}
          </div>
        </section>
      )}

      <section className="mt-10 rounded-2xl border border-red-200 bg-red-50/50 p-5">
        <h2 className="font-bold text-red-800">Reset all progress</h2>
        <p className="mt-1 text-sm text-slate-600">
          This clears every lesson mark, exercise completion, quiz score and bookmark
          {user ? " — both in this browser and on your account" : " stored in this browser"}. It
          cannot be undone.
        </p>
        <Button variant="destructive" className="mt-3" onClick={reset}>Reset all progress</Button>
      </section>
    </div>
  );
}

/* ------------------------------- SEARCH ------------------------------- */
export function SearchView({ navigate, initialQuery }: { navigate: NavFn; initialQuery?: string }) {
  const [q, setQ] = useState(initialQuery ?? "");

  const results = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return null;
    const out: { kind: string; title: string; sub: string; go: () => void }[] = [];

    MODULES.forEach((m) => {
      if (m.title.toLowerCase().includes(query) || m.tagline.toLowerCase().includes(query) || m.concepts.some((c) => c.toLowerCase().includes(query)))
        out.push({ kind: "Module", title: `${m.number}. ${m.title}`, sub: m.tagline, go: () => navigate("module", m.id) });
      m.lessons.forEach((l) => {
        if (l.title.toLowerCase().includes(query))
          out.push({ kind: "Lesson", title: l.title, sub: `Module ${m.number}: ${m.title}`, go: () => navigate("lesson", m.id, l.id) });
      });
    });
    PROJECTS.forEach((p) => {
      if (p.title.toLowerCase().includes(query) || p.objective.toLowerCase().includes(query))
        out.push({ kind: "Project", title: p.title, sub: `${p.level} · ${p.objective}`, go: () => navigate("project", p.id) });
    });
    ASSESSMENTS.forEach((a) => {
      if (a.title.toLowerCase().includes(query) || a.topic.toLowerCase().includes(query))
        out.push({ kind: "Assessment", title: a.title, sub: `${a.topic} · ${a.questions.length} questions`, go: () => navigate("assessment", a.id) });
    });
    CHEAT_SECTIONS_LOOP: for (const sheet of CHEAT_SHEETS) {
      if (sheet.title.toLowerCase().includes(query)) {
        out.push({ kind: "Cheat sheet", title: sheet.title, sub: "Reference", go: () => navigate("resources", "cheats") });
        continue;
      }
      for (const sec of sheet.sections) {
        if (sec.rows.some((r) => r.code.toLowerCase().includes(query) || r.meaning.toLowerCase().includes(query))) {
          out.push({ kind: "Cheat sheet", title: sheet.title, sub: sec.title, go: () => navigate("resources", "cheats") });
          break CHEAT_SECTIONS_LOOP;
        }
      }
    }
    return out;
  }, [q, navigate]);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <header>
        <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-electric-600"><Search className="h-3.5 w-3.5" /> Search WDLE</p>
        <h1 className="mt-1 text-3xl font-bold text-navy-800">Find lessons, projects, quizzes and references</h1>
      </header>
      <div className="relative mt-6">
        <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" aria-hidden />
        <input
          type="search"
          autoFocus
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Try “flexbox”, “deployment”, “counter”, “git”…"
          aria-label="Search query"
          className="w-full rounded-2xl border border-slate-200 bg-white py-3.5 pl-12 pr-4 text-base shadow-sm focus:border-electric-400 focus:outline-none focus:ring-2 focus:ring-electric-100"
        />
      </div>

      {results && (
        <div className="mt-6 space-y-2">
          <p className="text-xs font-semibold text-slate-400">{results.length} result{results.length === 1 ? "" : "s"}</p>
          {results.map((r, i) => (
            <button key={i} onClick={r.go}
              className="flex w-full items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm transition-colors hover:border-electric-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-500">
              <span className="rounded-md bg-electric-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-electric-700">{r.kind}</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold text-navy-800">{r.title}</span>
                <span className="block truncate text-xs text-slate-500">{r.sub}</span>
              </span>
            </button>
          ))}
          {results.length === 0 && (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <p className="text-sm font-semibold text-navy-800">No matches for “{q}”</p>
              <p className="mt-1 text-sm text-slate-500">Try a broader term like “CSS”, “forms”, “git” or “portfolio”.</p>
            </div>
          )}
        </div>
      )}
      {!results && (
        <p className="mt-6 text-sm text-slate-500">Start typing above — the search covers all modules, lessons, projects, assessments and cheat sheets.</p>
      )}
    </div>
  );
}

/* ------------------------------- 404 ------------------------------- */
export function NotFound({ navigate }: { navigate: NavFn }) {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="text-6xl font-bold text-electric-600">404</p>
      <h1 className="mt-3 text-2xl font-bold text-navy-800">This page doesn&apos;t exist</h1>
      <p className="mt-2 text-sm text-slate-600">
        The link may be outdated. Everything in WDLE is reachable from the navigation above.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <Button onClick={() => navigate("home")}>Go home</Button>
        <Button variant="outline" onClick={() => navigate("curriculum")}>Browse curriculum</Button>
      </div>
    </div>
  );
}
