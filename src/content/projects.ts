import type { ProjectGuide } from "./types";

const standardRubric = (respMax = 15): { criterion: string; marks: number; desc: string }[] => [
  { criterion: "Functional correctness", marks: 25, desc: "Every listed feature works as described; no broken links or dead buttons." },
  { criterion: "HTML semantics & accessibility", marks: 15, desc: "Semantic elements, heading order, alt text, labels, focus visible." },
  { criterion: "CSS quality & visual design", marks: 15, desc: "Consistent tokens (colors/spacing), readable typography, tidy stylesheet." },
  { criterion: "Responsive behaviour", marks: respMax, desc: "Clean at 320px, 768px, 1200px; no horizontal overflow." },
  { criterion: "Code organization & maintainability", marks: 10, desc: "Sensible file/folder structure; CSS not fighting itself; readable names." },
  { criterion: "Git & documentation", marks: 10, desc: "Multiple meaningful commits, clean history, README with setup steps." },
  { criterion: "Presentation & explanation", marks: 10, desc: "Can explain every line submitted; honest description of contribution." },
];

export const PROJECTS: ProjectGuide[] = [
  {
    id: "personal-intro", title: "Personal Introduction Page", level: "Beginner", hours: 4, emoji: "👋",
    objective: "Create your first multi-section web page that introduces you to the world.",
    problem: "Faculty and peers need a quick, attractive way to learn who you are, what you study, and how to reach you — as a proper website, not a PDF.",
    outcomes: ["Write a valid HTML5 document unaided", "Apply basic CSS typography and color", "Use images with alt text and lists with meaning"],
    tech: ["HTML5", "CSS3"],
    features: ["Header with your name and a photo", "About-me section (3–4 honest sentences)", "Skills list", "Hobbies or interests list", "Contact links (email, GitHub)", "Consistent color scheme from CSS variables"],
    prerequisites: ["Modules 1–2 (Web Fundamentals, HTML5)", "Module 3 lessons 1–2 (CSS basics, box model)"],
    structure: `personal-intro/
├── index.html
├── style.css
└── images/
    └── profile.jpg`,
    plan: [
      { step: "Scaffold", detail: "Write the full HTML skeleton (doctype → head → body) from memory. Include viewport meta and a real title." },
      { step: "Structure", detail: "Add header, main with three sections (about, skills, contact), footer. Use semantic tags only — no divs yet." },
      { step: "Content", detail: "Write your real content: about-me paragraph, honest skill list, working mailto link." },
      { step: "Style", detail: "Create style.css with :root variables, fluid image rule, and typography. Target ~60 lines." },
      { step: "Verify", detail: "Open in browser; run through the testing checklist below." },
    ],
    design: ["Pick two colors max plus neutral background", "Body font-size 1rem, line-height 1.6", "Section spacing via margin-block, not magic numbers"],
    starter: [{ file: "index.html", code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Introduction — Your Name</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <header>
    <h1>Your Name</h1>
    <p>First-year student, Department of Computer Science</p>
  </header>
  <main>
    <section>
      <h2>About me</h2>
      <p>Write 3–4 real sentences here.</p>
    </section>
    <section>
      <h2>Skills I am building</h2>
      <ul>
        <li>HTML — comfortable</li>
        <li>CSS — learning</li>
      </ul>
    </section>
    <section>
      <h2>Contact</h2>
      <a href="mailto:you@example.com">Email me</a>
    </section>
  </main>
  <footer><p>© 2026 Your Name</p></footer>
</body>
</html>` }],
    testing: ["Page opens with no console errors", "Title shows your name in the tab", "Every link navigates somewhere real", "Photo displays (alt text shows if disabled)"],
    accessibility: ["One h1; sections use h2", "img has descriptive alt", "Link text describes destination (not 'click here')"],
    submission: ["GitHub repo with the code", "Deployed URL (GitHub Pages)", "README with one-paragraph description"],
    rubric: standardRubric(),
    extensions: ["Add a dark-mode toggle (class on body)", "Add a simple CSS animation on your name"],
  },
  {
    id: "resume-site", title: "Resume Website", level: "Beginner", hours: 6, emoji: "📄",
    objective: "Turn a traditional CV into a responsive one-page website.",
    problem: "Recruiters skim paper CVs for seconds; a web resume loads instantly, is searchable, and shows proof you can build for the web.",
    outcomes: ["Structure dense content with semantics", "Style a two-column responsive layout", "Use print-friendly thinking (clean hierarchy)"],
    tech: ["HTML5", "CSS3", "Flexbox"],
    features: ["Header: name, role, contact links", "Education timeline", "Skills grouped by category", "Projects with one-line descriptions", "Downloadable PDF of the paper CV", "Print stylesheet bonus"],
    prerequisites: ["Personal Introduction Page", "Module 5 (Flexbox)"],
    structure: `resume-site/
├── index.html
├── style.css
├── resume.pdf
└── images/`,
    plan: [
      { step: "Content inventory", detail: "Write every section's real content in a text file first — resumes are content-first." },
      { step: "Structure", detail: "header → main (education, skills, projects) → footer. Wrap entries in <article>." },
      { step: "Layout", detail: "Single column on mobile; two columns (skills sidebar) from 768px using Flexbox." },
      { step: "Polish", detail: "Typography scale, spacing rhythm, print stylesheet (@media print hides nav)." },
      { step: "Deploy", detail: "Push to GitHub, enable Pages, verify the URL on your phone." },
    ],
    design: ["Maximum restraint: one accent color", "Name 2rem+; section titles 1.25rem", "Whitespace is a feature — breathe"],
    testing: ["All internal anchors scroll correctly", "PDF downloads when clicked", "Clean at 320px width", "Print preview looks like a real CV"],
    accessibility: ["Contact links include full text (phone number visible)", "Heading hierarchy strict", "Contrast ≥ 4.5:1 for text"],
    submission: ["GitHub repo", "Live URL", "README noting the print stylesheet"],
    rubric: standardRubric(),
    extensions: ["Add theme toggle", "Add subtle entry animations with prefers-reduced-motion respect"],
  },
  {
    id: "book-movie-site", title: "Favorite Book or Movie Website", level: "Beginner", hours: 6, emoji: "🎬",
    objective: "Build a fan page for one book or film — pure structure, styling and layout practice.",
    problem: "Fans searching for a book/film summary, characters and reviews need one clean page; you practise content hierarchy with material you love.",
    outcomes: ["Organize content-rich pages", "Build card layouts and tables", "Embed media responsibly"],
    tech: ["HTML5", "CSS3", "Grid"],
    features: ["Hero with title + tagline", "Synopsis section", "Characters/cast card grid", "Ratings table or review quotes", "Where-to-watch/read links", "Responsive card grid"],
    prerequisites: ["Module 3 (CSS3)", "Module 6 (Grid)"],
    structure: `book-movie-site/
├── index.html
├── style.css
└── images/`,
    plan: [
      { step: "Choose & research", detail: "Pick one title; gather synopsis, 6 characters, 3 quotes, official links." },
      { step: "Skeleton", detail: "Semantic sections: hero, synopsis, characters, reviews, links." },
      { step: "Card grid", detail: "Characters in repeat(auto-fit, minmax(200px, 1fr)) grid." },
      { step: "Theme", detail: "Choose palette + typography that match the work's mood (document your choices in CSS comments)." },
      { step: "Verify", detail: "Cross-check every fact against official sources; run the checklists." },
    ],
    design: ["Mood-first palette (documented in :root)", "Quote styling with <blockquote>", "Cards with consistent aspect-ratio images"],
    testing: ["Grid collapses to one column on phones", "All external links open with rel=noopener", "Images: aspect ratios consistent"],
    accessibility: ["Alt text describes what images show", "blockquote + cite used for quotes", "Color contrast matches mood and 4.5:1"],
    submission: ["GitHub repo", "Live URL", "README crediting image sources"],
    rubric: standardRubric(),
    extensions: ["Add a simple JS image lightbox", "Add quote carousel"],
  },
  {
    id: "restaurant-site", title: "Restaurant Website", level: "Intermediate", hours: 12, emoji: "🍽️",
    objective: "A complete multi-page small-business site: menu, gallery, and booking form.",
    problem: "A local restaurant needs customers to browse the menu, see the space, and reserve a table from a phone — the classic real-world brief.",
    outcomes: ["Architect multi-page sites", "Build filterable content with JS", "Validate a booking form accessibly"],
    tech: ["HTML5", "CSS3", "Flexbox", "Grid", "JavaScript"],
    features: ["4 pages: Home, Menu, Gallery, Contact/Booking", "Menu categories with JS filter buttons", "Image gallery with alt text", "Table-booking form with validation + honest confirmation", "Sticky responsive navbar with mobile menu", "Consistent design tokens across pages"],
    prerequisites: ["Modules 2–6", "Module 7–8 (JS, DOM)", "Module 9 (Forms)"],
    structure: `restaurant-site/
├── index.html
├── menu.html
├── gallery.html
├── contact.html
├── css/style.css
├── js/main.js
└── images/`,
    plan: [
      { step: "Information architecture", detail: "Sketch all 4 pages; decide shared navbar/footer and the class names you'll reuse." },
      { step: "Shared shell", detail: "Build navbar + footer once; copy into all pages; verify links on every page." },
      { step: "Menu page", detail: "Data array of dishes → render with JS → category filter with event delegation." },
      { step: "Booking form", detail: "HTML validation attributes + JS submit handler + accessible errors (role=alert)." },
      { step: "Gallery & polish", detail: "Responsive grid gallery; consistent spacing; verify every page at 3 widths." },
    ],
    design: ["Appetite palette (warm accent on neutral)", "Menu items as definition lists or cards", "Sticky header with backdrop blur"],
    testing: ["Filter buttons update menu correctly", "Form blocks invalid submit; errors announced", "Mobile menu opens/closes; aria-expanded toggles", "All 4 pages cross-link correctly"],
    accessibility: ["Filter buttons are real <button>s with aria-pressed", "Form errors linked via aria-describedby", "Gallery images describe dishes"],
    submission: ["GitHub repo", "Live URL", "README with page map and how validation works"],
    rubric: standardRubric(),
    extensions: ["Add menu search input", "Add dish detail modal with focus trap"],
  },
  {
    id: "club-site", title: "College Club Website", level: "Intermediate", hours: 12, emoji: "🎓",
    objective: "Give a student club a real online home: events, team, and join flow.",
    problem: "Campus clubs run on WhatsApp forwards; a website centralises events, team contact and joining information for the whole year.",
    outcomes: ["Content strategy for an organization", "Event listing UI with status states", "Team grid and join-form handling"],
    tech: ["HTML5", "CSS3", "JavaScript", "Flexbox", "Grid"],
    features: ["Home with mission + upcoming events", "Events page with past/upcoming status badges", "Team section with roles", "Join form with accessible validation", "Responsive hamburger navigation", "Footer with social links"],
    prerequisites: ["Modules 2–9"],
    structure: `club-site/
├── index.html
├── events.html
├── team.html
├── join.html
├── css/, js/, images/`,
    plan: [
      { step: "Content plan", detail: "Draft real (or clearly sample) events, team members, and mission statement." },
      { step: "Shell & nav", detail: "Responsive hamburger navbar per Module 4 pattern, with aria-expanded." },
      { step: "Events UI", detail: "Render events from a data array; badge upcoming vs past; sort by date." },
      { step: "Join flow", detail: "Form validation + honest confirmation message (no fake server claims)." },
      { step: "Team grid", detail: "Card grid with roles; consistent photos; verify responsiveness." },
    ],
    design: ["Energetic but readable — one accent + neutrals", "Status badges with accessible color+text (not color alone)", "Event cards: date block + title + description"],
    testing: ["Hamburger works at 375px; nav links all work", "Event sorting correct; badges accurate", "Join form validates and confirms accessibly"],
    accessibility: ["Badges readable by screen readers (text, not just color)", "Team photos have names in alt", "Focus visible through entire nav flow"],
    submission: ["GitHub repo", "Live URL", "README including sample-content disclaimer"],
    rubric: standardRubric(),
    extensions: ["LocalStorage-based event reminders", "Club achievement counter"],
  },
  {
    id: "event-registration", title: "Event Registration Website", level: "Intermediate", hours: 10, emoji: "🎫",
    objective: "One-page site for a college event with a serious, accessible registration flow.",
    problem: "A tech-fest workshop needs participants to see the schedule and register correctly — with form errors caught *before* submission.",
    outcomes: ["Single-page information design", "Multi-step-feel form UX", "Client validation with honest limits"],
    tech: ["HTML5", "CSS3", "JavaScript", "Forms"],
    features: ["Hero with event name, date, CTA", "Schedule timeline", "Speakers section", "Registration form: name, email, department, workshop choice", "Real-time inline validation", "Confirmation summary panel (client-side, honestly labelled)"],
    prerequisites: ["Modules 2–9 (forms especially)"],
    structure: `event-registration/
├── index.html
├── style.css
├── script.js
└── images/`,
    plan: [
      { step: "Content", detail: "Define schedule (5+ items), speakers (3+), and every form field + its rules." },
      { step: "Structure", detail: "One semantic page: header, main (hero, schedule, speakers, register), footer." },
      { step: "Form", detail: "Built-in attributes first (required, type=email); then JS for custom messages; aria-live confirmations." },
      { step: "Validation UX", detail: "Validate on blur; clear errors on input; error summary on failed submit." },
      { step: "Verify", detail: "Keyboard-only run-through; screen-reader error announcement check." },
    ],
    design: ["Festive accent within readable limits", "Timeline as bordered list with time markers", "Form as single column — mobile first"],
    testing: ["Invalid submit shows ALL errors; valid submit shows summary", "Keyboard-only completion possible", "Real-time errors clear when corrected"],
    accessibility: ["role=alert on error summary", "Labels on every field; fieldset for workshop choice", "Focus management after submit attempt"],
    submission: ["GitHub repo", "Live URL", "README documenting the validation rules"],
    rubric: standardRubric(),
    extensions: ["Seat counter with localStorage", "Print-friendly ticket view"],
  },
  {
    id: "product-landing", title: "Product Landing Page", level: "Intermediate", hours: 10, emoji: "🚀",
    objective: "A conversion-focused landing page for an imaginary product — layout mastery.",
    problem: "A new product needs one page that explains value, shows proof, and drives sign-ups — the most common freelance brief.",
    outcomes: ["Persuasive content hierarchy", "Hero/feature/pricing section patterns", "Sticky nav + smooth-scroll anchors"],
    tech: ["HTML5", "CSS3", "Flexbox", "Grid", "JavaScript"],
    features: ["Sticky navbar with smooth-scroll links", "Hero: headline, subhead, CTA buttons", "Feature grid (6 cards)", "Social-proof band (honest placeholder content)", "Pricing tiers (3 cards)", "Signup form with validation + FAQ section"],
    prerequisites: ["Modules 2–6"],
    structure: `product-landing/
├── index.html
├── style.css
├── script.js
└── images/`,
    plan: [
      { step: "Positioning", detail: "Write the product's one-sentence promise; derive headline + 6 features from it." },
      { step: "Section patterns", detail: "Hero → features (grid) → proof → pricing → signup; alternate background tones." },
      { step: "Navigation", detail: "Sticky header; anchor links with scroll-margin-top so headings aren't hidden." },
      { step: "Pricing cards", detail: "Highlight one tier visually (scale/border) without color-only meaning." },
      { step: "Verify", detail: "Smooth scroll works; form validates; every section readable at 375px." },
    ],
    design: ["High contrast hero; generous section padding", "Feature icons consistent (Lucide or inline SVG)", "Pricing cards aligned baselines"],
    testing: ["All anchors scroll to correct sections", "CTA buttons all do something real", "Pricing cards stack cleanly on mobile"],
    accessibility: ["Section headings logical", "CTA contrast ≥ 4.5:1", "Featured pricing tier labelled with text"],
    submission: ["GitHub repo", "Live URL", "README clarifying all content is sample"],
    rubric: standardRubric(),
    extensions: ["FAQ accordion with aria-expanded", "Scroll-triggered reveal animations"],
  },
  {
    id: "portfolio", title: "Personal Portfolio", level: "Advanced", hours: 16, emoji: "💼",
    objective: "Your professional flagship: responsive, accessible, deployed, documented.",
    problem: "Every internship and placement application asks for 'links to your work' — this site IS that answer, and it demonstrates every skill from the curriculum.",
    outcomes: ["Full project lifecycle solo", "Case-study writing for projects", "Production deployment + documentation"],
    tech: ["HTML5", "CSS3", "JavaScript", "Git/GitHub", "Deployment"],
    features: ["Hero with professional intro + photo", "About with journey story", "Skills presented honestly", "3–4 project cards with live + source links", "Contact section with working links", "Dark/light theme toggle (persisted)", "Fully responsive + keyboard navigable"],
    prerequisites: ["All core modules", "At least two prior projects deployed"],
    structure: `portfolio/
├── index.html
├── css/style.css
├── js/main.js
├── images/
└── README.md`,
    plan: [
      { step: "Audit your work", detail: "Pick 3–4 projects; ensure each has a live URL and repo; note YOUR specific contributions." },
      { step: "Wireframe", detail: "Sketch all sections at phone and desktop widths; choose palette + type scale." },
      { step: "Build", detail: "Semantic structure → tokens → sections → theme toggle (localStorage) → polish." },
      { step: "Write case studies", detail: "Per project: problem, approach, stack, result, links. Honest and specific." },
      { step: "Ship", detail: "Deploy; test on real devices; README; commit history clean and meaningful." },
    ],
    design: ["Your personal brand: 2 colors + neutral, one type pairing", "Consistent card component reused everywhere", "Theme toggle respects prefers-color-scheme initially"],
    testing: ["Theme persists across reloads", "Zero horizontal scroll at 320px", "All project links resolve", "Lighthouse a11y ≥ 90 (if available)"],
    accessibility: ["Skip-to-content link", "Full keyboard pass", "Contrast in BOTH themes ≥ 4.5:1"],
    submission: ["GitHub repo", "Live URL", "README + resume link"],
    rubric: standardRubric(),
    extensions: ["Print-friendly CV page", "Project detail subpages"],
  },
  {
    id: "business-site", title: "Business Website", level: "Advanced", hours: 16, emoji: "🏢",
    objective: "A professional multi-page site for a real or realistic small business.",
    problem: "Small businesses need credibility online: services, proof, and enquiry paths — spread across well-organised pages.",
    outcomes: ["Client-style requirements handling", "Reusable component thinking in vanilla code", "SEO basics: titles, meta, structure"],
    tech: ["HTML5", "CSS3", "JavaScript", "Flexbox", "Grid", "SEO basics"],
    features: ["5 pages: Home, Services, About, Testimonials, Contact", "Service cards with consistent structure", "Contact/enquiry form with validation", "Unique title + meta description per page", "Responsive everything", "Consistent header/footer across pages"],
    prerequisites: ["Modules 2–12"],
    structure: `business-site/
├── index.html ├── services.html ├── about.html
├── testimonials.html ├── contact.html
├── css/ js/ images/`,
    plan: [
      { step: "Business brief", detail: "Write a 1-page brief: business, audience, 5 services, tone. All content derives from it." },
      { step: "Architecture", detail: "Plan nav, footer, shared CSS architecture (tokens, components, page tweaks)." },
      { step: "Build pages", detail: "Shared shell first; then each page; unique meta per page as you go." },
      { step: "Forms & polish", detail: "Enquiry form with accessible validation; consistent imagery; 404 page." },
      { step: "Ship", detail: "Deploy; cross-page QA at 3 widths; README as if for the client." },
    ],
    design: ["Trustworthy palette (navy/neutral + one accent)", "Service cards identical structure", "Photography consistent (or clearly placeholder)"],
    testing: ["Every page's unique title/description correct", "Form validates; 404 page works", "Cross-page nav consistent"],
    accessibility: ["Consistent landmarks across pages", "Testimonial quotes use blockquote+cite", "Focus order logical on every page"],
    submission: ["GitHub repo", "Live URL", "README framed as client handover doc"],
    rubric: standardRubric(),
    extensions: ["JSON-LD local business schema", "Google Maps embed"],
  },
  {
    id: "ngo-site", title: "NGO Website", level: "Advanced", hours: 16, emoji: "🤝",
    objective: "A mission-driven site for a non-profit: story, programs, and involvement paths.",
    problem: "An NGO must explain its mission quickly, show real impact, and convert visitors into volunteers or donors — with dignity and clarity.",
    outcomes: ["Storytelling structure", "Impact presentation without fabrication", "Multi-audience CTAs"],
    tech: ["HTML5", "CSS3", "JavaScript", "Accessibility focus"],
    features: ["Home: mission hero + impact summary (clearly sample data)", "Programs page (3+ programs)", "Get Involved: volunteer form + honest donation notes", "Gallery with meaningful alt text", "Impact stats section with sourced/labelled numbers", "Fully accessible: contrast, labels, keyboard"],
    prerequisites: ["Modules 2–12"],
    structure: `ngo-site/
├── index.html ├── programs.html ├── get-involved.html
├── css/ js/ images/`,
    plan: [
      { step: "Mission brief", detail: "Draft mission, 3 programs, sample impact numbers explicitly labelled as placeholders." },
      { step: "Story arc", detail: "Home tells: problem → approach → proof → action. Programs and Get Involved support it." },
      { step: "Build", detail: "Shared shell; program cards; volunteer form with accessible validation." },
      { step: "Accessibility deep-pass", detail: "Full audit: headings, alt, contrast, focus, form labels, link text." },
      { step: "Ship", detail: "Deploy; README documents placeholder data and how to replace it." },
    ],
    design: ["Calm, trustworthy palette; generous whitespace", "People-first imagery with dignity", "Impact numbers big, sourced, honest"],
    testing: ["Volunteer form full validation pass", "All CTAs lead somewhere real", "Sample-data labels present"],
    accessibility: ["WCAG AA contrast throughout", "Volunteer form fully labelled + error-announced", "Gallery alt text tells what matters"],
    submission: ["GitHub repo", "Live URL", "README noting all data is illustrative"],
    rubric: standardRubric(),
    extensions: ["Stories/testimonial carousel", "Newsletter signup state (localStorage)"],
  },
  {
    id: "startup-landing", title: "Startup Landing Page", level: "Advanced", hours: 14, emoji: "💡",
    objective: "A polished pitch-style landing page — as close to client work as year one gets.",
    problem: "A startup needs a page that earns attention in five seconds: clear promise, proof, and a signup that works.",
    outcomes: ["Professional polish level", "Animation with restraint", "Full deployment + iteration workflow"],
    tech: ["HTML5", "CSS3", "JavaScript", "Deployment", "Performance basics"],
    features: ["Hero with product visual + dual CTA", "Problem → solution narrative", "How-it-works (3 steps)", "Waitlist form with validation + persisted confirmation", "Micro-animations respecting reduced motion", "SEO meta + social preview tags", "Deployed with custom workflow"],
    prerequisites: ["All modules", "Product Landing Page recommended first"],
    structure: `startup-landing/
├── index.html
├── css/ js/ images/
└── README.md`,
    plan: [
      { step: "Positioning sprint", detail: "One sentence: for [audience], [product] does [value]. Everything on the page must serve it." },
      { step: "Copy first", detail: "Write ALL text before CSS — landing pages are copy-led designs." },
      { step: "Build narrative sections", detail: "Problem → solution → how → proof → waitlist; alternating tones." },
      { step: "Motion pass", detail: "Subtle reveals only; @media (prefers-reduced-motion) disables all of them." },
      { step: "Ship & iterate", detail: "Deploy; test on devices; iterate copy based on what's unclear." },
    ],
    design: ["Bold but readable hero; one accent used sparingly", "Typography does the heavy lifting", "Whitespace + hierarchy over decoration"],
    testing: ["Waitlist validates and persists confirmation", "Animations disabled under reduced motion", "Meta tags preview correctly (share debuggers)"],
    accessibility: ["Motion is additive, never required information", "Form fully accessible", "Contrast on accent buttons"],
    submission: ["GitHub repo", "Live URL", "README: positioning, features, limitations"],
    rubric: standardRubric(),
    extensions: ["Countdown timer", "A/B two hero headlines with localStorage"],
  },
];

export const getProject = (id: string) => PROJECTS.find((p) => p.id === id);
