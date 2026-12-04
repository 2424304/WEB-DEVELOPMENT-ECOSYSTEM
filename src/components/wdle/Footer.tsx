"use client";

import { Logo } from "./Logo";

export function Footer({ navigate }: { navigate: (view: string, param?: string) => void }) {
  const year = new Date().getFullYear();
  const linkCls =
    "text-left text-[13px] text-electric-100/70 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-400";

  const cols: { title: string; items: { label: string; view: string; param?: string }[] }[] = [
    {
      title: "Learn",
      items: [
        { label: "Learning Paths", view: "curriculum" },
        { label: "Learning Handbook", view: "handbook" },
        { label: "Concept Visuals", view: "visuals" },
        { label: "Practice Center", view: "practice" },
        { label: "Assessments", view: "assessments" },
      ],
    },
    {
      title: "Build",
      items: [
        { label: "Project Library", view: "projects" },
        { label: "Templates", view: "templates" },
        { label: "Deployment Hub", view: "deployment" },
        { label: "My Progress", view: "dashboard" },
      ],
    },
    {
      title: "Reference",
      items: [
        { label: "Cheat Sheets", view: "resources", param: "cheats" },
        { label: "Debugging Guide", view: "resources", param: "debug" },
        { label: "Useful Links", view: "resources", param: "links" },
        { label: "Faculty Resources", view: "faculty" },
      ],
    },
  ];

  return (
    <footer className="mt-auto border-t border-white/10 bg-navy-900 text-white" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <Logo size="md" onDark />
              <div className="leading-tight">
                <p className="text-lg font-bold tracking-tight">WDLE</p>
                <p className="text-[11px] font-medium uppercase tracking-wider text-electric-300">
                  Website Development Learning Ecosystem
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-electric-100/70">
              A structured, hands-on learning ecosystem that helps computer science students
              understand web development, build real projects, and publish professional
              websites with confidence.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-electric-100/50">
              An internship deliverable for the Department of Computer Science,
              Dev Sanskriti Vishwavidyalaya (DSVV).
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {cols.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h3 className="text-xs font-bold uppercase tracking-wider text-electric-300">{col.title}</h3>
                <ul className="mt-3 space-y-2">
                  {col.items.map((it) => (
                    <li key={it.label}>
                      <button className={linkCls} onClick={() => navigate(it.view, it.param)}>
                        {it.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-electric-100/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} WDLE · Department of Computer Science, DSVV. Educational platform — v1.0 (docs).</p>
          <p>Create a free account to sync your progress across devices — reading never requires login.</p>
        </div>
      </div>
    </footer>
  );
}
