# Deploying the WDLE Platform

How to take WDLE from this repository to a live URL. The platform has **no database, no environment variables and no backend secrets** — deployment is as simple as it gets for a Next.js app.

> Students: this guide is about hosting the *WDLE platform itself*. For guides on deploying *your own student websites* (GitHub Pages, Vercel, Netlify from scratch), use the Deployment Hub inside the app (`#deployment`).

---

## 1. Production build (verify first, always)

```bash
bun install        # or npm install
bun run build      # compiles + type-checks ALL content
bun run start      # local production server on :3000
```

`bun run build` produces a **standalone** server (`.next/standalone/server.js`) — the `build` script copies `static` assets and `public/` into it. If the build passes locally, it will build in CI too (same Node 20+ requirement).

## 2. Vercel (recommended, free tier)

1. Push the repository to GitHub.
2. On [vercel.com](https://vercel.com), **Add New → Project**, import the repository.
3. Vercel auto-detects Next.js — leave the build command (`bun run build` / default `next build`) and output settings untouched.
4. Deploy. Every future `git push` to the main branch redeploys automatically; pull requests get preview URLs.
5. Verify: open the deployment URL, check the homepage, navigate to `#visuals`, run one quiz.

Notes:
- No environment variables are required.
- A custom domain is attached in **Project → Settings → Domains** (interface names may change — follow Vercel's official docs).

## 3. Netlify (free tier)

1. Push the repository to GitHub.
2. On [netlify.com](https://netlify.com), **Add new site → Import an existing project**.
3. Build command: `npm run build` · Publish directory: `.next` (Netlify's Next.js runtime handles the rest).
4. Deploy and verify as above.
5. If a deploy fails, read the build log — usually a Node version mismatch (set **Node 20+** in Site settings → Build & deploy → Environment).

## 4. Self-hosted Node server (college/lab machine)

```bash
npm ci                     # clean install
npm run build              # produces .next/standalone
node .next/standalone/server.js   # serves on PORT (default 3000)
```

- Run it under a process manager (`pm2`, `systemd`) for persistence.
- Put Caddy/Nginx in front for HTTPS and a friendly domain. A minimal Caddyfile:

```
wdle.example.edu {
    reverse_proxy localhost:3000
}
```

- Caddy issues and renews HTTPS certificates automatically.

## 5. Static-host option (GitHub Pages)

WDLE uses hash routing (`#/visuals`), which is deliberately compatible with plain static hosting. To publish as a static export you would add `output: "export"` to `next.config.ts` and drop the standalone/start scripts — the app itself needs no server. Trade-off: the `/api` scaffold route stops working (WDLE does not use it) and images must be unoptimized (`images.unoptimized: true`). Prefer Vercel/Netlify/self-host unless you specifically need GitHub Pages.

## 6. Post-deployment verification checklist

1. Homepage loads; DSVV logo renders in navbar and footer.
2. `#curriculum` → open Module 1 → open a lesson → infographic renders.
3. `#visuals` → 30 diagrams, filters work.
4. `#assessments` → answer a quiz → score + explanations appear.
5. Mark a lesson complete → hard-reload browser → progress persisted.
6. Mobile (375px): no horizontal overflow; hamburger menu opens/closes.
7. Browser console is free of errors.

## 7. Updating content after deployment

Content lives in `src/content/` (see `docs/content-authoring.md`). The update cycle is:

1. Edit content in a branch; run `bun run lint` and `bun run build`.
2. Verify affected screens locally (lesson page, visuals gallery, one search).
3. Merge to main → Vercel/Netlify redeploy automatically; for self-hosting, `git pull && npm run build` and restart the server process.
4. Bump the version string in `Footer.tsx` so faculty can spot fresh content.
