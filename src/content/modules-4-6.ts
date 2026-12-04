import type { Module } from "../types";

export const modules456: Module[] = [
  {
    id: "responsive",
    number: 4,
    title: "Responsive Web Design",
    tagline: "One website that works beautifully on every screen — phone, tablet, laptop.",
    difficulty: "Beginner",
    hours: 8,
    icon: "Smartphone",
    objectives: [
      "Explain mobile-first design and why it is the default strategy",
      "Use the viewport meta tag and relative units correctly",
      "Write media queries that add tablet/desktop enhancements",
      "Make images flexible and navigation responsive",
      "Test layouts at multiple widths systematically",
    ],
    prerequisites: ["css3"],
    concepts: ["Responsive principles", "Mobile-first", "Viewport meta", "Relative units", "Media queries", "Flexible images", "Responsive navigation", "Responsive grids", "Testing viewports", "Common layout bugs"],
    outcomes: ["Your pages adapt cleanly from 320px phones to 1440px desktops without horizontal scroll."],
    resources: [
      { label: "MDN — Responsive design", url: "https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design" },
      { label: "web.dev — Learn responsive design", url: "https://web.dev/learn/design" },
    ],
    assessmentIds: ["quiz-responsive"],
    projectIds: ["restaurant-site", "club-site", "event-registration"],
    nextModule: "flexbox",
    lessons: [
      {
        id: "rwd-1", title: "Mobile-First & Media Queries", minutes: 30,
        blocks: [
          { type: "text", text: "More than half of web traffic comes from phones — including most college students visiting any site you build. **Mobile-first** means you write the small-screen styles first, then use **media queries** to *add* enhancements as the screen grows. This is easier than shrinking a desktop design, and it forces content priorities to be decided early." },
          { type: "infographic", id: "responsive-breakpoints", title: "Mobile-First Breakpoints", caption: "Base styles for phones; @media adds tablet and desktop upgrades." },
          { type: "infographic", id: "media-query", title: "Media Query + Viewport Meta Anatomy", caption: "Two pieces of syntax make responsiveness possible at all." },
          { type: "code", language: "css", caption: "A complete mobile-first card grid", code: `.cards {
  display: grid;
  gap: 1rem;
  grid-template-columns: 1fr;        /* phones: stacked */
}

@media (min-width: 640px) {
  .cards { grid-template-columns: repeat(2, 1fr); }  /* tablets */
}

@media (min-width: 1024px) {
  .cards { grid-template-columns: repeat(3, 1fr); }  /* laptops */
}` },
          { type: "text", text: "Read it bottom-up: phones get one column, 640px+ gets two, 1024px+ gets three. `min-width` queries stack — each level adds to the previous, never fights it. This ascending pattern is the single most valuable responsive habit you can build." },
          { type: "callout", variant: "tip", title: "Where breakpoints come from", text: "Do not hunt for magic device sizes. Set breakpoints where your *design* starts looking cramped or stretched — usually 640px, 768px, 1024px, 1280px are enough for student projects." },
          { type: "tryit", title: "Feel it break, then fix it", steps: [
            "Open your page in Chrome, press F12, then Ctrl+Shift+M (device toolbar).",
            "Set width to 375px (iPhone size). Note anything overflowing horizontally.",
            "Add the mobile-first CSS above and watch columns change live as you drag the width.",
          ], expected: "Cards stack on phone width and smoothly become 2 then 3 columns as you widen." },
          { type: "summary", points: [
            "Design for phones first; enhance with min-width queries.",
            "The viewport meta tag is mandatory for phones to behave.",
            "Breakpoints at 640 / 768 / 1024 / 1280 cover student projects.",
            "Test with DevTools device toolbar at every stage.",
          ] },
          { type: "references", links: [
            { label: "MDN — Using media queries", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Using_media_queries" },
          ], reviewed: "2025-01" },
        ],
      },
      {
        id: "rwd-2", title: "Flexible Content & Responsive Navigation", minutes: 30,
        blocks: [
          { type: "text", text: "Fixed-width images and rigid menus are the two classic causes of broken mobile pages. Both have one-line-class fixes once you know them." },
          { type: "heading", text: "Fluid images in one line" },
          { type: "code", language: "css", code: `img {
  max-width: 100%;
  height: auto;
  display: block;
}` },
          { type: "text", text: "`max-width: 100%` means an image can shrink below its natural size but never overflow its container. `height: auto` keeps the aspect ratio. `display: block` removes the tiny inline gap under images. Put this in every project's base CSS." },
          { type: "heading", text: "The hamburger navigation pattern" },
          { type: "code", language: "html", code: `<header class="site-header">
  <a class="brand" href="index.html">MySite</a>
  <button class="menu-btn" aria-expanded="false" aria-controls="site-nav">☰ Menu</button>
  <nav id="site-nav" class="site-nav">
    <a href="index.html">Home</a>
    <a href="about.html">About</a>
    <a href="contact.html">Contact</a>
  </nav>
</header>` },
          { type: "code", language: "css", code: `.site-nav { display: none; }
.menu-btn { display: block; }

@media (min-width: 768px) {
  .menu-btn { display: none; }
  .site-nav { display: flex; gap: 1.5rem; }
}

/* JS toggles .open on small screens */
.site-nav.open { display: flex; flex-direction: column; }` },
          { type: "code", language: "javascript", code: `const btn = document.querySelector('.menu-btn');
const nav = document.querySelector('.site-nav');

btn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  btn.setAttribute('aria-expanded', String(open));
});` },
          { type: "text", text: "This is the standard trio: CSS hides/shows by breakpoint, JS toggles a class on small screens, and `aria-expanded` tells screen readers the menu state. You will implement this exact pattern in the College Club project." },
          { type: "mistakes", items: [
            { wrong: "Fixed width containers like width: 1200px", right: "max-width + percentage-based widths", why: "Fixed widths force horizontal scrolling on phones — the most visible beginner bug." },
            { wrong: "Hiding content on mobile with display:none that has no mobile equivalent", right: "Restructure for mobile instead", why: "Phone users need the same information, arranged differently." },
          ] },
          { type: "summary", points: [
            "max-width:100% + height:auto = fluid images forever.",
            "Hamburger = CSS breakpoint + JS class toggle + aria-expanded.",
            "Never force horizontal scroll; let widths be flexible.",
          ] },
          { type: "references", links: [
            { label: "web.dev — Responsive images", url: "https://web.dev/learn/design/responsive-images" },
          ], reviewed: "2025-01" },
        ],
      },
    ],
  },
  {
    id: "flexbox",
    number: 5,
    title: "CSS Flexbox",
    tagline: "The one-dimensional layout engine — navbars, toolbars and perfect centering.",
    difficulty: "Beginner",
    hours: 5,
    icon: "MoveHorizontal",
    objectives: [
      "Use the main axis and cross axis with confidence",
      "Align and distribute space with justify-content and align-items",
      "Wrap items gracefully with flex-wrap and flex-grow",
      "Build the navbar, toolbar and centering patterns every site needs",
    ],
    prerequisites: ["responsive"],
    concepts: ["Main & cross axis", "flex-direction", "justify-content", "align-items", "gap", "flex-wrap", "flex-grow", "Centering patterns", "Navbar pattern"],
    outcomes: ["You can build navbars, toolbars and perfectly centered sections from scratch."],
    resources: [
      { label: "MDN — Flexbox", url: "https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Flexbox" },
      { label: "MDN — Grids", url: "https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Grids" },
    ],
    assessmentIds: ["quiz-flexbox"],
    projectIds: ["restaurant-site", "product-landing"],
    nextModule: "grid",
    lessons: [
      {
        id: "fg-1", title: "Flexbox: One-Dimensional Layout", minutes: 35,
        blocks: [
          { type: "text", text: "**Flexbox** arranges items in *one direction* — a row or a column — and shines at distributing space and aligning items within it. Navigation bars, button groups, centered heroes, media rows: all Flexbox territory." },
          { type: "infographic", id: "flexbox-axes", title: "Main Axis vs Cross Axis", caption: "justify-content works along the main axis; align-items across it." },
          { type: "infographic", id: "flexbox-align", title: "justify-content in Action", caption: "The four values you will use in 95% of cases." },
          { type: "code", language: "css", caption: "The navbar pattern every site needs", code: `.navbar {
  display: flex;
  align-items: center;      /* vertical centering, finally easy */
  justify-content: space-between;
  gap: 2rem;
}

.nav-links {
  display: flex;
  gap: 1.5rem;
}` },
          { type: "text", text: "Notice what is *absent*: floats, inline-block hacks, negative margins. `space-between` pins the brand left and links right; `align-items: center` aligns them vertically even at different heights; `gap` spaces children without margins-on-every-child bookkeeping." },
          { type: "heading", text: "flex-wrap and the flexible item" },
          { type: "code", language: "css", code: `.toolbar {
  display: flex;
  flex-wrap: wrap;      /* items move to a new line instead of overflowing */
  gap: 0.75rem;
}

.grow {
  flex: 1;              /* absorb leftover space (search bars, spacers) */
}` },
          { type: "text", text: "By default flex items shrink to fit one line. `flex-wrap: wrap` lets them flow to the next line — an easy responsive behaviour for toolbars and tag lists. `flex: 1` makes an item grow to absorb free space: the classic trick for making a search input fill the remaining navbar width." },
          { type: "tryit", title: "Center anything, both axes", steps: [
            "Create a div.parent 300px tall with border, containing one div.child.",
            "Apply display:flex; align-items:center; justify-content:center to .parent.",
            "Resize .child — it stays perfectly centered both ways.",
          ], expected: "Perfect two-axis centering with three lines, no absolute positioning." },
          { type: "summary", points: [
            "Flexbox = one direction: rows or columns.",
            "justify-content → main axis. align-items → cross axis. gap → spacing.",
            "flex-wrap: wrap for graceful overflow; flex:1 to absorb space.",
            "Three-line perfect centering: flex + align-items + justify-content.",
          ] },
          { type: "references", links: [
            { label: "CSS-Tricks — Complete guide to Flexbox", url: "https://css-tricks.com/snippets/css/a-guide-to-flexbox/" },
          ], reviewed: "2025-01" },
        ],
      },
    ],
  },
  {
    id: "grid",
    number: 6,
    title: "CSS Grid",
    tagline: "The two-dimensional layout engine — page scaffolds, galleries and card grids.",
    difficulty: "Intermediate",
    hours: 5,
    icon: "LayoutGrid",
    objectives: [
      "Define grids with grid-template-columns, rows and areas",
      "Use repeat, minmax and 1fr for fluid, responsive columns",
      "Span items across cells and control gaps",
      "Build card galleries and page scaffolds without media queries",
    ],
    prerequisites: ["flexbox"],
    concepts: ["Grid rows & columns", "grid-template-areas", "repeat & 1fr", "minmax", "auto-fit", "Gaps", "Spanning", "Page scaffold pattern"],
    outcomes: ["You can build responsive card grids and multi-region page scaffolds that need almost no media queries."],
    resources: [
      { label: "MDN — Grids", url: "https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Grids" },
      { label: "CSS-Tricks — Complete guide to Grid", url: "https://css-tricks.com/snippets/css/complete-guide-grid/" },
    ],
    assessmentIds: ["quiz-grid"],
    projectIds: ["product-landing", "portfolio", "business-site"],
    nextModule: "javascript",
    lessons: [
      {
        id: "fg-2", title: "Grid: Two-Dimensional Layout", minutes: 35,
        blocks: [
          { type: "text", text: "**CSS Grid** lays content out in *rows and columns at the same time*. You define the structure once and place items into it. Page scaffolds, photo galleries, dashboards and card collections are natural Grid work." },
          { type: "infographic", id: "grid-structure", title: "Grid Structure: Rows, Columns, Gaps, Spans", caption: "Design the lattice first, drop content in second." },
          { type: "code", language: "css", caption: "The responsive card grid used across WDLE itself", code: `.card-grid {
  display: grid;
  gap: 1.5rem;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
}` },
          { type: "text", text: "Read `repeat(auto-fit, minmax(260px, 1fr))` as: *create as many columns as fit, each at least 260px wide, sharing space equally*. This single line is responsive with **zero media queries** — columns collapse automatically as the viewport narrows. It is the highest-value one-liner in beginner CSS." },
          { type: "heading", text: "A classic page scaffold" },
          { type: "code", language: "css", code: `.page {
  display: grid;
  grid-template-columns: 1fr 3fr;
  grid-template-areas:
    "header header"
    "side   main"
    "footer footer";
  gap: 1rem;
}
.page > header { grid-area: header; }
.page > aside  { grid-area: side; }
.page > main   { grid-area: main; }
.page > footer { grid-area: footer; }

@media (max-width: 768px) {
  .page {
    grid-template-columns: 1fr;
    grid-template-areas: "header" "main" "side" "footer";
  }
}` },
          { type: "text", text: "`grid-template-areas` lets you *draw* the layout with words — instantly readable — and rearrange it at another breakpoint by redrawing the same map. Content order stays unchanged in the HTML; only the visual arrangement changes." },
          { type: "heading", text: "Flexbox or Grid? The honest rule" },
          { type: "table", headers: ["Situation", "Reach for", "Why"], rows: [
            ["Navbar / toolbar / button row", "Flexbox", "Single axis, content-driven"],
            ["Card gallery / page scaffold", "Grid", "Two dimensions, structure-driven"],
            ["Centering one thing", "Flexbox", "Fastest, fewest lines"],
            ["Aligning items in rows AND columns", "Grid", "That is its definition"],
          ] },
          { type: "callout", variant: "info", title: "They work together", text: "Professional pages use Grid for the macro layout and Flexbox *inside* each component. WDLE's own pages do exactly this: Grid arranges sections, Flexbox aligns each card's content." },
          { type: "summary", points: [
            "Grid = rows + columns defined up front.",
            "repeat(auto-fit, minmax(260px, 1fr)) = auto-responsive cards.",
            "grid-template-areas draws layouts in words.",
            "Flexbox for components, Grid for page structure — together.",
          ] },
          { type: "references", links: [
            { label: "CSS-Tricks — Complete guide to Grid", url: "https://css-tricks.com/snippets/css/complete-guide-grid/" },
          ], reviewed: "2025-01" },
        ],
      },
    ],
  },
];
