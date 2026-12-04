#!/usr/bin/env bash
# Builds WDLE as a fully static website and restructures it into the
# submission-friendly layout requested by the user:
#
#   wdle-website/
#   ├── index.html          (the whole app — hash-routed)
#   ├── 404.html
#   ├── robots.txt
#   ├── css/                (stylesheets)
#   ├── js/                 (application bundles)
#   ├── assets/             (logo, favicon, media)
#   ├── data/               (educational content as JSON)
#   ├── pages/              (entry pages for each section)
#   └── README.txt
#
# Output: /home/z/my-project/out-static/wdle-website
set -euo pipefail

PROJ=/home/z/my-project
OUT_STATIC="$PROJ/out-static"
SITE="$OUT_STATIC/wdle-website"
BACKUP="$PROJ/scripts/.api-backup"

echo "==> [1/6] Temporarily park scaffold API route (not needed in static export)"
if [ -d "$PROJ/src/app/api" ]; then
  rm -rf "$BACKUP"; mkdir -p "$BACKUP"
  mv "$PROJ/src/app/api" "$BACKUP/api"
fi
restore_api() {
  if [ -d "$BACKUP/api" ] && [ ! -d "$PROJ/src/app/api" ]; then
    mv "$BACKUP/api" "$PROJ/src/app/api"
    echo "    (api route restored)"
  fi
}
trap restore_api EXIT

echo "==> [2/6] next build (WDLE_STATIC_EXPORT=1 → output: export)"
cd "$PROJ"
WDLE_STATIC_EXPORT=1 ./node_modules/.bin/next build 2>&1 | tail -12
restore_api
trap - EXIT

echo "==> [3/6] Stage raw export and restructure"
rm -rf "$OUT_STATIC"; mkdir -p "$OUT_STATIC"
cp -r "$PROJ/out" "$SITE"

# requested folders
mkdir -p "$SITE/css" "$SITE/js" "$SITE/assets" "$SITE/data" "$SITE/pages"

# move css
if [ -d "$SITE/_next/static/css" ]; then
  mv "$SITE"/_next/static/css/* "$SITE/css/" 2>/dev/null || true
fi
# move js chunks — keep the runtime's expected 'static/chunks/' suffix nested inside js/
# (turbopack builds URLs as base + 'static/chunks/<name>'; we patch base '/_next/' → 'js/')
mkdir -p "$SITE/js/static/chunks"
if [ -d "$SITE/_next/static/chunks" ]; then
  mv "$SITE"/_next/static/chunks/* "$SITE/js/static/chunks/" 2>/dev/null || true
fi
find "$SITE/js/static/chunks" -maxdepth 1 -name '*.css' -exec mv {} "$SITE/css/" \;
# move media (fonts/images emitted by the bundler)
if [ -d "$SITE/_next/static/media" ]; then
  mkdir -p "$SITE/assets/media"
  mv "$SITE"/_next/static/media/* "$SITE/assets/media/" 2>/dev/null || true
fi
# public assets + app icon
cp "$PROJ/public/dsvv-logo.png" "$SITE/assets/"
cp "$PROJ/public/logo.svg" "$SITE/assets/" 2>/dev/null || true
[ -f "$SITE/icon.png" ] && mv "$SITE/icon.png" "$SITE/assets/icon.png"
[ -f "$SITE/logo.svg" ] && mv "$SITE/logo.svg" "$SITE/assets/logo.svg" 2>/dev/null || true
# remove export artifacts not needed by the static site (RSC prefetch payloads,
# build manifests, duplicated root assets)
rm -rf "$SITE/_next" "$SITE/_not-found" "$SITE/_not-found.html"
rm -f "$SITE"/__next.*.txt "$SITE"/index.txt "$SITE"/_not-found.txt "$SITE/dsvv-logo.png"

echo "==> [4/6] Rewrite absolute /_next and asset paths to the new layout (html + js)"
# longest/most specific first; \Q..\E = literal match
find "$SITE" -type f \( -name '*.html' -o -name '*.js' -o -name '*.css' \) -print0 | while IFS= read -r -d '' f; do
  perl -pi -e '
    s|\Q/_next/static/css/\E|css/|g;
    s|\Q/_next/static/chunks/\E|js/static/chunks/|g;
    s|\Qjs/static/chunks/\E(?=[a-f0-9]+\.css)|css/|g;
    s|\Q/_next/static/media/\E|assets/media/|g;
    s|\Q../media/\E|../assets/media/|g;   # css @font-face relative to css/
    s|\Q.indexOf("/_next/")\E|.indexOf("/js/")|g;
    s|\Q"/_next/"\E|"js/"|g;
    s|\Q/dsvv-logo.png\E|assets/dsvv-logo.png|g;
    s|\Q/icon.png\E|assets/icon.png|g;
    s|\Q/logo.svg\E|assets/logo.svg|g;
  ' "$f"
done

# safety net: remaining /_next refs are expected ONLY as the inert error-message
# string and image-loader config (path:"/_next/image" — unused, images unoptimized)
{
  LEFT=$(rg -l '/_next/' "$SITE" 2>/dev/null | wc -l || true)
  if [ "$LEFT" != "0" ]; then
    echo "    NOTE: $LEFT file(s) still contain /_next/ (expected: inert string/config only)"
    rg -l '/_next/' "$SITE" 2>/dev/null | while read -r f; do
      BAD=$( { rg -o '/_next/[a-zA-Z.\-]{0,40}' "$f" 2>/dev/null || true; } \
             | { rg -v '^/_next/$|_next/image' 2>/dev/null || true; } \
             | head -1 || true )
      [ -n "$BAD" ] && echo "    UNEXPECTED REF in $f -> $BAD"
    done
  fi
} || true

echo "==> [5/6] Generate data/ JSON + pages/ entry pages + README.txt"
rm -rf "$PROJ/scripts/.api-backup"
bun "$PROJ/scripts/export-data.ts" "$SITE/data"

gen_page() { # $1 = slug, $2 = title
  cat > "$SITE/pages/$1.html" <<HTML
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>WDLE — $2</title>
<link rel="canonical" href="../index.html#$1">
<meta http-equiv="refresh" content="0; url=../index.html#$1">
<script>location.replace("../index.html#$1");</script>
</head>
<body>
<p>This page has moved. If you are not redirected, <a href="../index.html#$1">open WDLE — $2</a>.</p>
</body>
</html>
HTML
}
gen_page curriculum      "Learning Paths & Curriculum"
gen_page handbook        "Learning Handbook"
gen_page visuals         "Concept Visuals Library"
gen_page practice        "Practice Center"
gen_page assessments     "Assessment Center"
gen_page projects        "Project Lab"
gen_page templates       "Templates Library"
gen_page deployment      "Deployment Hub"
gen_page resources       "Resource Hub"
gen_page faculty         "Faculty Teaching Guide"
gen_page dashboard       "My Progress Dashboard"
gen_page search          "Search"

cat > "$SITE/README.txt" <<'TXT'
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
TXT

echo "==> [6/6] Done. Output:"
du -sh "$SITE"
find "$SITE" -maxdepth 1 | sort
