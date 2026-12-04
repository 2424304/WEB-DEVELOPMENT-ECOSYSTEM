import type { CheatSection, DebugEntry } from "./types";

export interface CheatSheet { id: string; title: string; sections: CheatSection[]; }
export const CHEAT_SHEETS: CheatSheet[] = [
  {
    id: "html", title: "HTML Cheat Sheet",
    sections: [
      { title: "Document skeleton", rows: [
        { code: "<!DOCTYPE html>", meaning: "Declares HTML5" },
        { code: "<html lang=\"en\">", meaning: "Root element + language" },
        { code: "<meta charset=\"UTF-8\">", meaning: "Character encoding" },
        { code: "<meta name=\"viewport\" …>", meaning: "Mobile rendering (mandatory)" },
        { code: "<title>", meaning: "Browser tab + SEO title" },
      ] },
      { title: "Text & structure", rows: [
        { code: "<h1>–<h6>", meaning: "Headings — one h1, no level skipping" },
        { code: "<p>", meaning: "Paragraph" },
        { code: "<strong> / <em>", meaning: "Important / emphasis (meaningful)" },
        { code: "<header> <nav> <main> <section> <article> <aside> <footer>", meaning: "Semantic landmarks" },
        { code: "<ul> <ol> <li>", meaning: "Unordered / ordered lists" },
        { code: "<table> <thead> <tbody> <tr> <th> <td>", meaning: "Data tables (never layout)" },
      ] },
      { title: "Links & media", rows: [
        { code: "<a href=\"url\">", meaning: "Hyperlink" },
        { code: "target=\"_blank\" rel=\"noopener\"", meaning: "New tab, safely" },
        { code: "<img src=\"…\" alt=\"…\">", meaning: "Image with description" },
        { code: "<figure> <figcaption>", meaning: "Image + caption pair" },
        { code: "<video controls> / <audio controls>", meaning: "Native media players" },
      ] },
      { title: "Forms", rows: [
        { code: "<form action method>", meaning: "Container + submission target" },
        { code: "<label for=\"id\">", meaning: "Accessible field label" },
        { code: "<input type=\"email|tel|number|date|password\">", meaning: "Typed inputs with native validation" },
        { code: "required / min / max / pattern", meaning: "Built-in validation attributes" },
        { code: "<select> <option> / <textarea>", meaning: "Choice + multi-line input" },
      ] },
    ],
  },
  {
    id: "css", title: "CSS Cheat Sheet",
    sections: [
      { title: "Base reset", rows: [
        { code: "*, *::before, *::after { box-sizing: border-box; }", meaning: "Sane width calculations" },
        { code: "body { margin: 0; }", meaning: "Remove default page gap" },
        { code: "img { max-width: 100%; height: auto; }", meaning: "Fluid images" },
      ] },
      { title: "Selectors", rows: [
        { code: ".class / #id / element", meaning: "Class / unique / type" },
        { code: "A B", meaning: "B inside A" },
        { code: "A, B", meaning: "Both A and B" },
        { code: ":hover :focus-visible :user-invalid", meaning: "Interactive states" },
      ] },
      { title: "Box model & units", rows: [
        { code: "padding / border / margin", meaning: "Inside space / edge / outside space" },
        { code: "rem", meaning: "Scales with root font — use for text & spacing" },
        { code: "px", meaning: "Fixed — hairlines & details" },
        { code: "% / vw / vh", meaning: "Relative to parent / viewport" },
      ] },
      { title: "Flexbox", rows: [
        { code: "display: flex;", meaning: "Enable flex layout" },
        { code: "justify-content: center|space-between", meaning: "Main-axis alignment" },
        { code: "align-items: center", meaning: "Cross-axis alignment" },
        { code: "flex-direction: column", meaning: "Rotate the main axis" },
        { code: "flex-wrap: wrap / flex: 1", meaning: "Wrap items / absorb space" },
      ] },
      { title: "Grid", rows: [
        { code: "display: grid;", meaning: "Enable grid layout" },
        { code: "grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));", meaning: "Responsive columns, no media queries" },
        { code: "grid-template-areas", meaning: "Named layout map" },
        { code: "gap: 1rem", meaning: "Row + column spacing" },
      ] },
      { title: "Media queries", rows: [
        { code: "@media (min-width: 768px) { … }", meaning: "Mobile-first enhancement" },
        { code: "prefers-reduced-motion: reduce", meaning: "Disable animations on request" },
      ] },
    ],
  },
  {
    id: "js", title: "JavaScript Cheat Sheet",
    sections: [
      { title: "Variables & types", rows: [
        { code: "const x = 1; // let when reassigning", meaning: "Modern declarations" },
        { code: "string / number / boolean / undefined / null", meaning: "Primitives" },
        { code: "typeof value", meaning: "Inspect a type" },
        { code: "\"5\" === 5 → false", meaning: "Always strict equality" },
      ] },
      { title: "Control flow", rows: [
        { code: "if (a) {} else if (b) {} else {}", meaning: "Branching" },
        { code: "for (const item of list) {}", meaning: "Iterate values" },
        { code: "try { } catch (e) { }", meaning: "Survive runtime errors" },
      ] },
      { title: "Functions & arrays", rows: [
        { code: "const f = (x) => x * 2;", meaning: "Arrow function" },
        { code: "arr.push(x) / arr.includes(x)", meaning: "Append / membership" },
        { code: "arr.filter(fn) / arr.map(fn)", meaning: "Keep / transform" },
        { code: "arr.reduce((a, b) => a + b, 0)", meaning: "Fold to one value" },
      ] },
      { title: "DOM essentials", rows: [
        { code: "document.querySelector('.sel')", meaning: "First match" },
        { code: "document.querySelectorAll('.sel')", meaning: "All matches" },
        { code: "el.textContent = '…'", meaning: "Safe text change" },
        { code: "el.classList.add/toggle/remove", meaning: "Class manipulation" },
        { code: "el.addEventListener('click', fn)", meaning: "Event handling" },
        { code: "document.createElement + appendChild", meaning: "Create & attach" },
      ] },
    ],
  },
  {
    id: "git", title: "Git & GitHub Cheat Sheet",
    sections: [
      { title: "Setup (once)", rows: [
        { code: "git config --global user.name \"Name\"", meaning: "Identity for commits" },
        { code: "git config --global user.email \"you@example.com\"", meaning: "Email for commits" },
        { code: "git config --global init.defaultBranch main", meaning: "Modern default branch" },
      ] },
      { title: "Everyday flow", rows: [
        { code: "git status", meaning: "What changed? (always safe)" },
        { code: "git add . / git add file", meaning: "Stage everything / one file" },
        { code: "git commit -m \"Clear message\"", meaning: "Snapshot with meaning" },
        { code: "git log --oneline", meaning: "Compact history" },
      ] },
      { title: "Branches", rows: [
        { code: "git branch", meaning: "List branches" },
        { code: "git switch -c feature-x", meaning: "Create + switch" },
        { code: "git switch main", meaning: "Back to main" },
        { code: "git merge feature-x", meaning: "Bring feature in" },
        { code: "git branch -d feature-x", meaning: "Delete merged branch" },
      ] },
      { title: "Remote (GitHub)", rows: [
        { code: "git remote add origin <url>", meaning: "Connect local ↔ GitHub" },
        { code: "git push -u origin main", meaning: "First upload" },
        { code: "git push / git pull", meaning: "Upload / download + merge" },
        { code: "git clone <url>", meaning: "Download a full copy" },
      ] },
    ],
  },
  {
    id: "deployment", title: "Deployment Cheat Sheet",
    sections: [
      { title: "GitHub Pages", rows: [
        { code: "Settings → Pages → main / (root)", meaning: "Enable static hosting" },
        { code: "https://user.github.io/repo/", meaning: "Your URL — note the subpath" },
        { code: "relative paths (assets/img.jpg)", meaning: "Absolute paths 404 here" },
      ] },
      { title: "Vercel / Netlify", rows: [
        { code: "Import repo from GitHub", meaning: "Connect once" },
        { code: "Build: npm run build · Output: dist", meaning: "For Vite/React apps" },
        { code: "No build for plain HTML", meaning: "Static sites publish directly" },
        { code: "Push → auto-deploy", meaning: "Every push ships" },
      ] },
      { title: "DNS quick map", rows: [
        { code: "A record", meaning: "Name → IPv4 address" },
        { code: "CNAME", meaning: "Subdomain → another name" },
        { code: "TXT", meaning: "Ownership verification" },
        { code: "Propagation: minutes–48h", meaning: "Be patient after changes" },
      ] },
    ],
  },
];

export const DEBUG_GUIDE: DebugEntry[] = [
  { symptom: "Styles not applying at all", cause: "Stylesheet path wrong or <link> missing", check: "DevTools → Network → look for 404 on the CSS file", fix: "Correct href path; confirm file name and case" },
  { symptom: "Some styles ignored, others work", cause: "Specificity conflict or typo in property", check: "Inspect element → Styles panel: struck-through rules lost the fight", fix: "Raise specificity (class > element) or fix the typo" },
  { symptom: "Broken image icon", cause: "Wrong src path, case mismatch, or missing file", check: "Network tab shows the requested URL; compare with the real path", fix: "Match path and case exactly; use relative paths" },
  { symptom: "Uncaught TypeError: Cannot read properties of null", cause: "querySelector found nothing — script ran before HTML", check: "Console error line number; check the selector spelling", fix: "Move <script> to end of body or wrap in DOMContentLoaded" },
  { symptom: "Button does nothing on click", cause: "Listener attached to wrong element, or inline onclick=fn() ran immediately", check: "Console: any errors? Add console.log inside handler", fix: "Pass the function reference: addEventListener('click', fn)" },
  { symptom: "Page overflows horizontally on phone", cause: "Fixed width wider than viewport (image or container)", check: "DevTools device mode at 320–375px; inspect wide elements", fix: "max-width: 100% images; replace fixed widths with max-width/%" },
  { symptom: "Git push rejected (non-fast-forward)", cause: "Remote has commits you don't have locally", check: "git status; git log vs the GitHub commit list", fix: "git pull, resolve if prompted, then push" },
  { symptom: "Merge conflict markers in file", cause: "Same lines changed on two branches", check: "Search for <<<<<<< in the file", fix: "Edit to the intended content, remove markers, git add + commit" },
  { symptom: "Build fails on Vercel/Netlify but works locally", cause: "Environment differs: wrong output dir, missing dependency, Node version", check: "Read the deploy log — first red line names the cause", fix: "Match build command/output dir to the platform docs; commit lockfile" },
  { symptom: "404 after deploying to GitHub Pages", cause: "Wrong branch/folder selected, or absolute asset paths", check: "Settings → Pages source; Network tab for the exact 404 URL", fix: "Select main/(root); switch to relative paths" },
  { symptom: "Site loads but looks unstyled on Pages", cause: "CSS 404 due to absolute path (/css/style.css)", check: "Network tab: status of style.css request", fix: "Use css/style.css (relative)" },
  { symptom: "Custom domain not connecting", cause: "DNS record wrong or not propagated", check: "dnschecker.org for your domain; platform's domain docs", fix: "Fix the record type/value, then wait (up to 48h)" },
];

export const KEYBOARD_SHORTCUTS: { app: string; items: { action: string; win: string; mac: string }[] }[] = [
  { app: "VS Code", items: [
    { action: "Command palette", win: "Ctrl+Shift+P", mac: "⌘⇧P" },
    { action: "Quick open file", win: "Ctrl+P", mac: "⌘P" },
    { action: "Toggle terminal", win: "Ctrl+`", mac: "⌃`" },
    { action: "Format document", win: "Shift+Alt+F", mac: "⇧⌥F" },
    { action: "Rename symbol", win: "F2", mac: "F2" },
    { action: "Toggle comment", win: "Ctrl+/", mac: "⌘/" },
    { action: "Multi-cursor", win: "Alt+Click", mac: "⌥Click" },
    { action: "Move line up/down", win: "Alt+↑ / Alt+↓", mac: "⌥↑ / ⌥↓" },
  ] },
  { app: "Browser DevTools", items: [
    { action: "Open DevTools", win: "F12 / Ctrl+Shift+I", mac: "⌘⌥I" },
    { action: "Console tab", win: "Ctrl+Shift+J", mac: "⌘⌥J" },
    { action: "Device toolbar (responsive)", win: "Ctrl+Shift+M", mac: "⌘⇧M" },
    { action: "Inspect element picker", win: "Ctrl+Shift+C", mac: "⌘⇧C" },
    { action: "Hard refresh", win: "Ctrl+Shift+R", mac: "⌘⇧R" },
  ] },
];

export const VSCODE_EXTENSIONS: { name: string; what: string; when: string; optional: boolean }[] = [
  { name: "Live Server", what: "Launches a local dev server with auto-reload on save.", when: "Any HTML/CSS/JS project — see changes instantly instead of manual refresh.", optional: false },
  { name: "Prettier", what: "Opinionated code formatter (Shift+Alt+F).", when: "Always — consistent formatting across your whole project.", optional: false },
  { name: "HTML CSS Support", what: "Class-name autocomplete from your CSS into HTML.", when: "Useful once stylesheets grow.", optional: true },
  { name: "ESLint", what: "Flags suspicious JavaScript patterns as you type.", when: "From the JavaScript module onward; essential later with React.", optional: true },
  { name: "GitLens", what: "Rich Git history: who changed a line and when.", when: "Reading team projects; optional for solo beginners.", optional: true },
  { name: "axe Accessibility Linter", what: "Warns about common accessibility mistakes in HTML.", when: "Every project — builds good a11y habits early.", optional: true },
];

export const USEFUL_LINKS: { label: string; url: string; desc: string }[] = [
  { label: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/", desc: "The definitive reference for HTML, CSS and JavaScript. Your first stop." },
  { label: "web.dev (Google)", url: "https://web.dev/learn", desc: "Structured courses on HTML, CSS, responsive design and performance." },
  { label: "javascript.info", url: "https://javascript.info", desc: "The best free modern JavaScript tutorial, from basics to advanced." },
  { label: "W3C — Web standards", url: "https://www.w3.org/standards/", desc: "The consortium that maintains web standards." },
  { label: "WHATWG HTML Standard", url: "https://html.spec.whatwg.org/", desc: "The living standard that defines HTML itself." },
  { label: "Git documentation", url: "https://git-scm.com/doc", desc: "Official Git docs and the free Pro Git book." },
  { label: "GitHub Docs", url: "https://docs.github.com/", desc: "Official guides for repositories, Pages, and workflows." },
  { label: "React documentation", url: "https://react.dev/learn", desc: "Official React docs — start here, not with old tutorials." },
  { label: "Vite guide", url: "https://vite.dev/guide/", desc: "Modern frontend build tool used for React projects." },
  { label: "Vercel documentation", url: "https://vercel.com/docs", desc: "Official deployment platform docs." },
  { label: "Netlify documentation", url: "https://docs.netlify.com", desc: "Official deployment platform docs." },
  { label: "CSS-Tricks flexbox guide", url: "https://css-tricks.com/snippets/css/a-guide-to-flexbox/", desc: "The classic visual Flexbox reference." },
  { label: "CSS-Tricks grid guide", url: "https://css-tricks.com/snippets/css/complete-guide-grid/", desc: "The classic visual Grid reference." },
];
