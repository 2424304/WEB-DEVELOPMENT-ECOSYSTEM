"use client";

import { useState } from "react";
import {
  BadgeCheck,
  CloudUpload,
  Eye,
  EyeOff,
  BookOpen,
  Loader2,
  LogIn,
  Trophy,
  UserPlus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";

type Mode = "login" | "register";

const BENEFITS = [
  {
    icon: CloudUpload,
    title: "Progress that follows you",
    text: "Lessons completed, exercises and weekly projects are saved to your account — not just this browser.",
  },
  {
    icon: Trophy,
    title: "Your quiz history, kept",
    text: "Every assessment attempt is stored so you can watch your scores improve over the semester.",
  },
  {
    icon: BookOpen,
    title: "Bookmarks across devices",
    text: "Save project ideas in the lab and open them at home — your account keeps everything in sync.",
  },
];

export function AuthView({ mode, navigate }: { mode: Mode; navigate: (v: string) => void }) {
  const isRegister = mode === "register";
  const { user, login, register } = useAuth();
  const { toast } = useToast();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  // Already signed in? Offer a way onward instead of a duplicate account.
  if (user) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 sm:px-6">
        <div className="rounded-2xl border border-electric-100 bg-gradient-to-br from-electric-50 to-white p-8 text-center shadow-sm">
          <BadgeCheck className="mx-auto h-12 w-12 text-electric-600" aria-hidden />
          <h1 className="mt-4 text-2xl font-bold text-navy-800">You're signed in</h1>
          <p className="mt-2 text-sm text-slate-600">
            Welcome back, <strong>{user.name}</strong>. Your progress is synced to{" "}
            <strong>{user.email}</strong>.
          </p>
          <Button className="mt-6 w-full" onClick={() => navigate("dashboard")}>
            Go to your dashboard →
          </Button>
        </div>
      </div>
    );
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (isRegister && name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }
    if (isRegister && password !== confirm) {
      setError("Passwords do not match. Please retype them.");
      return;
    }

    setBusy(true);
    try {
      if (isRegister) {
        const u = await register(name.trim(), email.trim(), password);
        toast({ title: "Account created 🎉", description: "Welcome to WDLE — your progress now syncs to your account." });
        navigate(u?.role ? "dashboard" : "role");
      } else {
        const u = await login(email.trim(), password);
        toast({ title: "Welcome back!", description: "Your saved progress has been restored." });
        navigate(u?.role === "teacher" ? "teacher" : u?.role ? "dashboard" : "role");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="grid items-start gap-10 lg:grid-cols-[1fr_420px]">
        {/* Left: the pitch */}
        <section aria-label="Why create an account">
          <p className="text-xs font-bold uppercase tracking-wider text-electric-600">
            WDLE accounts
          </p>
          <h1 className="mt-1 text-3xl font-bold text-navy-800 sm:text-4xl">
            {isRegister ? "Create your free account" : "Welcome back"}
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600">
            {isRegister
              ? "One free account keeps your learning journey safe — sign up with your email and pick up exactly where you left off, from any device on campus or at home."
              : "Sign in to restore your completed lessons, quiz scores and saved projects. Everything you did while signed in stays up to date automatically."}
          </p>

          <ul className="mt-8 space-y-4">
            {BENEFITS.map((b) => (
              <li key={b.title} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-electric-50 text-electric-600">
                  <b.icon className="h-5 w-5" aria-hidden />
                </div>
                <div>
                  <p className="font-semibold text-navy-800">{b.title}</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-slate-600">{b.text}</p>
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-6 rounded-xl bg-slate-50 p-4 text-xs leading-relaxed text-slate-500">
            Browsing never requires an account — every lesson, handbook chapter, infographic and
            cheat sheet stays open to everyone. Accounts only add progress sync.
          </p>
        </section>

        {/* Right: the form */}
        <section aria-label={isRegister ? "Registration form" : "Login form"}>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md sm:p-8">
            <form onSubmit={submit} noValidate className="space-y-4">
              {error && (
                <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                  {error}
                </div>
              )}

              {isRegister && (
                <div className="space-y-1.5">
                  <Label htmlFor="auth-name">Full name</Label>
                  <Input
                    id="auth-name"
                    autoComplete="name"
                    placeholder="e.g. Ananya Sharma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={busy}
                    required
                  />
                </div>
              )}

              <div className="space-y-1.5">
                <Label htmlFor="auth-email">Email</Label>
                <Input
                  id="auth-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={busy}
                  required
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="auth-password">Password</Label>
                <div className="relative">
                  <Input
                    id="auth-password"
                    type={showPw ? "text" : "password"}
                    autoComplete={isRegister ? "new-password" : "current-password"}
                    placeholder={isRegister ? "At least 8 characters" : "Your password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={busy}
                    className="pr-10"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw((v) => !v)}
                    aria-label={showPw ? "Hide password" : "Show password"}
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:text-slate-700"
                  >
                    {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {isRegister && (
                <div className="space-y-1.5">
                  <Label htmlFor="auth-confirm">Confirm password</Label>
                  <Input
                    id="auth-confirm"
                    type={showPw ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Retype your password"
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    disabled={busy}
                    required
                  />
                </div>
              )}

              <Button type="submit" className="w-full" disabled={busy}>
                {busy ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden />
                    {isRegister ? "Creating your account…" : "Signing you in…"}
                  </>
                ) : (
                  <>
                    {isRegister ? (
                      <UserPlus className="mr-2 h-4 w-4" aria-hidden />
                    ) : (
                      <LogIn className="mr-2 h-4 w-4" aria-hidden />
                    )}
                    {isRegister ? "Create account" : "Log in"}
                  </>
                )}
              </Button>
            </form>

            <div className="mt-5 border-t border-slate-100 pt-4 text-center text-sm text-slate-600">
              {isRegister ? (
                <>
                  Already have an account?{" "}
                  <button onClick={() => navigate("login")} className="font-semibold text-electric-600 hover:underline">
                    Log in
                  </button>
                </>
              ) : (
                <>
                  New to WDLE?{" "}
                  <button onClick={() => navigate("register")} className="font-semibold text-electric-600 hover:underline">
                    Create a free account
                  </button>
                </>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
