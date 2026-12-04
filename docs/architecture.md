# WDLE Technical Architecture

How the platform is engineered, why each decision was made, and where to change what.

---

## 1. High-level shape

WDLE is a **single-route, hash-based single-page application** running inside Next.js 16 (App Router). The entire educational experience renders at `/`, with views switched by URL hash:

```
#home                    → Home
#curriculum              → Curriculum explorer
#module/web-fundamentals → Module overview
#lesson/<moduleId>/<lessonId> → Lesson reader
#handbook                → Handbook index (all modules & lessons)
#visuals                 → Concept Visuals Library (30 infographics)
#practice                → Practice Center
#assessments[/id]        → Assessment Center / quiz runner
#projects[/id]           → Project Lab / project guide
#templates[/id]          → Templates Library / template detail
#deployment              → Deployment Hub
#resources[/tab]         → Resource Hub (5 tabs)
#faculty                 → Faculty Teaching Guide
#dashboard               → Student progress dashboard
#search/<query>          → Search results
```

**Why hash routing?** Deep links and the browser back button work without a server, every route can be hosted statically or behind any proxy, and no SSR data-fetching layer is needed for content that is already client-side. `src/app/page.tsx` owns a small router: a `VIEWS` allow-list, a `hashchange` listener, and a `navigate()` callback passed to every view.

## 2. Rendering pipeline

```
src/app/layout.tsx        Root layout, metadata, favicon (icon.png = DSVV emblem)
src/app/page.tsx          Router + progress wiring + Navbar/Footer shell
        │
        ├─ useProgress()  localStorage engine (SSR-safe async load)
        │
        └─ render() switch
             ├─ views/*        15 views, receive navigate() + progress
             ├─ BlockRenderer  13 lesson block types → JSX
             │    └─ infographics/*  30 hand-built SVG diagram components
             ├─ QuizRunner     MCQ navigation, scoring, review
             └─ CodeBlock      custom syntax highlighter + copy button
```

Views never fetch: everything they display comes from the typed content layer (`src/content/*`), imported at build time and tree-shaken into the bundle.

## 3. Content layer

All educational data is TypeScript, typed by `src/content/types.ts`:

- `curriculum.ts` aggregates four module files into `MODULES` and defines the homepage `LEARNING_JOURNEY`.
- Lessons are `Block[]` unions — adding content never requires UI changes.
- Cross-references are id-based: modules point to `assessmentIds`, `projectIds`, `nextModule`; lesson blocks point to infographic ids. Broken ids surface at build time (lookups return `undefined` and views render their empty states), and the authoring guide requires verifying affected screens after edits.

**Why not Markdown/CMS?** The block model needs type safety, component embedding (SVG infographics), and cross-referenced ids across quizzes/projects/modules. Typed data gives compiler-enforced content integrity and zero runtime dependencies.

## 4. State & persistence

`src/hooks/use-progress.ts` is the single progress engine:

- Stores lesson completion, exercise completion, weekly-project completion, quiz scores, and saved projects under one `localStorage` key.
- Loads asynchronously after mount (SSR-safe; avoids hydration mismatch), exposes `toggleLesson`, `toggleExercise`, `toggleWeekly`, `saveQuizScore`, `toggleSavedProject`, `reset`.
- No accounts, no network. The footer states plainly that progress is per-browser and never synced.

Quiz scoring happens client-side in `QuizRunner` (correct/incorrect review with explanations). The UI never labels local scores as official results.

## 5. Design system

- Tokens live in `src/app/globals.css` under Tailwind 4's `@theme`: `navy-*`, `electric-*`, `aqua-*` palettes plus WDLE scrollbar styling and code-token colors. Change a token once, the whole platform follows.
- shadcn/ui primitives in `src/components/ui/` supply accessible dialogs, dropdowns, tabs, etc.
- The logo component (`Logo.tsx`) wraps the DSVV PNG in a white rounded plate so it stays legible on the dark navy surfaces; the favicon is a square crop of the same emblem.
- Motion is limited to hover lifts and small transitions; `globals.css` includes a reduced-motion guard.

## 6. Accessibility & responsive rules baked in

- Semantic landmarks (`nav`, `main`, `footer`), skip-link, logical heading order, `aria-label`ed sections.
- Focus-visible outlines are styled everywhere (`focus-visible:outline-*` utility pattern).
- Layouts are mobile-first; code blocks wrap/scroll within their container so 375px screens never overflow horizontally.
- Interactive infographics are static SVGs — meaning is always available as text.

## 7. Build & quality gates

| Gate | Command | Notes |
|---|---|---|
| Lint | `bun run lint` | ESLint 9, flat config |
| Production build | `bun run build` | Turbopack; type-checks all content files |
| Serve | `bun run start` | Standalone Node server from `.next/standalone` |
| Dev | `bun run dev` | Port 3000, logs to `dev.log` |

Prisma exists from the original scaffold (`src/lib/db.ts`, `prisma/`) but WDLE imports none of it — there is no server-side data. It can be removed cleanly if desired.

## 8. Extension points

- **New view:** add the view name to `VIEWS` in `page.tsx`, add a `case` in `render()`, create the component in `views/`, wire Navbar/Footer/nav data as needed.
- **New infographic:** component + registry entry (`infographics/index.tsx`), then reference by id from any lesson.
- **New block type:** extend the `Block` union in `types.ts`, handle it in `BlockRenderer.tsx`, document it in `docs/content-authoring.md`.
- **Cloud sync (future):** replace the `localStorage` adapter inside `use-progress.ts` with an API-backed one; views already consume it through a single hook.
