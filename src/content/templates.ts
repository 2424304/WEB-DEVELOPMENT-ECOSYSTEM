import type { TemplateItem } from "./types";

const baseStructure = (name: string) => `${name}/
├── index.html
├── css/style.css
├── js/main.js
└── images/`;

export const TEMPLATES: TemplateItem[] = [
  {
    id: "tpl-portfolio", name: "Portfolio Website", purpose: "Present your projects, skills and contact in one professional page.", difficulty: "Intermediate",
    tech: ["HTML5", "CSS3", "Vanilla JS"],
    features: ["Sticky nav with smooth scroll", "Hero + about + skills + projects + contact", "Dark/light theme toggle (localStorage)", "Responsive project card grid", "Accessible focus states throughout"],
    structure: baseStructure("portfolio"),
    setup: ["Download/clone the template folder", "Open in VS Code with Live Server (or just open index.html)", "Replace [Your Name] and all bracketed placeholders", "Swap images/ with your own screenshots"],
    customization: ["Edit :root tokens to change the whole palette", "Project data lives in one array — add/remove freely", "Section order is semantic; reorder <section> blocks safely"],
    accessibility: ["Skip link included", "All interactive elements keyboard reachable", "Contrast verified for both themes"],
    responsive: ["Single column mobile → grid sections at 768px+", "Tested breakpoints: 375 / 768 / 1024 / 1280"],
    deployment: "Push to GitHub → Settings → Pages → main branch. See the Deployment module for Vercel/Netlify alternatives.",
    starter: { file: "index.html", code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>[Your Name] — Portfolio</title>
  <meta name="description" content="Portfolio of [Your Name], computer science student and web developer." />
  <link rel="stylesheet" href="css/style.css" />
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <nav aria-label="Primary">
      <a href="#about">About</a>
      <a href="#projects">Projects</a>
      <a href="#contact">Contact</a>
      <button id="theme-toggle" aria-label="Toggle dark mode">🌗</button>
    </nav>
  </header>
  <main id="main">
    <section class="hero">
      <h1>Hi, I'm [Your Name].</h1>
      <p>I build responsive, accessible websites.</p>
      <a class="btn" href="#projects">See my work</a>
    </section>
    <section id="about"><h2>About</h2><p>[2–3 honest sentences about you.]</p></section>
    <section id="projects"><h2>Projects</h2>
      <!-- Project cards: copy this <article> per project -->
      <article class="project-card">
        <h3>[Project Title]</h3>
        <p>[What it does · how you built it · your role]</p>
        <a href="[live-url]">Live</a> · <a href="[repo-url]">Source</a>
      </article>
    </section>
    <section id="contact"><h2>Contact</h2>
      <a href="mailto:you@example.com">you@example.com</a>
    </section>
  </main>
  <footer><p>© 2026 [Your Name]</p></footer>
  <script src="js/main.js"></script>
</body>
</html>` },
  },
  {
    id: "tpl-resume", name: "Resume Website", purpose: "A one-page web CV that downloads as a real resume too.", difficulty: "Beginner",
    tech: ["HTML5", "CSS3"],
    features: ["Two-column responsive layout", "Print stylesheet for clean PDF export", "Semantic timeline structure", "Contact bar with icon links"],
    structure: baseStructure("resume-site"),
    setup: ["Open index.html in a browser", "Replace every [bracket] with your details", "Drop your CV PDF into the root as resume.pdf", "Adjust :root accent color to your taste"],
    customization: ["Section blocks are independent — delete ones you don't need", "Timeline styling is in one .entry rule", "Print rules at the bottom of style.css"],
    accessibility: ["Real text everywhere (screen-reader friendly)", "Heading hierarchy h1 → h2 → h3", "Print view preserves all content"],
    responsive: ["Two columns ≥768px, single column below", "Contact bar wraps gracefully on small screens"],
    deployment: "GitHub Pages works perfectly; add the URL to your paper CV.",
    starter: { file: "index.html", code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>[Your Name] — Resume</title>
  <link rel="stylesheet" href="css/style.css" />
</head>
<body>
  <header>
    <h1>[Your Name]</h1>
    <p>[Role, e.g. Computer Science Student]</p>
    <p><a href="mailto:[email]">[email]</a> · <a href="tel:[phone]">[phone]</a> · <a href="[github]">GitHub</a></p>
  </header>
  <main>
    <section><h2>Education</h2>
      <article class="entry"><h3>[Degree], [University]</h3><p>[Years] · [key highlights]</p></article>
    </section>
    <section><h2>Skills</h2>
      <ul><li>HTML &amp; CSS</li><li>JavaScript — basics</li></ul>
    </section>
    <section><h2>Projects</h2>
      <article class="entry"><h3>[Project]</h3><p>[One-line description + link]</p></article>
    </section>
  </main>
  <footer><p><a href="resume.pdf" download>Download PDF resume</a></p></footer>
</body>
</html>` },
  },
  {
    id: "tpl-event", name: "Event Website", purpose: "Promote a college event with schedule, speakers and registration.", difficulty: "Intermediate",
    tech: ["HTML5", "CSS3", "Vanilla JS"],
    features: ["Countdown hero", "Schedule timeline", "Speaker cards", "Registration form with validation", "Venue section with map placeholder"],
    structure: baseStructure("event-site"),
    setup: ["Open index.html", "Set event name, date, venue in hero", "Edit the SCHEDULE array in js/main.js", "Point the form's action at your real handler or keep the honest demo mode"],
    customization: ["All event data in one JS array — no HTML edits needed for schedule", "Theme via :root tokens", "Sections are removable if not applicable"],
    accessibility: ["Form errors announced with role=alert", "Countdown has accessible text fallback", "Timeline readable as a list"],
    responsive: ["Timeline collapses to left-border list on mobile", "Speaker grid 3→2→1 columns"],
    deployment: "Any static host. Update event info by editing the data array and re-pushing.",
    starter: { file: "index.html", code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>[Event Name] — [Date]</title>
  <link rel="stylesheet" href="css/style.css" />
</head>
<body>
  <header class="hero">
    <h1>[Event Name]</h1>
    <p><time datetime="2026-03-15">15 March 2026</time> · [Venue]</p>
    <a class="btn" href="#register">Register</a>
  </main>
  </header>
  <main>
    <section><h2>Schedule</h2><ol id="schedule"></ol></section>
    <section id="register"><h2>Register</h2>
      <form id="reg" novalidate>
        <label for="name">Name</label>
        <input id="name" name="name" required />
        <label for="email">Email</label>
        <input id="email" name="email" type="email" required />
        <button type="submit">Register</button>
        <p id="msg" role="alert" hidden></p>
      </form>
    </section>
  </main>
  <script src="js/main.js"></script>
</body>
</html>` },
  },
  {
    id: "tpl-business", name: "Business Website", purpose: "A trustworthy multi-page site for a local business or service.", difficulty: "Advanced",
    tech: ["HTML5", "CSS3", "Vanilla JS", "SEO basics"],
    features: ["5-page architecture", "Services grid + about + testimonials", "Contact page with enquiry form", "Unique meta per page", "Consistent shared header/footer"],
    structure: `business-site/
├── index.html ├── services.html ├── about.html
├── testimonials.html ├── contact.html
├── css/ js/ images/`,
    setup: ["Clone the folder; open index.html", "Replace business name, services and testimonials", "Adjust meta title/description on EVERY page", "Wire the enquiry form to your backend or a form service"],
    customization: ["Shared header/footer: edit once, copy to all pages", "Services rendered from one data array", "Palette + type via :root tokens"],
    accessibility: ["Landmarks consistent across pages", "Testimonials use blockquote/cite", "Enquiry form fully labelled"],
    responsive: ["All pages verified at 375/768/1024/1280", "Service grid auto-fits via minmax"],
    deployment: "GitHub Pages/Vercel; remember relative paths when using a subpath host.",
    starter: { file: "index.html", code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>[Business Name] — [What you do] in [City]</title>
  <meta name="description" content="[One honest sentence about the business.]" />
  <link rel="stylesheet" href="css/style.css" />
</head>
<body>
  <header>
    <a class="brand" href="index.html">[Business Name]</a>
    <nav aria-label="Primary">
      <a href="services.html">Services</a>
      <a href="about.html">About</a>
      <a href="contact.html">Contact</a>
    </nav>
  </header>
  <main>
    <section class="hero"><h1>[Headline: the value you provide]</h1>
      <p>[Supporting sentence.] <a class="btn" href="contact.html">Get in touch</a></p></section>
    <section><h2>What we do</h2>
      <div class="services"><!-- service cards --></div></section>
  </main>
  <footer><p>© 2026 [Business Name]</p></footer>
</body>
</html>` },
  },
  {
    id: "tpl-startup", name: "Startup Landing Page", purpose: "A conversion-focused single page: promise → proof → waitlist.", difficulty: "Advanced",
    tech: ["HTML5", "CSS3", "Vanilla JS"],
    features: ["Hero with dual CTA", "Problem/solution narrative", "How-it-works steps", "Waitlist form with persisted confirmation", "Reduced-motion-aware animations"],
    structure: baseStructure("startup-landing"),
    setup: ["Open index.html", "Replace all copy — write it for YOUR product", "Point waitlist form at your backend or keep demo mode", "Add og: meta tags for social previews"],
    customization: ["Every section is copy-led: edit text first, layout second", "Step numbers auto-increment", "Motion: delete the reveal JS to disable entirely"],
    accessibility: ["Animations disabled under prefers-reduced-motion", "Waitlist form labelled + error-announced", "CTA contrast ≥ 4.5:1"],
    responsive: ["Hero stacks on mobile; steps become vertical timeline", "No horizontal scroll at 320px"],
    deployment: "Vercel/Netlify recommended (instant previews); GitHub Pages fine too.",
    starter: { file: "index.html", code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>[Product] — [Promise]</title>
  <meta property="og:title" content="[Product] — [Promise]" />
  <meta property="og:description" content="[One-sentence value claim.]" />
  <link rel="stylesheet" href="css/style.css" />
</head>
<body>
  <header><nav><a class="btn" href="#waitlist">Join waitlist</a></nav></header>
  <main>
    <section class="hero"><h1>[Bold promise headline]</h1>
      <p>[Subhead: who it's for and the outcome.]</p>
      <a class="btn primary" href="#waitlist">Get early access</a></section>
    <section><h2>The problem</h2><p>[Real pain point, one paragraph.]</p></section>
    <section><h2>How it works</h2>
      <ol><li>[Step 1]</li><li>[Step 2]</li><li>[Step 3]</li></ol></section>
    <section id="waitlist"><h2>Join the waitlist</h2>
      <form id="wl" novalidate>
        <label for="email">Email</label>
        <input id="email" type="email" required />
        <button type="submit">Request invite</button>
        <p id="msg" role="alert" hidden></p>
      </form></section>
  </main>
  <script src="js/main.js"></script>
</body>
</html>` },
  },
  {
    id: "tpl-society", name: "College Society Website", purpose: "Home for a student society: events, team, gallery and joining.", difficulty: "Intermediate",
    tech: ["HTML5", "CSS3", "Vanilla JS"],
    features: ["Upcoming events list with status badges", "Team grid with roles", "Photo gallery with alt text", "Join form (honest demo mode)", "Hamburger responsive nav"],
    structure: `society-site/
├── index.html ├── events.html ├── team.html ├── join.html
├── css/ js/ images/`,
    setup: ["Open index.html", "Fill society name, mission, events, team", "Replace gallery images with your own photos", "Set the join form's demo/real mode in js/main.js"],
    customization: ["Events + team render from data arrays", "Badges: upcoming/past computed from dates", "Gallery is plain semantic HTML — add/remove <figure>"],
    accessibility: ["Status uses text + color (never color alone)", "Team photos alt = member name", "Menu button carries aria-expanded"],
    responsive: ["All grids auto-fit; nav collapses below 768px", "Gallery 3→2→1"],
    deployment: "GitHub Pages — hand the URL to the society committee.",
    starter: { file: "index.html", code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>[Society Name] — [University]</title>
  <link rel="stylesheet" href="css/style.css" />
</head>
<body>
  <header>
    <button class="menu-btn" aria-expanded="false" aria-controls="nav">☰ Menu</button>
    <nav id="nav"><a href="index.html">Home</a><a href="events.html">Events</a>
      <a href="team.html">Team</a><a href="join.html">Join</a></nav>
  </header>
  <main>
    <section class="hero"><h1>[Society Name]</h1><p>[Mission sentence.]</p>
      <a class="btn" href="join.html">Join us</a></section>
    <section><h2>What we do</h2><p>[2–3 sentences.]</p></section>
  </main>
  <footer><p>© 2026 [Society Name]</p></footer>
  <script src="js/main.js"></script>
</body>
</html>` },
  },
  {
    id: "tpl-dept-event", name: "Department Event Page", purpose: "One-page site for a department fest/workshop with schedule + registration.", difficulty: "Beginner",
    tech: ["HTML5", "CSS3", "Vanilla JS"],
    features: ["Hero with date/venue", "Schedule + speakers sections", "Registration form with validation", "FAQ accordion (aria-correct)", "Print-friendly schedule"],
    structure: baseStructure("dept-event"),
    setup: ["Open index.html", "Fill fest name, dates, venue, schedule", "Choose demo or real registration mode", "Publish and share the URL with students"],
    customization: ["Schedule is a semantic <ol> — edit directly", "FAQ pairs use details/summary (native a11y)", "Palette via :root tokens"],
    accessibility: ["details/summary = keyboard-accessible by default", "Form errors announced", "Time elements use datetime attribute"],
    responsive: ["Single column mobile; two-column schedule ≥768px", "Sticky date badge on mobile"],
    deployment: "GitHub Pages is ideal for a short-lived event page.",
    starter: { file: "index.html", code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>[Fest Name] — Dept. of Computer Science</title>
  <link rel="stylesheet" href="css/style.css" />
</head>
<body>
  <header class="hero">
    <h1>[Fest Name]</h1>
    <p><time datetime="2026-04-10">10 April 2026</time> · [Venue]</p>
    <a class="btn" href="#register">Register free</a>
  </header>
  <main>
    <section><h2>Schedule</h2>
      <ol>
        <li><time datetime="09:30">09:30</time> — [Session] by [Speaker]</li>
        <li><time datetime="11:00">11:00</time> — [Session]</li>
      </ol></section>
    <section id="register"><h2>Register</h2>
      <form id="reg" novalidate>
        <label for="n">Name</label><input id="n" required />
        <label for="e">College email</label><input id="e" type="email" required />
        <button type="submit">Register</button>
        <p id="msg" role="alert" hidden></p>
      </form></section>
    <section><h2>FAQ</h2>
      <details><summary>Who can attend?</summary><p>[Answer]</p></details>
      <details><summary>Is there a fee?</summary><p>[Answer]</p></details></section>
  </main>
  <script src="js/main.js"></script>
</body>
</html>` },
  },
];

export const getTemplate = (id: string) => TEMPLATES.find((t) => t.id === id);
