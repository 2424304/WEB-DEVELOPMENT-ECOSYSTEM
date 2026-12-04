"use client";

import { useEffect, useRef, useState } from "react";
import { LayoutDashboard, LogIn, LogOut, Menu, Search, UserPlus, X } from "lucide-react";
import { Logo, Wordmark } from "./Logo";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";

export interface NavProps {
  current: string;
  navigate: (view: string, param?: string, param2?: string) => void;
  onSearch: () => void;
}

const MAIN_LINKS = [
  { id: "curriculum", label: "Learning Paths" },
  { id: "handbook", label: "Handbook" },
  { id: "practice", label: "Practice" },
  { id: "projects", label: "Projects" },
  { id: "templates", label: "Templates" },
  { id: "deployment", label: "Deployment" },
  { id: "resources", label: "Resources" },
  { id: "faculty", label: "Faculty" },
];

function initialsOf(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function Navbar({ current, navigate, onSearch }: NavProps) {
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { user, logout } = useAuth();
  const { toast } = useToast();

  // The Faculty Console link exists only for teacher accounts — students never see it.
  const links =
    user?.role === "teacher" ? [...MAIN_LINKS, { id: "teacher", label: "Faculty Console" }] : MAIN_LINKS;

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
        setMenuOpen(false);
      }
    };
    if (open || menuOpen) document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open, menuOpen]);

  const go = (id: string) => {
    navigate(id);
    setOpen(false);
    setMenuOpen(false);
  };

  const handleLogout = async () => {
    setMenuOpen(false);
    setOpen(false);
    await logout();
    toast({ title: "Logged out", description: "Your progress is saved to your account for next time." });
    navigate("home");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy-900/95 backdrop-blur supports-[backdrop-filter]:bg-navy-900/85">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-navy-900"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6">
        <button
          onClick={() => go("home")}
          className="flex items-center gap-3 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-400"
          aria-label="WDLE home"
        >
          <Logo size="sm" onDark />
          <Wordmark onDark />
        </button>

        <nav aria-label="Primary" className="ml-auto hidden items-center gap-0.5 xl:flex">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              aria-current={current === l.id ? "page" : undefined}
              className={`rounded-md px-2.5 py-2 text-[13px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-400 ${
                current === l.id
                  ? "bg-white/10 text-white"
                  : "text-electric-100/80 hover:bg-white/5 hover:text-white"
              }`}
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1.5 xl:ml-2">
          <button
            onClick={onSearch}
            aria-label="Search WDLE"
            className="rounded-lg p-2 text-electric-100/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-400"
          >
            <Search className="h-[18px] w-[18px]" />
          </button>

          {user ? (
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setMenuOpen((v) => !v)}
                aria-expanded={menuOpen}
                aria-haspopup="menu"
                aria-label={`Account menu for ${user.name}`}
                className="flex items-center gap-2 rounded-full py-1 pl-1 pr-2.5 transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-400"
              >
                <span
                  aria-hidden
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-electric-600 text-xs font-bold text-white"
                >
                  {initialsOf(user.name)}
                </span>
                <span className="hidden max-w-[9rem] truncate text-[13px] font-semibold text-white sm:block">
                  {user.name}
                </span>
              </button>

              {menuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 top-[calc(100%+8px)] w-64 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg"
                >
                  <div className="border-b border-slate-100 px-4 py-3">
                    <p className="truncate text-sm font-semibold text-navy-800">{user.name}</p>
                    <p className="mt-0.5 truncate text-xs text-slate-500">{user.email}</p>
                  </div>
                  <button
                    role="menuitem"
                    onClick={() => go("dashboard")}
                    className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <LayoutDashboard className="h-4 w-4 text-slate-400" aria-hidden />
                    My dashboard
                  </button>
                  <button
                    role="menuitem"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2.5 border-t border-slate-100 px-4 py-2.5 text-left text-sm font-medium text-red-600 hover:bg-red-50"
                  >
                    <LogOut className="h-4 w-4" aria-hidden />
                    Log out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <button
                onClick={() => go("login")}
                className="hidden items-center gap-1.5 rounded-lg px-3 py-2 text-[13px] font-semibold text-electric-100/90 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-400 sm:flex"
              >
                <LogIn className="h-4 w-4" aria-hidden />
                Log in
              </button>
              <button
                onClick={() => go("register")}
                className="ml-1 hidden rounded-lg bg-electric-600 px-4 py-2 text-[13px] font-semibold text-white shadow-sm transition-colors hover:bg-electric-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-300 sm:block"
              >
                Sign up
              </button>
            </>
          )}

          <button
            className="rounded-lg p-2 text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-400 xl:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div ref={menuRef} className="border-t border-white/10 bg-navy-900 px-4 pb-4 pt-2 xl:hidden">
          <nav aria-label="Mobile" className="grid grid-cols-2 gap-1">
            {links.map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className={`rounded-lg px-3 py-2.5 text-left text-sm font-medium ${
                  current === l.id ? "bg-white/10 text-white" : "text-electric-100/85 hover:bg-white/5"
                }`}
              >
                {l.label}
              </button>
            ))}
          </nav>

          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {user ? (
              <>
                <button
                  onClick={() => go("dashboard")}
                  className="rounded-lg border border-white/20 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
                >
                  My dashboard
                </button>
                <button
                  onClick={handleLogout}
                  className="flex items-center justify-center gap-2 rounded-lg border border-red-400/40 px-4 py-2.5 text-sm font-semibold text-red-300 hover:bg-red-500/10"
                >
                  <LogOut className="h-4 w-4" aria-hidden />
                  Log out
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => go("register")}
                  className="flex items-center justify-center gap-2 rounded-lg bg-electric-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-electric-500"
                >
                  <UserPlus className="h-4 w-4" aria-hidden />
                  Create account
                </button>
                <button
                  onClick={() => go("login")}
                  className="flex items-center justify-center gap-2 rounded-lg border border-white/20 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
                >
                  <LogIn className="h-4 w-4" aria-hidden />
                  Log in
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
