"use client";

import { useState } from "react";
import { GraduationCap, Loader2, Presentation, User } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";

const OPTIONS = [
  {
    role: "student",
    icon: GraduationCap,
    title: "Student",
    text: "I'm here to learn web development — lessons, practice and projects.",
  },
  {
    role: "teacher",
    icon: Presentation,
    title: "Teacher",
    text: "I teach, mentor or evaluate learners.",
  },
  {
    role: "other",
    icon: User,
    title: "Other",
    text: "Parent, guardian or just exploring WDLE.",
  },
] as const;

/** Post-login step: "Who are you?" — tailors what WDLE shows after signing in. */
export function RolePicker({ navigate }: { navigate: (v: string) => void }) {
  const { user, refresh } = useAuth();
  const { toast } = useToast();
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Already answered before? Offer a way onward.
  if (user?.role) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 sm:px-6">
        <div className="rounded-2xl border border-electric-100 bg-gradient-to-br from-electric-50 to-white p-8 text-center shadow-sm">
          <h1 className="text-2xl font-bold text-navy-800">All set, {user.name.split(" ")[0]}!</h1>
          <p className="mt-2 text-sm text-slate-600">
            You&apos;re using WDLE as a <strong>{user.role}</strong>.
          </p>
          <button
            onClick={() => navigate(user.role === "teacher" ? "teacher" : "dashboard")}
            className="mt-6 w-full rounded-lg bg-electric-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-electric-500"
          >
            Continue →
          </button>
        </div>
      </div>
    );
  }

  const pick = async (role: string) => {
    setBusy(role);
    setError(null);
    try {
      const res = await fetch("/api/auth/role", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error || "Could not save your choice. Please try again.");
      await refresh();
      toast({
        title: `Welcome, ${user?.name.split(" ")[0] ?? "learner"}!`,
        description: role === "teacher" ? "Your faculty console is ready." : "Your WDLE experience is ready.",
      });
      navigate(role === "teacher" ? "teacher" : "dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save your choice. Please try again.");
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <header className="text-center">
        <p className="text-xs font-bold uppercase tracking-wider text-electric-600">One quick question</p>
        <h1 className="mt-1 text-3xl font-bold text-navy-800 sm:text-4xl">Who are you?</h1>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate-600">
          This helps us tailor WDLE for you. You can keep browsing everything without an account
          anytime — this only personalises what you see after signing in.
        </p>
      </header>

      {error && (
        <div role="alert" className="mx-auto mt-6 max-w-lg rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-center text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {OPTIONS.map((o) => (
          <button
            key={o.role}
            onClick={() => pick(o.role)}
            disabled={busy !== null}
            className="group flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm transition-all hover:-translate-y-0.5 hover:border-electric-300 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-400 disabled:opacity-60"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-electric-50 text-electric-600 transition-colors group-hover:bg-electric-600 group-hover:text-white">
              {busy === o.role ? (
                <Loader2 className="h-7 w-7 animate-spin" aria-hidden />
              ) : (
                <o.icon className="h-7 w-7" aria-hidden />
              )}
            </span>
            <span className="mt-4 text-lg font-bold text-navy-800">{o.title}</span>
            <span className="mt-1.5 text-xs leading-relaxed text-slate-500">{o.text}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
