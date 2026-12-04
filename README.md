# WDLE — Website Development Learning Ecosystem

An interactive, student-centered learning platform built as an internship deliverable for the **Department of Computer Science, Dev Sanskriti Vishwavidyalaya (DSVV)**.

> **Vision:** *"Every student of the Department of Computer Science should be able to design, develop, and deploy a professional website."*
>
> **Mission:** To transform beginners into confident website developers through structured learning paths, practical projects, clear documentation, continuous practice, and guided deployment.

---

## Problem statement

First-year computer science students typically encounter web development as scattered theory: disconnected HTML tags, CSS properties memorized without context, and JavaScript snippets with no path from "hello world" to a deployed website. Existing resources are either too advanced, too generic, or not aligned with a structured academic semester. Faculty members, meanwhile, lack a single, maintainable hub of teaching plans, question banks, project rubrics, and viva questions.

WDLE closes this gap with one cohesive ecosystem that takes a complete beginner from **"what is the Internet?"** to **"my portfolio is live at my own URL"**, while giving faculty a parallel set of ready-to-use teaching resources.

## Objectives

1. Provide a **prerequisite-sequenced curriculum** of 14 modules, from web fundamentals to an introduction to React.
2. Explain every concept in **beginner-first language**, supported by labelled visual diagrams before complexity is introduced.
3. Reinforce learning through **practice exercises, weekly mini-projects, guided projects with rubrics, and MCQ assessments with explanations**.
4. Teach **Git, GitHub, and real deployment** (GitHub Pages, Vercel, Netlify) as first-class skills, not afterthoughts.
5. Give faculty **structured teaching plans, question banks, viva questions, and a transparent 100-point evaluation rubric**.
6. Keep all content **original, accurate, verifiable and maintainable** by future student batches.

## Target users

| Audience | What they get |
|---|---|
| First-year students (primary) | Handbook lessons, concept visuals, practice, projects, deployment guides |
| Senior / intermediate students | Advanced projects, templates, React module, portfolio development |
| Faculty members | Teaching plans, assessment resources, rubrics, academic-integrity guidance |
| Future maintainers | Typed content layer + authoring guide (`docs/content-authoring.md`) |

## Main features

- **Curriculum explorer** — 14 required modules with difficulty, prerequisites, estimated hours, learning objectives, outcomes and resources; filterable by level and topic.
- **Learning Handbook** — 26 full lessons following a consistent beginner pattern (meaning → why → how → visual → working code → common mistakes → practice → revision summary → references), with sidebar navigation, prev/next lesson flow and progress tracking.
- **Concept Visuals Library** — 30 hand-built SVG infographics (client–server, box model, Flexbox axes, DOM tree, Git areas, deployment pipeline…) embedded inside lessons and browsable in a dedicated filterable gallery.
- **Practice Center** — 16 exercises + 6 weekly mini-projects with hints, sample solutions, self-evaluation checklists and topic/difficulty filters.
- **Assessment Center** — 12 assessments with 86 MCQs featuring answer selection, scoring, review of incorrect answers with explanations, and restart.
- **Project Lab** — 11 guided projects (beginner → advanced), each with objective, problem statement, step-by-step plan, testing & accessibility checklists, starter code, submission requirements and a 100-point rubric.
- **Templates Library** — 7 starter templates (portfolio, resume, event, business, startup, society, department event) with setup, customization, accessibility and deployment notes.
- **Deployment Hub** — Git installation, GitHub setup, command reference, GitHub Pages / Vercel / Netlify walkthroughs, domains & DNS basics, troubleshooting.
- **Resource Hub** — 5 cheat sheets, quick references, VS Code extension guide, a symptom→cause→check→fix debugging guide (12 entries), verified official links, keyboard shortcuts.
- **Faculty Resources** — module teaching plans, viva questions, evaluation rubric and academic-integrity guidance.
- **Dashboard & progress** — lessons, exercises, quizzes and saved projects tracked in `localStorage`, with reset controls.
- **Search** — lightweight client-side search across lessons, modules, projects, exercises and resources.

## Technology stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router) + React 19 + TypeScript |
| Styling | Tailwind CSS 4 with design tokens (`@theme` in `globals.css`), shadcn/ui primitives |
| Icons / visuals | Lucide React icons + hand-authored SVG infographic components |
| State | React hooks; progress persisted in `localStorage` (no login required) |
| Content | Typed TypeScript data files in `src/content/` (no CMS needed) |
| Database | Prisma is present from the project scaffold but **not used** by WDLE — all educational content is local and all progress is client-side |
| Quality | ESLint 9, `next build` production checks |

## Architecture overview

WDLE is a **single-route hash-based SPA** inside Next.js: the app renders views by hash (`#curriculum`, `#lesson/<moduleId>/<lessonId>`, `#visuals`, …), which keeps deep links and the browser back button working while allowing static-friendly hosting.

```
Browser
  └─ app/page.tsx (router: VIEWS set + hash sync + progress hook)
       ├─ Navbar / Footer (logo, navigation, mobile menu)
       ├─ Views (src/components/wdle/views/*)
       │    Home · Curriculum · ModuleDetail · Handbook · VisualsLibrary
       │    Practice · Assessments · Projects · Templates · Deployment
       │    Resources · Faculty · Dashboard · Search · NotFound
       ├─ BlockRenderer (13 lesson block types, incl. infographic embedding)
       ├─ QuizRunner (MCQ navigation, scoring, review)
       └─ Content layer (src/content/* — typed data only)
            curriculum · modules · projects · templates · practice
            assessments · resources · faculty
```

Key design decisions:

- **Content/UI separation** — every lesson, project, quiz and cheat sheet lives in `src/content/` as typed data; UI components only render it. New content requires zero component changes.
- **13-type block system** — lessons are arrays of blocks (`text`, `code`, `infographic`, `callout`, `steps`, `mistakes`, `practice`, `summary`, `references`, …) rendered by one `BlockRenderer`.
- **Progress without accounts** — `useProgress()` persists to `localStorage` (SSR-safe); nothing requires a backend, so the whole platform can run locally or as a static deployment.

## Folder structure

```
├── public/
│   └── dsvv-logo.png          # DSVV/SDC institutional logo (navbar, footer, favicon)
├── docs/
│   ├── content-authoring.md   # how to add/update lessons, projects, quizzes, visuals
│   ├── architecture.md        # technical deep-dive
│   └── deployment-guide.md    # how to deploy the WDLE platform itself
├── src/
│   ├── app/
│   │   ├── layout.tsx         # root layout, metadata, favicon
│   │   ├── page.tsx           # hash router + view switch + progress wiring
│   │   ├── globals.css        # design tokens (@theme), scrollbar, code colors
│   │   └── icon.png           # favicon
│   ├── components/
│   │   ├── ui/                # shadcn/ui primitives
│   │   └── wdle/
│   │       ├── Logo.tsx       # logo + wordmark
│   │       ├── Navbar.tsx     # sticky nav, mobile menu, skip link
│   │       ├── Footer.tsx
│   │       ├── BlockRenderer.tsx
│   │       ├── CodeBlock.tsx  # syntax highlight + copy button
│   │       ├── QuizRunner.tsx
│   │       ├── infographics/  # 30 SVG diagram components + registry
│   │       └── views/         # all page views
│   ├── content/               # typed educational data (edit here to change content)
│   │   ├── curriculum.ts  modules-1-3.ts  modules-4-6.ts  modules-7-9.ts
│   │   ├── modules-10-14.ts  types.ts
│   │   ├── projects.ts  templates.ts  practice.ts
│   │   ├── assessments.ts  resources.ts  faculty.ts
│   └── hooks/
│       ├── use-progress.ts    # localStorage progress engine
│       └── use-toast.ts
└── package.json
```

## Getting started

### Prerequisites

- Node.js 20+ (or Bun 1.1+)

### Installation

```bash
bun install        # or: npm install
```

### Local development

```bash
bun run dev        # or: npm run dev  → http://localhost:3000
```

### Production build

```bash
bun run build      # or: npm run build
bun run start      # serves the standalone production build
```

### Lint

```bash
bun run lint       # or: npm run lint
```

> The scaffold's database scripts (`bun run db:*`) exist but are not needed — WDLE stores no server-side data.

## Deployment (of the WDLE platform itself)

The app builds to a standalone Next.js server and can be deployed to any Node-capable host. See **`docs/deployment-guide.md`** for step-by-step instructions for Vercel, Netlify and a self-hosted Node server. Because all content and progress are client-side, no database or environment variables are required.

## Content contribution guidelines

All educational content lives in `src/content/` as typed TypeScript data. To add or update modules, lessons, projects, assessments, templates or resources, follow **`docs/content-authoring.md`** — it documents the data shapes, the 13 lesson block types, how to embed infographics, and the review checklist that keeps content beginner-friendly and factually safe.

Ground rules for contributors (enforced by review):

1. Write original explanations; never copy paragraphs from documentation sites.
2. Verify technical facts against official references (MDN, Git docs, GitHub Docs, React docs).
3. Do not fabricate statistics, testimonials, approvals or endorsements.
4. Keep code examples runnable and internally consistent.
5. Include a `references` block on lessons so claims can be checked.
6. Maintain the beginner-first pattern: explain **why** before **how** before **code**.

## Project limitations (honest scope)

- **Progress is per-browser.** Learning progress lives in `localStorage` and is *not* synchronized across devices or users. It is a study aid, not an official academic record.
- **No backend.** There is no login, no server-side grading and no database; quiz scores and completions are calculated locally.
- **No live code execution.** Code examples are copy-to-clipboard with local execution instructions — there is no sandboxed in-browser runner.
- **Platform UIs change.** Deployment-hub screenshots-in-words may drift from Vercel/Netlify/GitHub dashboards; the guides link to official docs and say so explicitly.
- **Local scores are not exam results.** Assessment results are practice feedback, not officially recorded marks.

## Future enhancements

- Optional cloud sync of progress (with proper authentication) for multi-device continuity.
- Sandboxed in-browser code playground for exercises.
- Dark theme toggle (design tokens already centralized to make this straightforward).
- Faculty content-management UI for question banks and rubrics.
- Per-cohort analytics for faculty (opt-in, aggregated).

## Educational references

Content is verified against primary documentation only:

- [MDN Web Docs](https://developer.mozilla.org/)
- [WHATWG HTML Standard](https://html.spec.whatwg.org/)
- [JavaScript.info](https://javascript.info/)
- [Pro Git book](https://git-scm.com/book) and [Git documentation](https://git-scm.com/docs)
- [GitHub Docs](https://docs.github.com/)
- [React documentation](https://react.dev/)
- [Vercel documentation](https://vercel.com/docs) · [Netlify documentation](https://docs.netlify.com/)
- [web.dev](https://web.dev/) by Google

## License

Built as an academic internship deliverable for the Department of Computer Science, DSVV. Educational content and code are intended for departmental teaching use; platform UI may be reused by future batches with attribution. External links are provided for reference and remain the property of their respective authors.
