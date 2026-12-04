"use client";

import { ArrowRight, Atom, BookOpen, Boxes, Code2, FileCode, GitBranch, Globe, GraduationCap, LayoutGrid, MousePointerClick, Palette, Rocket, Smartphone, User, Braces, ClipboardCheck, MoveHorizontal, Eye } from "lucide-react";
import { MODULES, LEARNING_JOURNEY } from "@/content/curriculum";
import { PROJECTS } from "@/content/projects";
import { INFOGRAPHIC_META } from "../infographics";
import type { NavFn } from "../nav";

const ECOSYSTEM = [
  { id: "curriculum", icon: GraduationCap, title: "Structured Learning Paths", desc: "14 modules from web fundamentals to React, sequenced by prerequisites." },
  { id: "handbook", icon: BookOpen, title: "Complete Learning Handbook", desc: "Beginner-friendly lessons with concept visuals, examples and self-checks." },
  { id: "practice", icon: Code2, title: "Daily Coding Practice", desc: "16 exercises + 6 weekly mini-projects with hints and sample solutions." },
  { id: "projects", icon: Boxes, title: "Project-Based Learning", desc: "11 guided projects with rubrics, checklists and starter code." },
  { id: "templates", icon: LayoutGrid, title: "Ready-to-Study Templates", desc: "7 starter templates you can read, customise and deploy." },
  { id: "github", icon: GitBranch, title: "Git & GitHub Resources", desc: "Commands, workflows and safe habits explained for first-timers." },
  { id: "deployment", icon: Rocket, title: "Website Deployment Hub", desc: "GitHub Pages, Vercel, Netlify, domains and troubleshooting." },
  { id: "resources", icon: BookOpen, title: "Quick Reference Library", desc: "Cheat sheets, debugging playbook, shortcuts and trusted links." },
  { id: "faculty", icon: GraduationCap, title: "Faculty Teaching Resources", desc: "Teaching plans, question banks, viva questions and rubrics." },
];

const QUICK_ACCESS = [
  { label: "HTML Cheat Sheet", view: "resources", param: "cheats" },
  { label: "CSS Quick Reference", view: "resources", param: "cheats" },
  { label: "JavaScript Practice", view: "practice", param: "JavaScript" },
  { label: "Git Command Reference", view: "resources", param: "cheats" },
  { label: "Deployment Checklist", view: "deployment" },
  { label: "Debugging Guide", view: "resources", param: "debug" },
];

const DIFF_STYLE: Record<string, string> = {
  Beginner: "bg-green-100 text-green-800",
  Intermediate: "bg-amber-100 text-amber-800",
  Advanced: "bg-red-100 text-red-800",
};

export function Home({ navigate }: { navigate: NavFn }) {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(600px 300px at 85% -10%, rgba(37,99,235,.35), transparent), radial-gradient(500px 260px at 10% 110%, rgba(6,182,212,.25), transparent)",
          }}
          aria-hidden
        />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-electric-200">
                <span className="h-1.5 w-1.5 rounded-full bg-aqua-400" />
                Department of Computer Science · DSVV
              </div>
              <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
                From First Line of Code to{" "}
                <span className="bg-gradient-to-r from-electric-400 to-aqua-400 bg-clip-text text-transparent">
                  Your First Live Website
                </span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-electric-100/80">
                A structured, hands-on learning ecosystem designed to help computer science
                students understand web development, build real projects, and publish
                professional websites with confidence.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  onClick={() => navigate("curriculum")}
                  className="inline-flex items-center gap-2 rounded-lg bg-electric-600 px-6 py-3 text-sm font-semibold shadow-lg shadow-electric-600/25 transition-colors hover:bg-electric-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-aqua-400"
                >
                  Start Learning <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  onClick={() => navigate("visuals")}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-aqua-400"
                >
                  <Eye className="h-4 w-4" /> Explore Concept Visuals
                </button>
              </div>
              <p className="mt-6 max-w-md text-xs leading-relaxed text-electric-100/50">
                “Every student of the Department of Computer Science should be able to design,
                develop, and deploy a professional website.”
              </p>
            </div>

            {/* Learn → Practice → Build → Deploy visual */}
            <div className="relative" aria-hidden>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                <div className="flex items-center justify-between gap-2">
                  {["Learn", "Practice", "Build", "Deploy"].map((step, i) => (
                    <div key={step} className="flex flex-1 items-center">
                      <div className="flex flex-col items-center gap-2">
                        <span className={`flex h-12 w-12 items-center justify-center rounded-xl text-lg font-bold ${["bg-electric-600", "bg-violet-600", "bg-amber-500", "bg-green-500"][i]} shadow-lg`}>
                          {["01", "02", "03", "04"][i]}
                        </span>
                        <span className="text-xs font-semibold">{step}</span>
                      </div>
                      {i < 3 && <span className="mx-1 h-px flex-1 bg-gradient-to-r from-white/30 to-white/10 sm:mx-2" />}
                    </div>
                  ))}
                </div>
                <div className="mt-6 rounded-xl bg-navy-950/70 p-4 font-mono text-[12.5px] leading-relaxed text-slate-300">
                  <p><span className="text-electric-300">$</span> git add .</p>
                  <p><span className="text-electric-300">$</span> git commit -m <span className="text-green-300">&quot;My first website&quot;</span></p>
                  <p><span className="text-electric-300">$</span> git push origin main</p>
                  <p className="mt-2 text-green-300">✓ Deployed → https://you.github.io</p>
                </div>
                <p className="mt-4 text-center text-xs text-electric-100/60">
                  Everything here is learnable in one structured journey — no prior experience needed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Learning journey */}
      <section className="bg-white py-16" aria-labelledby="journey-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 id="journey-heading" className="text-2xl font-bold text-navy-800 sm:text-3xl">Your learning journey</h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Fourteen modules in a sensible order. Start at the top — each one prepares you for the next.
          </p>
          <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {LEARNING_JOURNEY.map((s) => (
              <li key={s.step}>
                <button
                  onClick={() => navigate("module", s.moduleId)}
                  className="group h-full w-full rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-electric-300 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-500"
                >
                  <p className="text-xs font-bold text-electric-600">{s.step}</p>
                  <p className="mt-1.5 text-sm font-semibold text-navy-800">{MODULES.find((m) => m.id === s.moduleId)?.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">{s.blurb}</p>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Ecosystem */}
      <section className="bg-slate-50 py-16" aria-labelledby="eco-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 id="eco-heading" className="text-2xl font-bold text-navy-800 sm:text-3xl">Explore the ecosystem</h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Nine connected areas — learn, practise, build, ship, and teach — all in one platform.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ECOSYSTEM.map((e) => {
              const Icon = e.icon;
              return (
                <button
                  key={e.id + e.title}
                  onClick={() => navigate(e.id)}
                  className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-electric-300 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-500"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-electric-50 text-electric-600 transition-colors group-hover:bg-electric-600 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3.5 font-semibold text-navy-800">{e.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{e.desc}</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Concept visuals showcase */}
      <section className="bg-navy-900 py-16 text-white" aria-labelledby="visuals-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="visuals-heading" className="text-2xl font-bold sm:text-3xl">Learn visually, from day one</h2>
              <p className="mt-2 max-w-2xl text-sm text-electric-100/70">
                {INFOGRAPHIC_META.length} hand-drawn concept infographics — client-server, box model,
                Flexbox axes, DOM tree, Git areas, deployment pipeline and more — embedded exactly
                where first-year students need them.
              </p>
            </div>
            <button
              onClick={() => navigate("visuals")}
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-aqua-400"
            >
              Open visual library <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {INFOGRAPHIC_META.slice(0, 8).map((v) => (
              <button
                key={v.id}
                onClick={() => navigate("visuals")}
                className="rounded-xl border border-white/10 bg-white/5 p-4 text-left transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-aqua-400"
              >
                <p className="text-[10px] font-bold uppercase tracking-wider text-aqua-400">{v.module}</p>
                <p className="mt-1 text-sm font-semibold">{v.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-electric-100/60">{v.desc}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured projects */}
      <section className="bg-white py-16" aria-labelledby="proj-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="proj-heading" className="text-2xl font-bold text-navy-800 sm:text-3xl">Featured projects</h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600">
                Learn by building — every project has a full guide, testing checklist and 100-point rubric.
              </p>
            </div>
            <button
              onClick={() => navigate("projects")}
              className="text-sm font-semibold text-electric-600 hover:text-electric-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-500"
            >
              View all 11 projects →
            </button>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.slice(0, 6).map((p) => (
              <button
                key={p.id}
                onClick={() => navigate("project", p.id)}
                className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-electric-300 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-500"
              >
                <div className="flex items-center justify-between">
                  <span className="text-2xl" aria-hidden>{p.emoji}</span>
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${DIFF_STYLE[p.level]}`}>{p.level}</span>
                </div>
                <h3 className="mt-3 font-semibold text-navy-800">{p.title}</h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600">{p.objective}</p>
                <p className="mt-3 text-xs font-medium text-slate-400">
                  ⏱ ~{p.hours} hours · {p.tech.slice(0, 3).join(" · ")}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Quick access */}
      <section className="bg-slate-50 py-14" aria-labelledby="quick-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 id="quick-heading" className="text-xl font-bold text-navy-800">Quick access</h2>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {QUICK_ACCESS.map((q) => (
              <button
                key={q.label}
                onClick={() => navigate(q.view, q.param)}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:border-electric-300 hover:text-electric-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-500"
              >
                {q.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-gradient-to-br from-electric-700 to-navy-800 py-16 text-white" aria-labelledby="cta-heading">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 id="cta-heading" className="text-2xl font-bold sm:text-3xl">Ready to write your first line of code?</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-electric-100/80">
            Begin with Module 1 — no installations, no experience required. By the end of the
            journey, your portfolio will be live on the internet with your own URL.
          </p>
          <button
            onClick={() => navigate("module", "web-fundamentals")}
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-navy-900 shadow-lg transition-colors hover:bg-electric-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-aqua-400"
          >
            Start Module 1 — Web Fundamentals <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
