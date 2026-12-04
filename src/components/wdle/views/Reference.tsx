"use client";

import { useState } from "react";
import { ExternalLink, GitBranch, Globe, Rocket, Search, Server, Wrench } from "lucide-react";
import { CHEAT_SHEETS, DEBUG_GUIDE, KEYBOARD_SHORTCUTS, USEFUL_LINKS, VSCODE_EXTENSIONS } from "@/content/resources";
import { CodeBlock } from "../CodeBlock";

/* --------------------------- DEPLOYMENT HUB --------------------------- */
const DEPLOY_STEPS = [
  { n: 1, title: "Prepare your project", body: "Your entry file must be named index.html for static hosts. Use RELATIVE paths (css/style.css, images/x.jpg) — not /css/style.css — or assets 404 on GitHub Pages." },
  { n: 2, title: "Push to GitHub", body: "git add . → git commit -m \"Prepare for deploy\" → git push. Your repository is now the single source of truth." },
  { n: 3, title: "GitHub Pages (simplest)", body: "Repo → Settings → Pages → Source: Deploy from a branch → main / (root) → Save. URL appears in ~1 minute: https://user.github.io/repo/." },
  { n: 4, title: "Vercel or Netlify (recommended)", body: "Sign in with GitHub → Import repo → confirm detected settings (plain HTML: no build; Vite React: npm run build, output dist) → Deploy. Every push auto-deploys." },
  { n: 5, title: "Verify like a professional", body: "Open the live URL on your actual phone. Open DevTools Network tab — everything should be 200. Test every link and the form." },
];

const GIT_SETUP = [
  { code: "git --version", meaning: "Verify installation (git-scm.com on Windows; Xcode tools or brew on macOS)" },
  { code: "git config --global user.name \"Your Name\"", meaning: "Identity attached to every commit" },
  { code: "git config --global user.email \"you@example.com\"", meaning: "Use your GitHub email for attribution" },
  { code: "git init", meaning: "Start tracking the current folder" },
  { code: "git add . && git commit -m \"Initial commit\"", meaning: "First snapshot" },
  { code: "git remote add origin <repo-url>", meaning: "Connect to the GitHub repository you created" },
  { code: "git push -u origin main", meaning: "First upload; -u remembers the pairing" },
  { code: "git pull", meaning: "Bring remote changes down before pushing again" },
  { code: "git clone <url>", meaning: "Download an existing repository" },
];

const DNS_ROWS = [
  ["A", "Points a domain to an IPv4 address", "Apex domain (yourdomain.com) → server IP"],
  ["CNAME", "Points a subdomain to another name", "www → yourname.github.io or platform URL"],
  ["TXT", "Proves ownership / policies", "Platform verification strings"],
  ["NS", "Declares which nameservers are authoritative", "Managed at your registrar"],
];

export function DeploymentHub({ navigate }: { navigate: (view: string, param?: string) => void }) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <header>
        <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-electric-600"><Rocket className="h-3.5 w-3.5" /> Deployment handbook</p>
        <h1 className="mt-1 text-3xl font-bold text-navy-800">From your laptop to a live URL</h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">
          A local website is a private copy on your machine. A deployed website is a public copy on
          a server that answers requests 24×7. Deployment is a learnable, repeatable five-step
          pipeline — and after connecting a platform once, every <code className="rounded bg-slate-100 px-1 py-0.5 text-[0.85em]">git push</code> updates
          the live site automatically.
        </p>
      </header>

      <section className="mt-8" aria-labelledby="dep-steps">
        <h2 id="dep-steps" className="text-xl font-bold text-navy-800">The 5-step pipeline</h2>
        <ol className="mt-4 space-y-3">
          {DEPLOY_STEPS.map((s) => (
            <li key={s.n} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-electric-600 to-aqua-500 text-sm font-bold text-white">{s.n}</span>
              <div>
                <h3 className="font-semibold text-navy-800">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-navy-800">Git setup & first push — command by command</h2>
        <p className="mt-1 text-sm text-slate-500">Run these in your project folder. <strong>Never</strong> use destructive commands (reset --hard, push --force) as a beginner — see the Git module first.</p>
        <div className="mt-4"><CodeBlock language="bash" code={GIT_SETUP.map((g) => g.code).join("\n")} /></div>
        <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead><tr className="bg-slate-100"><th className="px-4 py-2.5 font-semibold text-navy-800">Command</th><th className="px-4 py-2.5 font-semibold text-navy-800">What it does</th></tr></thead>
            <tbody>
              {GIT_SETUP.map((g, i) => (
                <tr key={g.code} className={i % 2 ? "bg-slate-50" : ""}>
                  <td className="border-t border-slate-100 px-4 py-2 font-mono text-[12.5px] text-electric-700">{g.code}</td>
                  <td className="border-t border-slate-100 px-4 py-2 text-slate-600">{g.meaning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-navy-800">Domains & DNS — the beginner map</h2>
        <p className="mt-1 text-sm text-slate-500">
          Domain <strong>registration</strong> (buying the name at a registrar) and <strong>hosting</strong> (the
          server that serves your files) are different services. DNS records connect them. Platform
          dashboards change over time — always confirm details in each platform&apos;s current official docs.
        </p>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead><tr className="bg-navy-800 text-white"><th className="px-4 py-2.5 font-semibold">Record</th><th className="px-4 py-2.5 font-semibold">Purpose</th><th className="px-4 py-2.5 font-semibold">Typical use</th></tr></thead>
            <tbody>
              {DNS_ROWS.map((r, i) => (
                <tr key={r[0]} className={i % 2 ? "bg-slate-50" : ""}>
                  {r.map((c, j) => <td key={j} className="border-t border-slate-100 px-4 py-2.5 text-slate-700">{j === 0 ? <strong className="text-electric-700">{c}</strong> : c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="mt-4 space-y-1.5 text-sm text-slate-600">
          <li>🌐 <strong>HTTPS:</strong> free and automatic on GitHub Pages, Vercel and Netlify — never ship a login form without it.</li>
          <li>⏳ <strong>Propagation:</strong> DNS changes take minutes to 48 hours; verify with an online DNS checker before assuming failure.</li>
          <li>🔄 <strong>Updating a live site:</strong> edit → commit → push → platform rebuilds → verify on your phone.</li>
        </ul>
      </section>

      <section className="mt-10 rounded-2xl border border-amber-200 bg-amber-50/60 p-5">
        <h2 className="inline-flex items-center gap-2 font-bold text-amber-800"><Wrench className="h-4 w-4" /> Deployment troubleshooting quick list</h2>
        <div className="mt-3 grid gap-2 text-sm text-slate-700 sm:grid-cols-2">
          {[
            "404 on the site → check Settings → Pages branch/folder.",
            "Images 404 live but fine locally → relative paths + case sensitivity.",
            "Blank React page → wrong publish directory (dist vs build).",
            "CSS missing → check the Network tab for the failing request.",
            "Build fails on platform → read the deploy log's first red line.",
            "Custom domain dead → fix DNS record, then wait for propagation.",
          ].map((x) => <p key={x}>• {x}</p>)}
        </div>
        <button onClick={() => navigate("resources", "debug")} className="mt-3 text-sm font-semibold text-electric-600 hover:underline">
          Full debugging guide →
        </button>
      </section>

      <section className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          { href: "https://docs.github.com/en/pages", label: "GitHub Pages docs" },
          { href: "https://vercel.com/docs", label: "Vercel docs" },
          { href: "https://docs.netlify.com", label: "Netlify docs" },
        ].map((l) => (
          <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer"
            className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-navy-800 shadow-sm transition-colors hover:border-electric-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-500">
            <Globe className="h-4 w-4 text-electric-500" /> {l.label} <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
          </a>
        ))}
      </section>
    </div>
  );
}

/* --------------------------- RESOURCES HUB --------------------------- */
export function ResourcesView({ initialTab }: { initialTab?: string }) {
  const [tab, setTab] = useState(
    ["cheats", "debug", "shortcuts", "extensions", "links"].includes(initialTab ?? "") ? initialTab! : "cheats"
  );

  const TABS = [
    { id: "cheats", label: "Cheat Sheets" },
    { id: "debug", label: "Debugging Guide" },
    { id: "shortcuts", label: "Keyboard Shortcuts" },
    { id: "extensions", label: "VS Code Extensions" },
    { id: "links", label: "Useful Websites" },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <header>
        <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-electric-600"><Search className="h-3.5 w-3.5" /> Student resource hub</p>
        <h1 className="mt-1 text-3xl font-bold text-navy-800">Quick references for daily work</h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">
          Everything you look up ten times a week, in one place: syntax cheat sheets, a
          symptom-first debugging playbook, keyboard shortcuts, curated VS Code extensions and a
          verified list of official learning sites.
        </p>
      </header>

      <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Resource sections">
        {TABS.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-500 ${
              tab === t.id ? "bg-navy-800 text-white" : "bg-white text-slate-600 ring-1 ring-slate-200 hover:ring-electric-300"}`}>
            {t.label}
          </button>
        ))}
      </div>

      {tab === "cheats" && (
        <div className="mt-8 space-y-8">
          {CHEAT_SHEETS.map((sheet) => (
            <section key={sheet.id} aria-labelledby={`cs-${sheet.id}`}>
              <h2 id={`cs-${sheet.id}`} className="text-xl font-bold text-navy-800">{sheet.title}</h2>
              <div className="mt-4 grid gap-4 lg:grid-cols-2">
                {sheet.sections.map((sec) => (
                  <div key={sec.title} className="overflow-hidden rounded-xl border border-slate-200">
                    <h3 className="bg-slate-100 px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-600">{sec.title}</h3>
                    <ul className="divide-y divide-slate-100">
                      {sec.rows.map((r) => (
                        <li key={r.code} className="flex flex-col gap-0.5 px-4 py-2 sm:flex-row sm:items-baseline sm:justify-between">
                          <code className="wdle-code rounded bg-navy-900 px-2 py-1 text-[11.5px] text-electric-200 sm:mr-3">{r.code}</code>
                          <span className="text-xs text-slate-600">{r.meaning}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      {tab === "debug" && (
        <div className="mt-8">
          <p className="mb-4 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
            Format: <strong className="text-navy-800">Symptom → Likely cause → How to check → How to fix</strong>.
            Debugging is a science: change ONE thing, re-test, observe.
          </p>
          <div className="space-y-3">
            {DEBUG_GUIDE.map((d) => (
              <article key={d.symptom} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <h3 className="flex items-center gap-2 text-sm font-bold text-red-700">⚠ {d.symptom}</h3>
                <div className="mt-2.5 grid gap-2 text-sm sm:grid-cols-3">
                  <p className="rounded-lg bg-slate-50 p-2.5"><strong className="text-navy-800">Likely cause: </strong>{d.cause}</p>
                  <p className="rounded-lg bg-slate-50 p-2.5"><strong className="text-navy-800">How to check: </strong>{d.check}</p>
                  <p className="rounded-lg bg-green-50 p-2.5"><strong className="text-green-800">How to fix: </strong>{d.fix}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {tab === "shortcuts" && (
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {KEYBOARD_SHORTCUTS.map((group) => (
            <section key={group.app} className="overflow-hidden rounded-2xl border border-slate-200">
              <h2 className="bg-navy-800 px-4 py-3 font-semibold text-white">{group.app}</h2>
              <ul className="divide-y divide-slate-100 bg-white">
                {group.items.map((it) => (
                  <li key={it.action} className="flex items-center justify-between px-4 py-2.5 text-sm">
                    <span className="text-slate-700">{it.action}</span>
                    <span className="flex gap-1.5">
                      <kbd className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-700">{it.win}</kbd>
                      <kbd className="hidden rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-700 sm:inline">{it.mac}</kbd>
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <p className="text-xs text-slate-400 md:col-span-2">Windows/Linux and macOS shortcuts are shown left/right. ⌘ = Command, ⌥ = Option, ⌃ = Control, ⇧ = Shift.</p>
        </div>
      )}

      {tab === "extensions" && (
        <div className="mt-8 grid gap-3">
          {VSCODE_EXTENSIONS.map((ext) => (
            <article key={ext.name} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-semibold text-navy-800">{ext.name}</h3>
                {!ext.optional && <span className="rounded-full bg-electric-50 px-2 py-0.5 text-[10px] font-bold text-electric-700">RECOMMENDED</span>}
                {ext.optional && <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-500">OPTIONAL</span>}
              </div>
              <p className="mt-1.5 text-sm text-slate-600"><strong>What it does: </strong>{ext.what}</p>
              <p className="mt-1 text-sm text-slate-600"><strong>When it helps: </strong>{ext.when}</p>
            </article>
          ))}
        </div>
      )}

      {tab === "links" && (
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {USEFUL_LINKS.map((l) => (
            <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer"
              className="group rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-electric-300 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-500">
              <h3 className="flex items-center justify-between font-semibold text-navy-800">
                {l.label} <ExternalLink className="h-3.5 w-3.5 text-slate-400 group-hover:text-electric-500" />
              </h3>
              <p className="mt-1 text-sm text-slate-600">{l.desc}</p>
              <p className="mt-1 text-[11px] text-slate-400">{l.url}</p>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
