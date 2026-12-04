# Content Authoring & Maintenance Guide

This guide explains how future contributors and student batches can add or update the educational content of WDLE. All content lives in **`src/content/`** as typed TypeScript data — you never need to touch UI components to change what students see.

---

## 1. Where everything lives

| File | Contains | Shape |
|---|---|---|
| `src/content/types.ts` | All TypeScript interfaces | — |
| `src/content/curriculum.ts` | `MODULES` array aggregation + `LEARNING_JOURNEY` homepage steps | `Module[]` |
| `src/content/modules-1-3.ts` | Modules 1–3 (Web Fundamentals, HTML5, CSS3) | `Module[]` |
| `src/content/modules-4-6.ts` | Modules 4–6 (Responsive, Flexbox, Grid) | `Module[]` |
| `src/content/modules-7-9.ts` | Modules 7–9 (JavaScript, DOM, Forms) | `Module[]` |
| `src/content/modules-10-14.ts` | Modules 10–14 (Git, GitHub, Deployment, Portfolio, React) | `Module[]` |
| `src/content/projects.ts` | 11 guided project guides | `ProjectGuide[]` |
| `src/content/templates.ts` | 7 starter templates | `TemplateItem[]` |
| `src/content/practice.ts` | 16 exercises + 6 weekly mini-projects | `PracticeExercise[]`, `WeeklyMiniProject[]` |
| `src/content/assessments.ts` | 12 MCQ assessments | `Assessment[]` |
| `src/content/resources.ts` | Cheat sheets, debugging guide, links, shortcuts, extensions | — |
| `src/content/faculty.ts` | Teaching plans, viva questions, rubric, integrity policy | — |
| `src/components/wdle/infographics/` | 30 SVG diagram components + `INFOGRAPHIC_META` registry | React components |

TypeScript will refuse to compile content that misses a required field — treat the compiler as your first reviewer.

## 2. Adding or editing a lesson

Lessons are arrays of **blocks**. Each block is one of 13 types rendered by `BlockRenderer.tsx`:

| Block type | Purpose | Required fields |
|---|---|---|
| `heading` | Section heading inside a lesson | `text` |
| `text` | Paragraph (beginner-first prose) | `text` |
| `list` | Bullet/numbered list | `items`, optional `ordered` |
| `code` | Syntax-highlighted code with copy button | `language`, `code`, optional `caption` |
| `callout` | Tip / warning / info / mistake box | `variant`, `title`, `text` |
| `infographic` | Embeds a diagram from the visuals registry | `id`, `title`, optional `caption` |
| `table` | Data table | `headers`, `rows` |
| `tryit` | Hands-on activity with steps | `title`, `steps`, optional `code`, `expected` |
| `terminology` | Key–definition pairs | `terms[]` |
| `mistakes` | Wrong vs right vs why | `items[]` |
| `interview` | Q&A pairs for viva prep | `questions[]` |
| `summary` | Revision bullet points | `points[]` |
| `references` | Source links + `reviewed` date | `links[]`, `reviewed` |

**Example** — a minimal but complete lesson:

```ts
{
  id: "css3-4",
  title: "Colours in CSS",
  minutes: 20,
  blocks: [
    { type: "text", text: "Every colour on a website is written in one of three ways..." },
    { type: "code", language: "css", code: "h1 { color: #2563eb; }", caption: "A blue heading" },
    { type: "tryit", title: "Try it yourself", steps: ["Open your styles.css", "Add the rule above"], expected: "Your heading turns blue." },
    { type: "summary", points: ["Hex, rgb() and named colours all work"] },
    { type: "references", reviewed: "2026-10", links: [{ label: "MDN: <color>", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/color_value" }] },
  ],
}
```

**Required pattern** (keep it for every lesson): *meaning → why it matters → how it works → visual → minimal working example → realistic example → common mistakes → practice → summary → references.* Lessons without a `references` block and `reviewed` date will be sent back in review.

To add a lesson: append it to the correct module's `lessons` array in the appropriate `modules-*.ts` file. The Handbook sidebar, prev/next navigation, search index and progress tracking pick it up automatically.

## 3. Adding a module

1. Add a `Module` object to the relevant `modules-*.ts` file (or create a new file and spread it into `MODULES` in `curriculum.ts`).
2. Fill every field — `objectives`, `prerequisites`, `concepts`, `outcomes`, `resources` (official links only), `assessmentIds`, `projectIds`, `nextModule`.
3. Add it to `LEARNING_JOURNEY` in `curriculum.ts` so it appears on the homepage.
4. Keep `number` sequential and match the prerequisite chain explained on the Curriculum page.

## 4. Embedding infographics

Every diagram is a React component registered in `src/components/wdle/infographics/index.tsx` under a stable id, plus one entry in `INFOGRAPHIC_META` (used by the Visuals Library gallery, the homepage showcase and search).

To embed an existing diagram in a lesson:

```ts
{ type: "infographic", id: "box-model", title: "The CSS Box Model", caption: "Every element is a box of four layers." }
```

To create a **new** diagram:

1. Build a plain SVG React component in the infographics folder (match the existing style: labelled boxes, arrows, short beginner captions, the shared palette).
2. Import it into `infographics/index.tsx`, add it to the `INFOGRAPHICS` map with a new stable `id`, and add a row to `INFOGRAPHIC_META` (id, title, module, desc).
3. Reference the id from a lesson block or from the Visuals Library — the gallery updates automatically from `INFOGRAPHIC_META`.

Rules: no external images, no third-party icon files inside diagrams, text must remain readable at 375px width, and decorative SVGs must have their meaning stated in the surrounding text or a visible caption.

## 5. Assessments, practice and projects

- **MCQs** (`assessments.ts`): each question needs exactly one correct `answer` index and a real `explanation` — the review screen shows it after submission. Do not add trick questions; every wrong option should map to a plausible misconception.
- **Exercises** (`practice.ts`): always include `hints[]` and `expected` (what success looks like + how to test it). Add `solution` only when revealing it after an attempt is pedagogically fine.
- **Weekly mini-projects**: fill `checklist[]` and `selfEval[]` — these are what students screenshot for submission.
- **Project guides** (`projects.ts`): keep the 100-point rubric mapping (Functional 25 · Semantics/a11y 15 · CSS quality 15 · Responsive 15 · Code organisation 10 · Git/docs 10 · Presentation 10) unless faculty explicitly change it. Starter code must run as-is when pasted.

## 6. Review checklist before merging content changes

1. `bun run lint` and `bun run build` pass (the build type-checks all content).
2. Every external link was opened once and points where it claims.
3. Code examples were pasted into a real browser/editor and run.
4. The lesson keeps the beginner pattern (Section 2) and a `reviewed` date.
5. No fabricated statistics, testimonials, approvals or institutional claims.
6. Reading level stays beginner-friendly: explain *why* before *how* before *code*.
7. Screens affected: open the lesson/module in the browser, check the Visuals gallery, and run one search query for a keyword you added.

## 7. Content maintenance

- **Review cadence:** re-verify `references` and platform guides (Vercel/Netlify/GitHub dashboards change) at least once per academic year; update the `reviewed` field when you do.
- **Deprecating content:** prefer rewriting over deleting; if a topic must go, remove the lesson block and any `assessmentIds`/`projectIds` references so modules don't point at ghosts.
- **Version note:** bump the version string in the footer (`Footer.tsx`, "v1.x") when meaningful content ships, so faculty can spot stale handouts.
- **Attribution:** adapted diagrams or external material must be credited in the lesson's `references` block. Never copy paragraphs from other sites.
