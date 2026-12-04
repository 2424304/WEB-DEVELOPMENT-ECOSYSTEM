"use client";

import { useState } from "react";
import { CheckCircle2, ChevronLeft, ChevronRight, RotateCcw, XCircle } from "lucide-react";
import type { Assessment } from "@/content/types";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

export function QuizRunner({
  assessment,
  onFinish,
}: {
  assessment: Assessment;
  onFinish: (score: number, total: number) => void;
}) {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<(number | null)[]>(Array(assessment.questions.length).fill(null));
  const [submitted, setSubmitted] = useState(false);

  const q = assessment.questions[idx];
  const total = assessment.questions.length;
  const score = picked.reduce((acc, p, i) => (p === assessment.questions[i].answer ? acc + 1 : acc), 0);
  const answeredCount = picked.filter((p) => p !== null).length;

  const pick = (opt: number) => {
    if (submitted) return;
    const next = [...picked];
    next[idx] = opt;
    setPicked(next);
  };

  const finish = () => {
    setSubmitted(true);
    onFinish(score, total);
  };

  const restart = () => {
    setIdx(0);
    setPicked(Array(total).fill(null));
    setSubmitted(false);
  };

  if (submitted) {
    const pct = Math.round((score / total) * 100);
    return (
      <div>
        <div className="rounded-2xl border border-electric-200 bg-gradient-to-br from-electric-50 to-cyan-50 p-6 text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-electric-700">Your result</p>
          <p className="mt-2 text-5xl font-bold text-navy-800">
            {score}<span className="text-2xl text-slate-400">/{total}</span>
          </p>
          <p className="mt-1 text-sm text-slate-600">
            {pct >= 80 ? "Excellent — you are ready to move on." : pct >= 50 ? "Good — review the explanations below and retry." : "Keep learning — revisit the lessons, then try again."}
          </p>
          <p className="mt-2 text-xs text-slate-400">
            Practice score only — this is not an official examination result.
          </p>
          <Button onClick={restart} variant="outline" className="mt-4">
            <RotateCcw className="mr-2 h-4 w-4" /> Restart quiz
          </Button>
        </div>
        <h4 className="mb-3 mt-6 font-bold text-navy-800">Review every answer</h4>
        <div className="space-y-4">
          {assessment.questions.map((qq, i) => {
            const ok = picked[i] === qq.answer;
            return (
              <div key={i} className={`rounded-xl border p-4 ${ok ? "border-green-200 bg-green-50/50" : "border-red-200 bg-red-50/50"}`}>
                <p className="flex items-start gap-2 text-sm font-semibold text-navy-800">
                  {ok ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" /> : <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />}
                  Q{i + 1}. {qq.q}
                </p>
                <p className="mt-2 pl-6 text-sm text-slate-600">
                  Your answer: <strong className={ok ? "text-green-700" : "text-red-600"}>{picked[i] !== null ? qq.options[picked[i]!] : "— skipped"}</strong>
                  {!ok && <> · Correct: <strong className="text-green-700">{qq.options[qq.answer]}</strong></>}
                </p>
                <p className="mt-1 pl-6 text-xs text-slate-500">{qq.explanation}</p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between text-sm">
        <span className="font-medium text-slate-600">Question {idx + 1} of {total}</span>
        <span className="text-slate-500">{answeredCount}/{total} answered</span>
      </div>
      <Progress value={(answeredCount / total) * 100} className="mb-5 h-2" />
      <p className="text-lg font-semibold text-navy-800">{q.q}</p>
      <div className="mt-4 space-y-2.5" role="radiogroup" aria-label={`Options for question ${idx + 1}`}>
        {q.options.map((opt, i) => {
          const active = picked[idx] === i;
          return (
            <button
              key={i}
              role="radio"
              aria-checked={active}
              onClick={() => pick(i)}
              className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-500 ${
                active
                  ? "border-electric-500 bg-electric-50 font-medium text-navy-800"
                  : "border-slate-200 bg-white text-slate-700 hover:border-electric-300 hover:bg-electric-50/40"
              }`}
            >
              <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${active ? "bg-electric-600 text-white" : "bg-slate-100 text-slate-500"}`}>
                {String.fromCharCode(65 + i)}
              </span>
              {opt}
            </button>
          );
        })}
      </div>
      <div className="mt-6 flex items-center justify-between">
        <Button variant="outline" onClick={() => setIdx((v) => Math.max(0, v - 1))} disabled={idx === 0}>
          <ChevronLeft className="mr-1 h-4 w-4" /> Previous
        </Button>
        {idx < total - 1 ? (
          <Button onClick={() => setIdx((v) => v + 1)}>
            Next <ChevronRight className="ml-1 h-4 w-4" />
          </Button>
        ) : (
          <Button onClick={finish} disabled={answeredCount === 0}>
            Submit answers
          </Button>
        )}
      </div>
    </div>
  );
}
