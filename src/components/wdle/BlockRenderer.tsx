"use client";

import { useState } from "react";
import { AlertTriangle, ArrowDown, BookOpen, CheckCircle2, ExternalLink, Info, Lightbulb, RotateCcw, XCircle } from "lucide-react";
import type { Block } from "@/content/types";
import { INFOGRAPHICS } from "./infographics";
import { CodeBlock } from "./CodeBlock";

function InlineMD({ text }: { text: string }) {
  // Supports **bold** and `code` — the only markup used in WDLE content
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith("**") && p.endsWith("**"))
          return <strong key={i}>{p.slice(2, -2)}</strong>;
        if (p.startsWith("`") && p.endsWith("`"))
          return (
            <code key={i} className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[0.85em] text-electric-700">
              {p.slice(1, -1)}
            </code>
          );
        return <span key={i}>{p}</span>;
      })}
    </>
  );
}

function Infographic({ id, title, caption }: { id: string; title: string; caption?: string }) {
  const Diagram = INFOGRAPHICS[id];
  if (!Diagram) return null;
  return (
    <figure className="my-6 overflow-hidden rounded-xl border border-electric-100 bg-gradient-to-b from-electric-50/60 to-white shadow-sm">
      <figcaption className="flex items-center gap-2 border-b border-electric-100 bg-white/70 px-4 py-2.5">
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-electric-600 text-white">
          <BookOpen className="h-3.5 w-3.5" />
        </span>
        <span className="text-sm font-semibold text-navy-800">{title}</span>
        <span className="ml-auto rounded-full bg-electric-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-electric-700">
          Concept visual
        </span>
      </figcaption>
      <div className="p-3 sm:p-5">
        <Diagram />
      </div>
      {caption && <p className="border-t border-electric-100 px-4 py-2 text-xs text-slate-500">{caption}</p>}
    </figure>
  );
}

const CALLOUT_STYLE = {
  tip: { icon: Lightbulb, cls: "border-green-200 bg-green-50", iconCls: "bg-green-600", title: "text-green-800" },
  warning: { icon: AlertTriangle, cls: "border-amber-200 bg-amber-50", iconCls: "bg-amber-500", title: "text-amber-800" },
  info: { icon: Info, cls: "border-electric-200 bg-electric-50", iconCls: "bg-electric-600", title: "text-electric-800" },
  mistake: { icon: XCircle, cls: "border-red-200 bg-red-50", iconCls: "bg-red-500", title: "text-red-800" },
} as const;

function TryIt({ title, steps, expected }: { title: string; steps: string[]; expected?: string }) {
  return (
    <div className="my-6 rounded-xl border border-violet-200 bg-violet-50/60 p-4 sm:p-5">
      <div className="flex items-center gap-2">
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-violet-600 text-white">
          <RotateCcw className="h-4 w-4" />
        </span>
        <h4 className="text-sm font-bold uppercase tracking-wide text-violet-800">Try it yourself — {title}</h4>
      </div>
      <ol className="mt-3 space-y-2">
        {steps.map((s, i) => (
          <li key={i} className="flex gap-2.5 text-sm text-slate-700">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet-600 text-[11px] font-bold text-white">
              {i + 1}
            </span>
            <span>{s}</span>
          </li>
        ))}
      </ol>
      {expected && (
        <p className="mt-3 flex items-start gap-2 rounded-lg bg-white/80 p-3 text-sm text-slate-700">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-600" />
          <span><strong className="text-violet-800">Expected result: </strong>{expected}</span>
        </p>
      )}
    </div>
  );
}

export function BlockRenderer({ blocks }: { blocks: Block[] }) {
  return (
    <div className="wdle-prose text-[15px] text-slate-700">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "heading":
            return (
              <h3 key={i} className="mb-3 mt-8 flex items-center gap-2 text-lg font-bold text-navy-800">
                <ArrowDown className="h-4 w-4 text-electric-500" aria-hidden />
                {b.text}
              </h3>
            );
          case "text":
            return (
              <p key={i}>
                <InlineMD text={b.text} />
              </p>
            );
          case "list":
            return b.ordered ? (
              <ol key={i} className="my-4 list-decimal space-y-1.5 pl-6 marker:font-semibold marker:text-electric-600">
                {b.items.map((it, j) => <li key={j}><InlineMD text={it} /></li>)}
              </ol>
            ) : (
              <ul key={i} className="my-4 list-disc space-y-1.5 pl-6 marker:text-electric-500">
                {b.items.map((it, j) => <li key={j}><InlineMD text={it} /></li>)}
              </ul>
            );
          case "code":
            return <CodeBlock key={i} code={b.code} language={b.language} caption={b.caption} />;
          case "callout": {
            const s = CALLOUT_STYLE[b.variant];
            const Icon = s.icon;
            return (
              <aside key={i} className={`my-5 rounded-xl border p-4 ${s.cls}`}>
                <div className="flex items-center gap-2">
                  <span className={`inline-flex h-6 w-6 items-center justify-center rounded-md text-white ${s.iconCls}`}>
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <p className={`text-sm font-bold ${s.title}`}>{b.title}</p>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">{b.text}</p>
              </aside>
            );
          }
          case "infographic":
            return <Infographic key={i} id={b.id} title={b.title} caption={b.caption} />;
          case "table":
            return (
              <div key={i} className="my-5 overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full min-w-[420px] text-left text-sm">
                  <thead>
                    <tr className="bg-navy-800 text-white">
                      {b.headers.map((h, j) => <th key={j} className="px-4 py-2.5 font-semibold">{h}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r, j) => (
                      <tr key={j} className={j % 2 ? "bg-slate-50" : "bg-white"}>
                        {r.map((c, k) => <td key={k} className="border-t border-slate-100 px-4 py-2.5 text-slate-700">{c}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "tryit":
            return <TryIt key={i} title={b.title} steps={b.steps} expected={b.expected} />;
          case "terminology":
            return (
              <div key={i} className="my-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Key terminology</h4>
                <dl className="mt-3 grid gap-3 sm:grid-cols-2">
                  {b.terms.map((t, j) => (
                    <div key={j} className="rounded-lg bg-white p-3 shadow-sm">
                      <dt className="text-sm font-bold text-electric-700">{t.term}</dt>
                      <dd className="mt-0.5 text-[13px] text-slate-600">{t.def}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            );
          case "mistakes":
            return (
              <div key={i} className="my-5 rounded-xl border border-red-200 bg-red-50/50 p-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-red-600">Common mistakes</h4>
                <ul className="mt-3 space-y-3">
                  {b.items.map((m, j) => (
                    <li key={j} className="rounded-lg bg-white p-3 shadow-sm">
                      <p className="text-sm text-red-700"><XCircle className="mr-1.5 inline h-4 w-4" />{m.wrong}</p>
                      <p className="mt-1 text-sm text-green-700"><CheckCircle2 className="mr-1.5 inline h-4 w-4" />{m.right}</p>
                      <p className="mt-1 text-xs text-slate-500">{m.why}</p>
                    </li>
                  ))}
                </ul>
              </div>
            );
          case "interview":
            return (
              <details key={i} className="my-5 rounded-xl border border-navy-100 bg-white">
                <summary className="cursor-pointer px-4 py-3 text-sm font-bold text-navy-800 hover:bg-slate-50">
                  Interview questions ({b.questions.length}) — attempt before revealing
                </summary>
                <div className="space-y-3 border-t border-slate-100 px-4 py-4">
                  {b.questions.map((qa, j) => (
                    <div key={j}>
                      <p className="text-sm font-semibold text-navy-800">Q{j + 1}. {qa.q}</p>
                      <p className="mt-1 text-sm text-slate-600">{qa.a}</p>
                    </div>
                  ))}
                </div>
              </details>
            );
          case "summary":
            return (
              <aside key={i} className="my-6 rounded-xl border border-electric-200 bg-gradient-to-br from-electric-50 to-cyan-50 p-4 sm:p-5">
                <h4 className="text-sm font-bold uppercase tracking-wider text-electric-800">Revision summary</h4>
                <ul className="mt-3 space-y-2">
                  {b.points.map((p, j) => (
                    <li key={j} className="flex gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-electric-600" />{p}
                    </li>
                  ))}
                </ul>
              </aside>
            );
          case "references":
            return (
              <footer key={i} className="my-6 rounded-xl border border-slate-200 bg-white p-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  References · last reviewed {b.reviewed}
                </h4>
                <ul className="mt-2 space-y-1.5">
                  {b.links.map((l, j) => (
                    <li key={j}>
                      <a
                        href={l.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-electric-600 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-500"
                      >
                        {l.label}<ExternalLink className="h-3 w-3" />
                      </a>
                    </li>
                  ))}
                </ul>
              </footer>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
