WDLE — Website Development Learning Ecosystem (static build)
============================================================

Folder structure
----------------
index.html   The complete website (single-page app; navigation uses #anchors,
             so it works from any folder, any host, even directly from disk).
css/         Stylesheets.
js/          Application code bundles (js/static/chunks/ keeps the bundler's
             internal path layout that the runtime builds URLs from).
assets/      Images: DSVV/SDC logo, favicon, bundled fonts/media.
data/        The educational content (14 modules / 26 lessons, 11 projects,
             7 templates, practice, assessments, resources, faculty) exported
             as readable JSON — the same content compiled into the app.
pages/       Direct entry links for each section (they open the matching
             section of index.html) — curriculum.html, handbook.html,
             practice.html, projects.html, etc.

How to open
-----------
Option A (simplest): double-click index.html — everything runs offline.
Option B (recommended for演示/grading): serve the folder,
    e.g.  python3 -m http.server 8080   →  http://localhost:8080
          npx serve .

Notes
-----
* Student progress is saved per-browser in localStorage (no login, no server).
* To redeploy: upload this whole folder as-is (GitHub Pages, Vercel static,
  Netlify drop, any college server). No build step required.
