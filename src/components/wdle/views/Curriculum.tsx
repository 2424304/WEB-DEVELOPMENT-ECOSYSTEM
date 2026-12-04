"use client";

import { useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, Clock, Filter } from "lucide-react";
import { MODULES } from "@/content/curriculum";
import { PROJECTS, getProject } from "@/content/projects";
import type { NavFn } from "../nav";
import type { WDLEProgress } from "@/hooks/use-progress";

const DIFF_STYLE: Record<string, string> = {
  Beginner: "bg-green-100 text-green-800",
  Intermediate: "bg-amber-100 text-amber-800",
  Advanced: "bg-red-100 text-red-800",
};

export function Curriculum({
  navigate,
  progress,
}: {
  navigate: NavFn;
  progress: WDLEProgress;
}) {
  const [diff, setDiff] = useState<string>("All");
  const [status, setStatus] = useState<string>("All");

  const filtered = useMemo(
    () =>
      MODULES.filter((m) => (diff === "All" ? true : m.difficulty === diff)).filter((m) => {
        if (status === "All") return true;
        const done = m.lessons.every((l) => progress.lessons[l.id]);
        const started = m.lessons.some((l) => progress.lessons[l.id]);
        return status === "Completed" ? done : started && !done ? true : status === "Not started" ? !started : false;
      }),
    [diff, status, progress]
  );

  const totalHours = MODULES.reduce((a, m) => a + m.hours, 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <header>
        <p className="text-xs font-bold uppercase tracking-wider text-electric-600">Learning paths</p>
        <h1 className="mt-1 text-3xl font-bold text-navy-800">Curriculum — 14 modules, beginner to React</h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">
          The sequence below follows real prerequisites: understand the web → structure with HTML →
          style with CSS → make it responsive → program with JavaScript → make it interactive →
          version it, deploy it, present it. Git and GitHub can be started early and practised
          throughout — nothing stops you learning them in parallel with HTML.
        </p>
      </header>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
          <Filter className="h-3.5 w-3.5" /> Filter:
        </span>
        {["All", "Beginner", "Intermediate", "Advanced"].map((d) => (
          <button
            key={d}
            onClick={() => setDiff(d)}
            aria-pressed={diff === d}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-500 ${
              diff === d ? "bg-electric-600 text-white" : "bg-white text-slate-600 ring-1 ring-slate-200 hover:ring-electric-300"
            }`}
          >
            {d}
          </button>
        ))}
        <span className="ml-2 text-xs text-slate-300">|</span>
        {["All", "Not started", "In progress", "Completed"].map((s) => (
          <button
            key={s}
            onClick={() => setStatus(s)}
            aria-pressed={status === s}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-500 ${
              status === s ? "bg-navy-800 text-white" : "bg-white text-slate-600 ring-1 ring-slate-200 hover:ring-electric-300"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((m) => {
          const doneCount = m.lessons.filter((l) => progress.lessons[l.id]).length;
          const total = m.lessons.length;
          const complete = doneCount === total && total > 0;
          return (
            <article
              key={m.id}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-electric-300 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-electric-600 to-electric-400 text-sm font-bold text-white">
                  {String(m.number).padStart(2, "0")}
                </span>
                <div className="flex flex-col items-end gap-1.5">
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${DIFF_STYLE[m.difficulty]}`}>{m.difficulty}</span>
                  <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                    <Clock className="h-3 w-3" /> ~{m.hours}h
                  </span>
                </div>
              </div>
              <h2 className="mt-3 font-semibold text-navy-800">
                Module {m.number}: {m.title}
              </h2>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600">{m.tagline}</p>
              <div className="mt-3 flex flex-wrap gap-1">
                {m.concepts.slice(0, 4).map((c) => (
                  <span key={c} className="rounded-md bg-slate-100 px-2 py-0.5 text-[10.5px] font-medium text-slate-600">{c}</span>
                ))}
                {m.concepts.length > 4 && <span className="text-[10.5px] text-slate-400">+{m.concepts.length - 4} more</span>}
              </div>
              <div className="mt-4">
                <div className="flex items-center justify-between text-[11px] font-medium text-slate-500">
                  <span>{doneCount}/{total} lessons complete</span>
                  {complete && <span className="inline-flex items-center gap-1 text-green-600"><CheckCircle2 className="h-3.5 w-3.5" /> Done</span>}
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-gradient-to-r from-electric-600 to-aqua-500" style={{ width: `${total ? (doneCount / total) * 100 : 0}%` }} />
                </div>
              </div>
              <button
                onClick={() => navigate("module", m.id)}
                className="mt-4 inline-flex items-center gap-2 self-start rounded-lg bg-navy-800 px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-navy-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-500"
              >
                {doneCount > 0 ? "Continue module" : "Open module"} <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </article>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <p className="mt-10 rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
          No modules match this filter combination yet. Try “All”.
        </p>
      )}

      {/* Curriculum table */}
      <section className="mt-14" aria-labelledby="table-heading">
        <h2 id="table-heading" className="text-xl font-bold text-navy-800">Curriculum at a glance</h2>
        <p className="mt-1 text-sm text-slate-500">
          {MODULES.length} modules · ~{totalHours} estimated study hours (realistic pace: 4–6 focused weeks per level).
        </p>
        <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead>
              <tr className="bg-navy-800 text-white">
                {["Module", "Difficulty", "Prerequisites", "Est. hours", "Practical outcome", "Related projects"].map((h) => (
                  <th key={h} className="px-4 py-3 font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MODULES.map((m, i) => (
                <tr key={m.id} className={i % 2 ? "bg-slate-50" : "bg-white"}>
                  <td className="border-t border-slate-100 px-4 py-3">
                    <button onClick={() => navigate("module", m.id)} className="font-semibold text-electric-700 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-500">
                      {m.number}. {m.title}
                    </button>
                  </td>
                  <td className="border-t border-slate-100 px-4 py-3">{m.difficulty}</td>
                  <td className="border-t border-slate-100 px-4 py-3 text-slate-500">
                    {m.prerequisites.length === 0 ? "—" : m.prerequisites.map((p) => MODULES.find((x) => x.id === p)?.number).filter(Boolean).join(", ")}
                  </td>
                  <td className="border-t border-slate-100 px-4 py-3">{m.hours}h</td>
                  <td className="border-t border-slate-100 px-4 py-3 text-slate-600">{m.outcomes[0]}</td>
                  <td className="border-t border-slate-100 px-4 py-3 text-slate-500">
                    {m.projectIds.length
                      ? m.projectIds.map((pid) => PROJECTS.find((p) => p.id === pid)?.title).filter(Boolean).join(", ")
                      : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-slate-400">
          Note: module sequence and hours are the WDLE team&apos;s proposed teaching plan for this
          internship deliverable — not an officially approved syllabus.
        </p>
      </section>
    </div>
  );
}

export function ModuleDetail({
  moduleId,
  navigate,
  progress,
}: {
  moduleId: string;
  navigate: NavFn;
  progress: WDLEProgress;
}) {
  const m = MODULES.find((x) => x.id === moduleId);
  if (!m) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-navy-800">Module not found</h1>
        <button onClick={() => navigate("curriculum")} className="mt-4 text-electric-600 underline">Back to curriculum</button>
      </div>
    );
  }
  const nextM = MODULES.find((x) => x.id === m.nextModule);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
        <button onClick={() => navigate("home")} className="hover:text-electric-600">Home</button>
        <span className="mx-1.5">/</span>
        <button onClick={() => navigate("curriculum")} className="hover:text-electric-600">Curriculum</button>
        <span className="mx-1.5">/</span>
        <span className="font-medium text-slate-700">{m.title}</span>
      </nav>

      <header className="mt-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${DIFF_STYLE[m.difficulty]}`}>{m.difficulty}</span>
          <span className="inline-flex items-center gap-1 text-xs text-slate-500"><Clock className="h-3 w-3" /> ~{m.hours} hours</span>
          <span className="text-xs text-slate-500">{m.lessons.length} lessons</span>
        </div>
        <h1 className="mt-2 text-3xl font-bold text-navy-800">
          Module {m.number}: {m.title}
        </h1>
        <p className="mt-2 text-base text-slate-600">{m.tagline}</p>
      </header>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <section className="rounded-2xl border border-electric-100 bg-electric-50/50 p-5">
          <h2 className="text-sm font-bold uppercase tracking-wider text-electric-800">Learning objectives</h2>
          <ul className="mt-3 space-y-2">
            {m.objectives.map((o) => (
              <li key={o} className="flex gap-2 text-sm text-slate-700"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-electric-600" />{o}</li>
            ))}
          </ul>
        </section>
        <div className="space-y-4">
          <section className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">Prerequisites</h2>
            <p className="mt-2 text-sm text-slate-700">
              {m.prerequisites.length === 0
                ? "None — this is the starting point."
                : m.prerequisites.map((p) => MODULES.find((x) => x.id === p)?.title).join(" · ")}
            </p>
          </section>
          <section className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">Expected outcomes</h2>
            <ul className="mt-2 space-y-1.5">
              {m.outcomes.map((o) => <li key={o} className="text-sm text-slate-700">→ {o}</li>)}
            </ul>
          </section>
        </div>
      </div>

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">Concepts covered</h2>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {m.concepts.map((c) => (
            <span key={c} className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">{c}</span>
          ))}
        </div>
      </section>

      <section className="mt-10" aria-labelledby="lessons-heading">
        <h2 id="lessons-heading" className="text-xl font-bold text-navy-800">Lessons</h2>
        <ol className="mt-4 space-y-3">
          {m.lessons.map((l, i) => {
            const done = !!progress.lessons[l.id];
            return (
              <li key={l.id}>
                <button
                  onClick={() => navigate("lesson", m.id, l.id)}
                  className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-500 ${
                    done ? "border-green-200 bg-green-50/40" : "border-slate-200 bg-white hover:border-electric-300"
                  }`}
                >
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${done ? "bg-green-500 text-white" : "bg-electric-50 text-electric-700"}`}>
                    {done ? <CheckCircle2 className="h-5 w-5" /> : i + 1}
                  </span>
                  <span className="flex-1">
                    <span className="block font-semibold text-navy-800">{l.title}</span>
                    <span className="mt-0.5 block text-xs text-slate-500">
                      ~{l.minutes} min read ·{" "}
                      {l.blocks.filter((b) => b.type === "infographic").length > 0
                        ? `${l.blocks.filter((b) => b.type === "infographic").length} concept visual${l.blocks.filter((b) => b.type === "infographic").length > 1 ? "s" : ""} · `
                        : ""}
                      {l.blocks.filter((b) => b.type === "code").length} code examples
                    </span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-slate-400" />
                </button>
              </li>
            );
          })}
        </ol>
      </section>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">Related projects</h2>
          <div className="mt-3 space-y-2">
            {m.projectIds.length === 0 && <p className="text-sm text-slate-500">No projects for this module — concepts feed later projects.</p>}
            {m.projectIds.map((pid) => {
              const p = getProject(pid);
              if (!p) return null;
              return (
                <button key={pid} onClick={() => navigate("project", pid)} className="flex w-full items-center justify-between rounded-lg border border-slate-200 px-3.5 py-2.5 text-left text-sm font-medium text-slate-700 hover:border-electric-300 hover:text-electric-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-500">
                  {p.emoji} {p.title} <span className="text-xs text-slate-400">{p.level}</span>
                </button>
              );
            })}
          </div>
        </section>
        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">Recommended resources</h2>
          <ul className="mt-3 space-y-2">
            {m.resources.map((r) => (
              <li key={r.url}>
                <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-electric-600 hover:underline">
                  {r.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-navy-900 p-5 text-white">
        <p className="text-sm font-medium">
          Finished this module? {nextM ? <>Next up: <strong>Module {nextM.number}: {nextM.title}</strong></> : "You reached the end of the journey!"}
        </p>
        <div className="flex gap-2">
          <button onClick={() => navigate("assessments")} className="rounded-lg border border-white/20 px-4 py-2 text-[13px] font-semibold hover:bg-white/10">
            Take the quiz
          </button>
          {nextM && (
            <button onClick={() => navigate("module", nextM.id)} className="inline-flex items-center gap-1.5 rounded-lg bg-electric-600 px-4 py-2 text-[13px] font-semibold hover:bg-electric-500">
              Next module <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
