"use client";

import { useState } from "react";
import { Bookmark, BookmarkCheck, CircleCheck } from "lucide-react";
import { PROJECTS, getProject } from "@/content/projects";
import { TEMPLATES, getTemplate } from "@/content/templates";
import { CodeBlock } from "../CodeBlock";
import type { NavFn } from "../nav";
import type { WDLEProgress } from "@/hooks/use-progress";
import { Button } from "@/components/ui/button";

const DIFF_STYLE: Record<string, string> = {
  Beginner: "bg-green-100 text-green-800",
  Intermediate: "bg-amber-100 text-amber-800",
  Advanced: "bg-red-100 text-red-800",
};

/* ------------------------------- PROJECTS ------------------------------- */
export function ProjectsList({
  navigate,
  progress,
  toggleSaved,
}: {
  navigate: NavFn;
  progress: WDLEProgress;
  toggleSaved: (id: string) => void;
}) {
  const groups: [string, string][] = [
    ["Beginner", "Start here — pure HTML/CSS confidence builders"],
    ["Intermediate", "Multi-page sites, JS interactivity, forms"],
    ["Advanced", "Deployed, documented, portfolio-grade work"],
  ];
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <header>
        <p className="text-xs font-bold uppercase tracking-wider text-electric-600">Project-based learning lab</p>
        <h1 className="mt-1 text-3xl font-bold text-navy-800">11 guided projects — learn by building</h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">
          Every project ships with objectives, a step-by-step plan, design guidance, testing and
          accessibility checklists, submission requirements and a transparent 100-point rubric.
          Bookmark projects you plan to build — bookmarks are saved locally.
        </p>
      </header>

      {groups.map(([level, blurb]) => (
        <section key={level} className="mt-10" aria-labelledby={`pg-${level}`}>
          <h2 id={`pg-${level}`} className="text-lg font-bold text-navy-800">
            {level} <span className="ml-1 text-sm font-normal text-slate-500">— {blurb}</span>
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {PROJECTS.filter((p) => p.level === level).map((p) => {
              const saved = progress.savedProjects.includes(p.id);
              return (
                <article key={p.id} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-electric-300 hover:shadow-md">
                  <div className="flex items-start justify-between">
                    <span className="text-2xl" aria-hidden>{p.emoji}</span>
                    <button
                      onClick={() => toggleSaved(p.id)}
                      aria-label={saved ? `Remove ${p.title} bookmark` : `Bookmark ${p.title}`}
                      aria-pressed={saved}
                      className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-50 hover:text-electric-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-500"
                    >
                      {saved ? <BookmarkCheck className="h-5 w-5 text-electric-600" /> : <Bookmark className="h-5 w-5" />}
                    </button>
                  </div>
                  <h3 className="mt-2 font-semibold text-navy-800">{p.title}</h3>
                  <span className={`mt-1 w-fit rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${DIFF_STYLE[p.level]}`}>{p.level}</span>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{p.objective}</p>
                  <p className="mt-3 text-xs text-slate-400">⏱ ~{p.hours} hours · {p.tech.length} technologies</p>
                  <Button className="mt-3 w-fit" size="sm" onClick={() => navigate("project", p.id)}>Open project guide →</Button>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

export function ProjectDetail({
  projectId,
  navigate,
  progress,
  toggleSaved,
}: {
  projectId: string;
  navigate: NavFn;
  progress: WDLEProgress;
  toggleSaved: (id: string) => void;
}) {
  const p = getProject(projectId);
  if (!p) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-navy-800">Project not found</h1>
        <button onClick={() => navigate("projects")} className="mt-4 text-electric-600 underline">Back to projects</button>
      </div>
    );
  }
  const saved = progress.savedProjects.includes(p.id);
  const totalMarks = p.rubric.reduce((a, r) => a + r.marks, 0);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
        <button onClick={() => navigate("home")} className="hover:text-electric-600">Home</button>
        <span className="mx-1.5">/</span>
        <button onClick={() => navigate("projects")} className="hover:text-electric-600">Projects</button>
        <span className="mx-1.5">/</span><span className="font-medium text-slate-700">{p.title}</span>
      </nav>

      <header className="mt-4 rounded-2xl border border-electric-100 bg-gradient-to-br from-electric-50 to-white p-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-4xl" aria-hidden>{p.emoji}</span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${DIFF_STYLE[p.level]}`}>{p.level}</span>
              <span className="text-xs text-slate-500">⏱ ~{p.hours} hours</span>
            </div>
            <h1 className="mt-1 text-2xl font-bold text-navy-800 sm:text-3xl">{p.title}</h1>
          </div>
          <Button variant={saved ? "secondary" : "outline"} className="ml-auto" onClick={() => toggleSaved(p.id)}>
            {saved ? <BookmarkCheck className="mr-2 h-4 w-4 text-electric-600" /> : <Bookmark className="mr-2 h-4 w-4" />}
            {saved ? "Bookmarked" : "Bookmark"}
          </Button>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-slate-700"><strong>Objective: </strong>{p.objective}</p>
        <p className="mt-2 text-sm leading-relaxed text-slate-700"><strong>Problem statement: </strong>{p.problem}</p>
      </header>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">Learning outcomes</h2>
          <ul className="mt-3 space-y-1.5 text-sm text-slate-700">{p.outcomes.map((o) => <li key={o}>→ {o}</li>)}</ul>
        </section>
        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">Required technologies</h2>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {p.tech.map((t) => <span key={t} className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">{t}</span>)}
          </div>
          <h2 className="mt-4 text-sm font-bold uppercase tracking-wider text-slate-500">Prerequisites</h2>
          <ul className="mt-2 space-y-1 text-sm text-slate-600">{p.prerequisites.map((x) => <li key={x}>• {x}</li>)}</ul>
        </section>
      </div>

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">Features to implement</h2>
        <ul className="mt-3 grid gap-1.5 text-sm text-slate-700 sm:grid-cols-2">{p.features.map((f) => <li key={f}>☐ {f}</li>)}</ul>
      </section>

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">Suggested folder structure</h2>
        <div className="mt-3"><CodeBlock code={p.structure} language="bash" /></div>
      </section>

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">Step-by-step development plan</h2>
        <ol className="mt-4 space-y-4">
          {p.plan.map((s, i) => (
            <li key={s.step} className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-electric-600 text-xs font-bold text-white">{i + 1}</span>
              <div>
                <h3 className="text-sm font-bold text-navy-800">{s.step}</h3>
                <p className="mt-0.5 text-sm text-slate-600">{s.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">Design guidance</h2>
          <ul className="mt-3 space-y-1.5 text-sm text-slate-700">{p.design.map((d) => <li key={d}>🎨 {d}</li>)}</ul>
        </section>
        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">Optional extension challenges</h2>
          <ul className="mt-3 space-y-1.5 text-sm text-slate-700">{p.extensions.map((d) => <li key={d}>🚀 {d}</li>)}</ul>
        </section>
      </div>

      {p.starter?.map((s) => (
        <section key={s.file} className="mt-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">Starter code — {s.file}</h2>
          <CodeBlock code={s.code} language="html" caption="A scaffolding to make your first run honest — replace every placeholder with real content." />
        </section>
      ))}

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-green-200 bg-green-50/40 p-5">
          <h2 className="text-sm font-bold uppercase tracking-wider text-green-700">Testing checklist</h2>
          <ul className="mt-3 space-y-1.5 text-sm text-slate-700">{p.testing.map((t) => <li key={t}><CircleCheck className="mr-1.5 inline h-3.5 w-3.5 text-green-500" />{t}</li>)}</ul>
        </div>
        <div className="rounded-2xl border border-violet-200 bg-violet-50/40 p-5">
          <h2 className="text-sm font-bold uppercase tracking-wider text-violet-700">Accessibility checklist</h2>
          <ul className="mt-3 space-y-1.5 text-sm text-slate-700">{p.accessibility.map((t) => <li key={t}><CircleCheck className="mr-1.5 inline h-3.5 w-3.5 text-violet-500" />{t}</li>)}</ul>
        </div>
      </div>

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">Submission requirements</h2>
        <ul className="mt-3 space-y-1.5 text-sm text-slate-700">{p.submission.map((t) => <li key={t}>📦 {t}</li>)}</ul>
      </section>

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5" aria-labelledby="rubric-h">
        <h2 id="rubric-h" className="text-sm font-bold uppercase tracking-wider text-slate-500">Evaluation rubric — {totalMarks} points</h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="bg-navy-800 text-white">
                <th className="px-4 py-2.5 font-semibold">Criterion</th>
                <th className="px-4 py-2.5 font-semibold">Marks</th>
                <th className="px-4 py-2.5 font-semibold">What satisfactory work looks like</th>
              </tr>
            </thead>
            <tbody>
              {p.rubric.map((r, i) => (
                <tr key={r.criterion} className={i % 2 ? "bg-slate-50" : ""}>
                  <td className="border-t border-slate-100 px-4 py-2.5 font-semibold text-navy-800">{r.criterion}</td>
                  <td className="border-t border-slate-100 px-4 py-2.5 font-bold text-electric-700">{r.marks}</td>
                  <td className="border-t border-slate-100 px-4 py-2.5 text-slate-600">{r.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-slate-400">Marks are awarded by faculty during review — WDLE does not auto-grade projects.</p>
      </section>
    </div>
  );
}

/* ------------------------------- TEMPLATES ------------------------------- */
export function TemplatesView({
  templateId,
  navigate,
}: {
  templateId?: string;
  navigate: NavFn;
}) {
  const t = templateId ? getTemplate(templateId) : undefined;

  if (t) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
          <button onClick={() => navigate("templates")} className="hover:text-electric-600">Templates</button>
          <span className="mx-1.5">/</span><span className="font-medium text-slate-700">{t.name}</span>
        </nav>
        <header className="mt-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${DIFF_STYLE[t.difficulty]}`}>{t.difficulty}</span>
            {t.tech.map((x) => <span key={x} className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">{x}</span>)}
          </div>
          <h1 className="mt-2 text-3xl font-bold text-navy-800">{t.name}</h1>
          <p className="mt-2 text-base text-slate-600">{t.purpose}</p>
        </header>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">Included features</h2>
          <ul className="mt-3 grid gap-1.5 text-sm text-slate-700 sm:grid-cols-2">{t.features.map((f) => <li key={f}>✓ {f}</li>)}</ul>
        </section>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <section className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">Setup instructions</h2>
            <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-slate-700">{t.setup.map((s) => <li key={s}>{s}</li>)}</ol>
          </section>
          <section className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">Customisation guide</h2>
            <ul className="mt-3 space-y-1.5 text-sm text-slate-700">{t.customization.map((s) => <li key={s}>→ {s}</li>)}</ul>
          </section>
          <section className="rounded-2xl border border-violet-200 bg-violet-50/40 p-5">
            <h2 className="text-sm font-bold uppercase tracking-wider text-violet-700">Accessibility guidance</h2>
            <ul className="mt-3 space-y-1.5 text-sm text-slate-700">{t.accessibility.map((s) => <li key={s}>♿ {s}</li>)}</ul>
          </section>
          <section className="rounded-2xl border border-electric-200 bg-electric-50/40 p-5">
            <h2 className="text-sm font-bold uppercase tracking-wider text-electric-700">Responsive design notes</h2>
            <ul className="mt-3 space-y-1.5 text-sm text-slate-700">{t.responsive.map((s) => <li key={s}>📱 {s}</li>)}</ul>
          </section>
        </div>

        <section className="mt-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">Folder structure</h2>
          <CodeBlock code={t.structure} language="bash" />
        </section>

        <section className="mt-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">Starter file — {t.starter.file}</h2>
          <CodeBlock code={t.starter.code} language="html" caption="Copy this into your editor to start. All [bracketed] text is a replaceable placeholder." />
        </section>

        <section className="mt-6 rounded-2xl border border-green-200 bg-green-50/40 p-5">
          <h2 className="text-sm font-bold uppercase tracking-wider text-green-700">Deployment</h2>
          <p className="mt-2 text-sm text-slate-700">{t.deployment}</p>
        </section>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <header>
        <p className="text-xs font-bold uppercase tracking-wider text-electric-600">Reusable templates library</p>
        <h1 className="mt-1 text-3xl font-bold text-navy-800">7 starter templates</h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">
          Each template is a small, complete codebase meant to be read and rebuilt — not just
          copied. Every starter file uses clearly marked [placeholders] so you cannot ship it
          accidentally; make it yours, then deploy it with the Deployment Hub.
        </p>
      </header>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {TEMPLATES.map((tpl) => (
          <button key={tpl.id} onClick={() => navigate("template", tpl.id)}
            className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-electric-300 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-500">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-navy-800">{tpl.name}</h2>
              <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${DIFF_STYLE[tpl.difficulty]}`}>{tpl.difficulty}</span>
            </div>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{tpl.purpose}</p>
            <p className="mt-3 text-xs text-slate-400">{tpl.features.length} features · {tpl.tech.join(" · ")}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
