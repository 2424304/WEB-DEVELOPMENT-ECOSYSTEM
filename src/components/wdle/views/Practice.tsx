"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Eye, Lightbulb, Lock, RotateCcw, Trophy } from "lucide-react";
import { PRACTICE_EXERCISES, WEEKLY_MINI_PROJECTS } from "@/content/practice";
import { ASSESSMENTS } from "@/content/assessments";
import { QuizRunner } from "../QuizRunner";
import { CodeBlock } from "../CodeBlock";
import type { NavFn } from "../nav";
import type { WDLEProgress } from "@/hooks/use-progress";
import { Button } from "@/components/ui/button";

const TOPICS = ["All", "HTML", "CSS", "JavaScript", "Git & GitHub", "Deployment", "Web Fundamentals"] as const;
const LEVELS = ["All", "Beginner", "Intermediate", "Advanced"] as const;

export function Practice({
  initialTopic,
  progress,
  toggleExercise,
  toggleWeekly,
}: {
  initialTopic?: string;
  progress: WDLEProgress;
  toggleExercise: (id: string) => void;
  toggleWeekly: (id: string) => void;
}) {
  const [topic, setTopic] = useState<string>(initialTopic && TOPICS.includes(initialTopic as never) ? initialTopic : "All");
  const [level, setLevel] = useState<string>("All");
  const [showHints, setShowHints] = useState<Record<string, boolean>>({});
  const [showSolutions, setShowSolutions] = useState<Record<string, boolean>>({});

  const list = useMemo(
    () =>
      PRACTICE_EXERCISES.filter((e) => (topic === "All" ? true : e.topic === topic)).filter((e) =>
        level === "All" ? true : e.difficulty === level
      ),
    [topic, level]
  );

  const doneCount = PRACTICE_EXERCISES.filter((e) => progress.exercises[e.id]).length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <header>
        <p className="text-xs font-bold uppercase tracking-wider text-electric-600">Practice center</p>
        <h1 className="mt-1 text-3xl font-bold text-navy-800">Daily exercises & weekly mini-projects</h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">
          Attempt each exercise honestly before revealing hints or solutions — the struggle is where
          learning happens. Mark exercises complete as you finish them; progress is stored locally
          in this browser. {doneCount}/{PRACTICE_EXERCISES.length} completed so far.
        </p>
      </header>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        {TOPICS.map((t) => (
          <button key={t} onClick={() => setTopic(t)} aria-pressed={topic === t}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-500 ${
              topic === t ? "bg-electric-600 text-white" : "bg-white text-slate-600 ring-1 ring-slate-200 hover:ring-electric-300"}`}>
            {t}
          </button>
        ))}
        <span className="mx-1 text-slate-300">|</span>
        {LEVELS.map((l) => (
          <button key={l} onClick={() => setLevel(l)} aria-pressed={level === l}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-500 ${
              level === l ? "bg-navy-800 text-white" : "bg-white text-slate-600 ring-1 ring-slate-200 hover:ring-electric-300"}`}>
            {l}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {list.map((e) => {
          const done = !!progress.exercises[e.id];
          return (
            <article key={e.id} className={`flex flex-col rounded-2xl border p-5 shadow-sm ${done ? "border-green-200 bg-green-50/30" : "border-slate-200 bg-white"}`}>
              <div className="flex items-start justify-between gap-2">
                <h2 className="font-semibold text-navy-800">{e.title}</h2>
                <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                  e.difficulty === "Beginner" ? "bg-green-100 text-green-800" : e.difficulty === "Intermediate" ? "bg-amber-100 text-amber-800" : "bg-red-100 text-red-800"}`}>
                  {e.difficulty}
                </span>
              </div>
              <p className="mt-1 text-[11px] font-medium uppercase tracking-wide text-electric-600">{e.topic}</p>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-700">{e.task}</p>
              <p className="mt-3 rounded-lg bg-slate-50 p-3 text-xs text-slate-600">
                <strong className="text-slate-700">Expected result: </strong>{e.expected}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button variant="outline" size="sm" onClick={() => setShowHints((s) => ({ ...s, [e.id]: !s[e.id] }))}>
                  <Lightbulb className="mr-1.5 h-3.5 w-3.5 text-amber-500" />{showHints[e.id] ? "Hide hints" : `Hints (${e.hints.length})`}
                </Button>
                {e.solution && (
                  <Button variant="outline" size="sm" onClick={() => setShowSolutions((s) => ({ ...s, [e.id]: !s[e.id] }))}>
                    <Eye className="mr-1.5 h-3.5 w-3.5" />{showSolutions[e.id] ? "Hide solution" : "Sample solution"}
                  </Button>
                )}
                <Button size="sm" variant={done ? "secondary" : "default"} onClick={() => toggleExercise(e.id)}>
                  <CheckCircle2 className="mr-1.5 h-3.5 w-3.5" />{done ? "Completed ✓" : "Mark complete"}
                </Button>
              </div>
              {showHints[e.id] && (
                <ul className="mt-3 space-y-1.5 rounded-lg bg-amber-50 p-3 text-xs text-amber-900">
                  {e.hints.map((h, i) => <li key={i}>💡 {h}</li>)}
                </ul>
              )}
              {showSolutions[e.id] && e.solution && (
                <div className="mt-3">
                  <CodeBlock code={e.solution.code} language={e.solution.language} caption="One good way to solve it — compare, don't copy." />
                </div>
              )}
            </article>
          );
        })}
      </div>

      <section className="mt-14" aria-labelledby="weekly-heading">
        <h2 id="weekly-heading" className="text-xl font-bold text-navy-800">Weekly mini-projects</h2>
        <p className="mt-1 text-sm text-slate-500">A six-week habit loop: build something small every week, ship it, self-evaluate.</p>
        <div className="mt-5 space-y-4">
          {WEEKLY_MINI_PROJECTS.map((w) => {
            const done = !!progress.weekly[w.id];
            return (
              <details key={w.id} className={`group rounded-2xl border shadow-sm ${done ? "border-green-200 bg-green-50/30" : "border-slate-200 bg-white"}`}>
                <summary className="flex cursor-pointer items-center gap-3 p-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-electric-600 text-sm font-bold text-white">W{w.week}</span>
                  <span className="flex-1">
                    <span className="block font-semibold text-navy-800">{w.title}</span>
                    <span className="block text-xs text-slate-500">{w.objective}</span>
                  </span>
                  {done && <CheckCircle2 className="h-5 w-5 text-green-500" />}
                </summary>
                <div className="border-t border-slate-100 p-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Required features</h3>
                      <ul className="mt-2 space-y-1 text-sm text-slate-700">
                        {w.features.map((f) => <li key={f}>• {f}</li>)}
                      </ul>
                      <h3 className="mt-4 text-xs font-bold uppercase tracking-wider text-slate-500">Hints</h3>
                      <ul className="mt-2 space-y-1 text-sm text-slate-700">
                        {w.hints.map((h) => <li key={h}>💡 {h}</li>)}
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Submission checklist</h3>
                      <ul className="mt-2 space-y-1 text-sm text-slate-700">
                        {w.checklist.map((c) => <li key={c}>☐ {c}</li>)}
                      </ul>
                      <h3 className="mt-4 text-xs font-bold uppercase tracking-wider text-slate-500">Self-evaluation questions</h3>
                      <ul className="mt-2 space-y-1 text-sm text-slate-700">
                        {w.selfEval.map((q) => <li key={q}>🤔 {q}</li>)}
                      </ul>
                    </div>
                  </div>
                  <p className="mt-4 rounded-lg bg-electric-50 p-3 text-sm text-slate-700"><strong>Expected result: </strong>{w.expected}</p>
                  <Button size="sm" variant={done ? "secondary" : "default"} className="mt-3" onClick={() => toggleWeekly(w.id)}>
                    {done ? "Completed ✓ (tap to reset)" : "Mark weekly project complete"}
                  </Button>
                </div>
              </details>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export function Assessments({
  assessmentId,
  navigate,
  progress,
  saveQuizScore,
}: {
  assessmentId?: string;
  navigate: NavFn;
  progress: WDLEProgress;
  saveQuizScore: (id: string, score: number, total: number) => void;
}) {
  const active = assessmentId ? ASSESSMENTS.find((a) => a.id === assessmentId) : undefined;

  if (active) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
          <button onClick={() => navigate("assessments")} className="hover:text-electric-600">Assessment center</button>
          <span className="mx-1.5">/</span><span className="font-medium text-slate-700">{active.title}</span>
        </nav>
        <header className="mt-4">
          <h1 className="text-2xl font-bold text-navy-800">{active.title}</h1>
          <p className="mt-1 text-sm text-slate-500">
            {active.topic} · {active.difficulty} · {active.questions.length} questions · ~{active.minutes} min · {active.marks} marks (practice only)
          </p>
          <p className="mt-2 text-sm text-slate-600"><strong>Objectives: </strong>{active.objectives.join(" · ")}</p>
        </header>
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <QuizRunner assessment={active} onFinish={(s, t) => saveQuizScore(active.id, s, t)} />
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <header>
        <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-electric-600"><Trophy className="h-3.5 w-3.5" /> Assessment center</p>
        <h1 className="mt-1 text-3xl font-bold text-navy-800">Topic-wise practice quizzes</h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">
          {ASSESSMENTS.length} quizzes covering every module — instant scoring, full answer review
          with explanations, and a restart option. Scores here are self-practice indicators stored
          in your browser; they are not official examination results.
        </p>
      </header>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ASSESSMENTS.map((a) => {
          const prev = progress.quizScores[a.id];
          return (
            <button key={a.id} onClick={() => navigate("assessment", a.id)}
              className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-electric-300 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-500">
              <div className="flex items-center justify-between">
                <h2 className="font-semibold text-navy-800">{a.title}</h2>
                {prev && <span className="rounded-full bg-electric-50 px-2.5 py-0.5 text-[11px] font-bold text-electric-700">{prev.score}/{prev.total}</span>}
              </div>
              <p className="mt-1 text-xs font-medium uppercase tracking-wide text-slate-400">{a.topic} · {a.difficulty}</p>
              <p className="mt-2.5 flex-1 text-sm text-slate-600">{a.questions.length} questions · ~{a.minutes} min · {a.marks} marks</p>
              <p className="mt-3 text-xs font-semibold text-electric-600">{prev ? "Retake or review →" : "Start quiz →"}</p>
            </button>
          );
        })}
      </div>
      <section className="mt-12 rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-bold text-navy-800">Beyond MCQs — how assessment works in this course</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {[
            { t: "Practical assignments", d: "HTML builds, CSS challenges and JS exercises are graded with the project rubric — see the Projects section." },
            { t: "Weekly assessments", d: "Faculty can assemble weekly quizzes from the question bank in Faculty Resources." },
            { t: "Viva questions", d: "Oral checkpoints per module — sample questions live in the Faculty section." },
          ].map((x) => (
            <div key={x.t} className="rounded-xl bg-slate-50 p-4">
              <h3 className="text-sm font-bold text-navy-800">{x.t}</h3>
              <p className="mt-1 text-sm text-slate-600">{x.d}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
