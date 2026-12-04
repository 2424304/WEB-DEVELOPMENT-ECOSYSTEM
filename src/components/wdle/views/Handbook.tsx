"use client";

import { useEffect, useMemo, useRef } from "react";
import { ArrowLeft, ArrowRight, BookMarked, CheckCircle2, ChevronRight, Circle, Search, Sparkles } from "lucide-react";
import { MODULES, allLessons } from "@/content/curriculum";
import { INFOGRAPHIC_META, INFOGRAPHICS } from "../infographics";
import { BlockRenderer } from "../BlockRenderer";
import type { NavFn } from "../nav";
import type { WDLEProgress } from "@/hooks/use-progress";
import { useState } from "react";

/* ---------------- Concept Visuals gallery ---------------- */
export function VisualsLibrary() {
  const [filter, setFilter] = useState("All");
  const groups = ["All", ...Array.from(new Set(INFOGRAPHIC_META.map((v) => v.module)))];
  const list = INFOGRAPHIC_META.filter((v) => filter === "All" || v.module === filter);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <header>
        <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-violet-600">
          <Sparkles className="h-3.5 w-3.5" /> Concept visuals library
        </p>
        <h1 className="mt-1 text-3xl font-bold text-navy-800">{INFOGRAPHIC_META.length} infographics for first-year learners</h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">
          Every core concept from the curriculum, drawn as a labelled diagram. Use these to preview
          a topic before the lesson, to revise before an assessment, or to explain an idea to a
          classmate. Each one is embedded inside its module&apos;s lessons too — this page collects them all.
        </p>
      </header>

      <div className="mt-6 flex flex-wrap gap-2">
        {groups.map((g) => (
          <button
            key={g}
            onClick={() => setFilter(g)}
            aria-pressed={filter === g}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-500 ${
              filter === g ? "bg-violet-600 text-white" : "bg-white text-slate-600 ring-1 ring-slate-200 hover:ring-violet-300"
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {list.map((v) => {
          const Diagram = INFOGRAPHICS[v.id];
          if (!Diagram) return null;
          return (
            <figure key={v.id} className="overflow-hidden rounded-2xl border border-electric-100 bg-white shadow-sm">
              <figcaption className="flex items-center justify-between gap-3 border-b border-electric-100 px-4 py-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-electric-600">{v.module}</p>
                  <h2 className="text-sm font-bold text-navy-800">{v.title}</h2>
                </div>
                <span className="hidden rounded-full bg-electric-50 px-2 py-0.5 text-[10px] font-semibold text-electric-700 sm:block">Concept visual</span>
              </figcaption>
              <div className="bg-gradient-to-b from-electric-50/40 to-white p-4">
                <Diagram />
              </div>
              <p className="border-t border-electric-100 px-4 py-2.5 text-xs text-slate-500">{v.desc}</p>
            </figure>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------- Handbook index + lesson reader ---------------- */
export function Handbook({
  moduleId,
  lessonId,
  navigate,
  progress,
  toggleLesson,
}: {
  moduleId?: string;
  lessonId?: string;
  navigate: NavFn;
  progress: WDLEProgress;
  toggleLesson: (id: string) => void;
}) {
  const [query, setQuery] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  const filteredModules = useMemo(() => {
    if (!query.trim()) return MODULES;
    const q = query.toLowerCase();
    return MODULES.map((m) => ({
      ...m,
      lessons: m.lessons.filter(
        (l) => l.title.toLowerCase().includes(q) || m.title.toLowerCase().includes(q)
      ),
    })).filter((m) => m.lessons.length > 0 || m.title.toLowerCase().includes(q));
  }, [query]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
    window.scrollTo({ top: 0 });
  }, [moduleId, lessonId]);

  const mod = MODULES.find((m) => m.id === moduleId);
  const lesson = mod?.lessons.find((l) => l.id === lessonId);

  /* --- Lesson reader --- */
  if (mod && lesson) {
    const flat = allLessons();
    const flatIdx = flat.findIndex((x) => x.lesson.id === lesson.id);
    const prev = flatIdx > 0 ? flat[flatIdx - 1] : null;
    const next = flatIdx < flat.length - 1 ? flat[flatIdx + 1] : null;
    const done = !!progress.lessons[lesson.id];

    return (
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
          <button onClick={() => navigate("handbook")} className="hover:text-electric-600">Handbook</button>
          <span className="mx-1.5">/</span>
          <button onClick={() => navigate("module", mod.id)} className="hover:text-electric-600">Module {mod.number}: {mod.title}</button>
          <span className="mx-1.5">/</span>
          <span className="font-medium text-slate-700">{lesson.title}</span>
        </nav>

        <div className="mt-4 grid gap-8 lg:grid-cols-[240px_1fr]">
          {/* Lesson sidebar */}
          <aside className="hidden lg:block" aria-label="Lesson navigation">
            <div ref={scrollRef} className="wdle-scroll sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-2">
              {MODULES.map((m) => (
                <div key={m.id} className="mb-4">
                  <p className="px-2 text-[10.5px] font-bold uppercase tracking-wider text-slate-400">
                    {m.number}. {m.title}
                  </p>
                  <ul className="mt-1 space-y-0.5">
                    {m.lessons.map((l) => {
                      const active = l.id === lesson.id;
                      return (
                        <li key={l.id}>
                          <button
                            onClick={() => navigate("lesson", m.id, l.id)}
                            aria-current={active ? "page" : undefined}
                            className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[12.5px] leading-snug transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-500 ${
                              active ? "bg-electric-50 font-semibold text-electric-800" : "text-slate-600 hover:bg-slate-50"
                            }`}
                          >
                            {progress.lessons[l.id] ? (
                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-green-500" />
                            ) : (
                              <Circle className="h-3.5 w-3.5 shrink-0 text-slate-300" />
                            )}
                            {l.title}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </aside>

          {/* Lesson content */}
          <article className="min-w-0">
            <header className="rounded-2xl border border-electric-100 bg-gradient-to-br from-electric-50 to-white p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-electric-600">
                Module {mod.number} · {mod.title}
              </p>
              <h1 className="mt-1.5 text-2xl font-bold text-navy-800 sm:text-3xl">{lesson.title}</h1>
              <p className="mt-2 text-sm text-slate-500">~{lesson.minutes} min · keep a code editor open beside you.</p>
            </header>

            <div className="mt-6">
              <BlockRenderer blocks={lesson.blocks} />
            </div>

            <button
              onClick={() => toggleLesson(lesson.id)}
              aria-pressed={done}
              className={`mt-8 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-500 ${
                done ? "bg-green-100 text-green-800 ring-1 ring-green-300" : "bg-navy-800 text-white hover:bg-navy-700"
              }`}
            >
              <CheckCircle2 className="h-4.5 w-4.5" />
              {done ? "Lesson completed — tap to unmark" : "Mark lesson as complete"}
            </button>

            <nav className="mt-8 grid gap-3 border-t border-slate-200 pt-6 sm:grid-cols-2" aria-label="Lesson pagination">
              {prev ? (
                <button onClick={() => navigate("lesson", prev.module.id, prev.lesson.id)} className="rounded-xl border border-slate-200 p-4 text-left transition-colors hover:border-electric-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-500">
                  <span className="flex items-center gap-1 text-xs text-slate-400"><ArrowLeft className="h-3 w-3" /> Previous</span>
                  <span className="mt-1 block text-sm font-semibold text-navy-800">{prev.lesson.title}</span>
                </button>
              ) : <span />}
              {next ? (
                <button onClick={() => navigate("lesson", next.module.id, next.lesson.id)} className="rounded-xl border border-slate-200 p-4 text-right transition-colors hover:border-electric-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-500 sm:text-right">
                  <span className="flex items-center justify-end gap-1 text-xs text-slate-400">Next <ArrowRight className="h-3 w-3" /></span>
                  <span className="mt-1 block text-sm font-semibold text-navy-800">{next.lesson.title}</span>
                </button>
              ) : <span />}
            </nav>
          </article>
        </div>
      </div>
    );
  }

  /* --- Handbook index --- */
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <header>
        <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-electric-600">
          <BookMarked className="h-3.5 w-3.5" /> Learning handbook
        </p>
        <h1 className="mt-1 text-3xl font-bold text-navy-800">Every lesson, explained for beginners</h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">
          Each lesson follows the same beginner-first pattern: what the concept means → why it is
          needed → how it works (with a concept visual) → working code → common mistakes →
          practice → revision summary → references.
        </p>
      </header>

      <div className="relative mt-6 max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search lessons and modules…"
          aria-label="Search lessons"
          className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm shadow-sm focus:border-electric-400 focus:outline-none focus:ring-2 focus:ring-electric-100"
        />
      </div>

      <button
        onClick={() => navigate("visuals")}
        className="mt-4 inline-flex items-center gap-2 rounded-xl bg-violet-50 px-4 py-2.5 text-sm font-semibold text-violet-700 ring-1 ring-violet-200 transition-colors hover:bg-violet-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-500"
      >
        <Sparkles className="h-4 w-4" /> Prefer pictures first? Browse the {INFOGRAPHIC_META.length} concept visuals
        <ChevronRight className="h-4 w-4" />
      </button>

      <div className="mt-8 space-y-8">
        {filteredModules.map((m) => (
          <section key={m.id} aria-labelledby={`hb-${m.id}`}>
            <div className="flex items-center justify-between gap-3">
              <h2 id={`hb-${m.id}`} className="font-bold text-navy-800">
                <span className="mr-2 rounded-md bg-navy-800 px-2 py-0.5 text-xs font-bold text-white">{String(m.number).padStart(2, "0")}</span>
                {m.title}
              </h2>
              <button onClick={() => navigate("module", m.id)} className="text-xs font-semibold text-electric-600 hover:underline">
                Module overview →
              </button>
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {m.lessons.map((l) => {
                const done = !!progress.lessons[l.id];
                const visuals = l.blocks.filter((b) => b.type === "infographic").length;
                return (
                  <button
                    key={l.id}
                    onClick={() => navigate("lesson", m.id, l.id)}
                    className={`flex h-full flex-col rounded-xl border p-4 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-500 ${
                      done ? "border-green-200 bg-green-50/40" : "border-slate-200 bg-white hover:border-electric-300"
                    }`}
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-navy-800">{l.title}</span>
                      {done ? <CheckCircle2 className="h-4 w-4 shrink-0 text-green-500" /> : null}
                    </span>
                    <span className="mt-1.5 text-xs text-slate-500">
                      ~{l.minutes} min{visuals > 0 ? ` · ${visuals} concept visual${visuals > 1 ? "s" : ""}` : ""}
                    </span>
                  </button>
                );
              })}
              {m.lessons.length === 0 && (
                <p className="rounded-xl border border-dashed border-slate-200 p-4 text-xs text-slate-400">No lessons match “{query}”.</p>
              )}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
