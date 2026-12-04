import type { Module } from "../types";

export const modules123: Module[] = [
  {
    id: "web-fundamentals",
    number: 1,
    title: "Internet & Web Fundamentals",
    tagline: "Understand what the web actually is before you write a single line of code.",
    difficulty: "Beginner",
    hours: 6,
    icon: "Globe",
    objectives: [
      "Explain the difference between the Internet and the World Wide Web",
      "Describe client–server architecture in your own words",
      "Identify the parts of a URL and explain what DNS does",
      "Distinguish frontend from backend, and static from dynamic websites",
      "Trace the journey a browser takes to display a webpage",
    ],
    prerequisites: [],
    concepts: ["Internet vs WWW", "Client–server model", "Browsers & servers", "HTTP/HTTPS", "URLs & domains", "DNS", "Frontend vs backend", "Static vs dynamic", "How a page loads", "Hosting basics"],
    outcomes: ["You can explain to a friend how a website reaches their screen, and name every technology involved."],
    resources: [
      { label: "MDN — How the Web Works", url: "https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/How_the_Web_works" },
      { label: "web.dev — How browsers work", url: "https://web.dev/howbrowserswork/" },
    ],
    assessmentIds: ["quiz-fundamentals"],
    projectIds: [],
    nextModule: "html5",
    lessons: [
      {
        id: "wf-1", title: "What Are the Internet and the Web?", minutes: 25,
        blocks: [
          { type: "text", text: "People use the words **Internet** and **web** interchangeably, but they are different things. The **Internet** is the global network of physical cables, routers and devices that can pass data to each other. The **World Wide Web** is one service that runs on top of it — a collection of pages (websites) linked together and fetched using HTTP. Email and online games also use the Internet, but they are not the web." },
          { type: "text", text: "Think of the Internet as the roads of a city, and the web as the delivery service driving on those roads. Other services (like WhatsApp calls or YouTube live streams) are different delivery services using the same roads. This distinction matters because a *website* is just one way to use the Internet — and it is the one you will learn to build." },
          { type: "heading", text: "Why this matters to you" },
          { type: "text", text: "Every skill in this course — HTML, CSS, JavaScript, Git, deployment — exists to participate in this one flow: making useful pages available to other people through the web. When you understand the flow, debugging stops being magic. If a page does not load, you can ask *which step failed?* instead of guessing randomly." },
          { type: "terminology", terms: [
            { term: "Internet", def: "The global network of connected computers — the physical infrastructure." },
            { term: "World Wide Web", def: "A system of interlinked hypertext pages accessed via browsers using HTTP." },
            { term: "Website", def: "A collection of related web pages under one domain, e.g. dsvv.ac.in." },
            { term: "Web application", def: "A website you interact with like software — Gmail, YouTube Studio, Canva." },
            { term: "Bandwidth", def: "How much data can travel per second on a connection." },
          ] },
          { type: "infographic", id: "client-server", title: "Client–Server Architecture", caption: "Two programs, one conversation: your browser asks, a server answers." },
          { type: "heading", text: "How a browser loads a webpage" },
          { type: "text", text: "The request–response cycle above happens every time you open a page — usually within a few hundred milliseconds. Here is the same story as a step-by-step sequence you can memorise." },
          { type: "infographic", id: "web-page-load", title: "The Webpage Loading Journey", caption: "Six steps, less than a second. DNS → request → response → render." },
          { type: "tryit", title: "Watch a page load step by step", steps: [
            "Open any website in Chrome and press F12 (opens Developer Tools).",
            "Go to the Network tab, then reload the page (Ctrl+R).",
            "Watch the list: the first row is usually the HTML document, then CSS, JS and images.",
            "Each row is one HTTP request — exactly the flow in the diagram above.",
          ] },
          { type: "mistakes", items: [
            { wrong: "“The web and the Internet are the same thing.”", right: "The Internet is the network; the web is a service on it.", why: "Precise vocabulary helps you read documentation and debug correctly." },
            { wrong: "“Websites live on my computer.”", right: "Public websites live on servers that are always online.", why: "That is why hosting exists — see the Deployment module later." },
          ] },
          { type: "summary", points: [
            "Internet = the network; Web = the linked-pages service on it.",
            "Browsers are clients; they request; servers respond.",
            "Loading a page = DNS lookup → HTTP request → response → render.",
            "The Network tab in DevTools shows this cycle live.",
          ] },
          { type: "references", links: [
            { label: "MDN — How the Web Works", url: "https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/How_the_Web_works" },
            { label: "MDN — What is a web server?", url: "https://developer.mozilla.org/en-US/docs/Learn/Common_questions/Web_mechanics/What_is_a_web_server" },
          ], reviewed: "2025-01" },
        ],
      },
      {
        id: "wf-2", title: "URLs, Domains, DNS and HTTPS", minutes: 25,
        blocks: [
          { type: "text", text: "A **URL** (Uniform Resource Locator) is the exact address of one resource on the web — a page, an image, a file. Computers on a network identify each other with **IP addresses** (numbers like 103.21.244.17), but humans remember names. **DNS** (Domain Name System) is the directory that translates names into numbers, like a phone book for the Internet." },
          { type: "infographic", id: "url-anatomy", title: "Anatomy of a URL", caption: "Every URL has three readable parts: how to talk, where to go, what to get." },
          { type: "infographic", id: "dns-flow", title: "How DNS Resolves a Name", caption: "Before a single pixel loads, the name must become a number." },
          { type: "heading", text: "HTTP vs HTTPS" },
          { type: "text", text: "**HTTP** is the set of rules browsers and servers use to communicate. **HTTPS** is the same conversation, encrypted, so nobody between you and the server can read or tamper with the data. Any site asking for passwords, payments or personal details must use HTTPS — and today, all respectable sites do. As a developer you will want HTTPS on your deployed sites too; it is free with the services covered in the Deployment module." },
          { type: "infographic", id: "http-basics", title: "HTTP Requests, Responses & Status Codes", caption: "Every page visit is a formal request and a numbered answer." },
          { type: "table", headers: ["Status code", "Meaning", "When you'll see it"], rows: [
            ["200", "OK — success", "The page loaded normally"],
            ["301 / 302", "Redirect", "The address moved somewhere else"],
            ["404", "Not Found", "Typo in a URL, or a deleted page"],
            ["500", "Server Error", "Something broke on the server's side"],
          ] },
          { type: "callout", variant: "tip", title: "Debug with status codes", text: "When your deployed page shows a blank screen or a 404, the status code tells you *which side* failed: 404 usually means a wrong path or filename; 500 means the problem is on the server, not your HTML." },
          { type: "summary", points: [
            "URL = protocol + domain + path to a resource.",
            "DNS translates human names into IP numbers.",
            "HTTPS = encrypted HTTP; required for anything sensitive.",
            "Status codes (200, 404, 500) are your first debugging clue.",
          ] },
          { type: "references", links: [
            { label: "MDN — What is a URL?", url: "https://developer.mozilla.org/en-US/docs/Learn/Common_questions/Web_mechanics/What_is_a_URL" },
            { label: "MDN — What is a domain name?", url: "https://developer.mozilla.org/en-US/docs/Learn/Common_questions/Web_mechanics/What_is_a_domain_name" },
          ], reviewed: "2025-01" },
        ],
      },
      {
        id: "wf-3", title: "Frontend vs Backend, Static vs Dynamic", minutes: 20,
        blocks: [
          { type: "text", text: "Web development splits into two worlds. The **frontend** is everything that happens inside the user's browser — layout, colours, buttons, animations, form checks. The **backend** is everything that happens on a server — storing data, checking passwords, processing payments. This course is a frontend-first course: HTML, CSS, JavaScript, Git and deployment. Backend skills (Node.js, databases) are a later, separate journey." },
          { type: "infographic", id: "frontend-backend", title: "Frontend vs Backend", caption: "The browser world and the server world, and the HTTP bridge between them." },
          { type: "infographic", id: "static-dynamic", title: "Static vs Dynamic Websites", caption: "You will build static sites first — and that is the right order." },
          { type: "text", text: "A **static** website ships the same files to every visitor. It is fast, cheap to host, and perfect for portfolios, event pages, documentation and college clubs. A **dynamic** website generates pages per request using server code and databases — needed when each user sees their own data. Nearly everything you build in your first year is static, and that is not a limitation: professional portfolios, product pages and business sites are commonly static." },
          { type: "interview", questions: [
            { q: "What is the difference between the Internet and the WWW?", a: "The Internet is the global hardware network; the WWW is a hypertext service running on it, accessed over HTTP with browsers." },
            { q: "What happens when you type a URL and press Enter?", a: "DNS resolves the domain to an IP, the browser sends an HTTP request to that server, the server responds with files (HTML first, then CSS/JS/images), and the browser parses and renders them." },
            { q: "Why is HTTPS important?", a: "It encrypts the request/response so data cannot be read or altered in transit; it is essential for logins, payments, and is required by modern browsers for many APIs." },
          ] },
          { type: "summary", points: [
            "Frontend = browser-side (HTML/CSS/JS). Backend = server-side.",
            "Static = same files for everyone. Dynamic = generated per request.",
            "Your first-year projects are static — and deployable for free.",
          ] },
          { type: "references", links: [
            { label: "MDN — Client-server overview", url: "https://developer.mozilla.org/en-US/docs/Learn/Server-side/First_steps/Client-Server_overview" },
          ], reviewed: "2025-01" },
        ],
      },
    ],
  },
  {
    id: "html5",
    number: 2,
    title: "HTML5",
    tagline: "The skeleton of every website — learn to structure content the professional way.",
    difficulty: "Beginner",
    hours: 14,
    icon: "FileCode",
    objectives: [
      "Write a valid, complete HTML5 document from memory",
      "Use headings, paragraphs, links, images, lists and tables correctly",
      "Structure pages with semantic elements instead of div soup",
      "Build accessible forms with proper labels",
      "Add images with meaningful alt text and metadata with titles",
    ],
    prerequisites: ["web-fundamentals"],
    concepts: ["Document structure", "Elements & attributes", "Headings & paragraphs", "Links & images", "Lists & tables", "Semantic HTML", "Forms", "Audio & video", "Metadata", "Accessibility", "Common errors"],
    outcomes: ["You can hand-write a multi-section page — like a college event page — with correct semantics and accessibility."],
    resources: [
      { label: "MDN HTML basics", url: "https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/HTML_basics" },
      { label: "web.dev Learn HTML", url: "https://web.dev/learn/html" },
    ],
    assessmentIds: ["quiz-html"],
    projectIds: ["personal-intro", "resume-site", "book-movie-site"],
    nextModule: "css3",
    lessons: [
      {
        id: "html-1", title: "Your First HTML Document", minutes: 30,
        blocks: [
          { type: "text", text: "**HTML (HyperText Markup Language)** describes the *structure* of a page: this is a heading, this is a paragraph, this is an image. It is not a programming language — it has no loops or logic. It is a markup language: you wrap content in tags that tell the browser what each piece *is*. The browser reads your HTML and builds the page." },
          { type: "infographic", id: "html-anatomy", title: "HTML Document Anatomy", caption: "Every page you build follows this family-tree shape." },
          { type: "code", language: "html", caption: "index.html — the smallest complete page you will write in this course", code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>My First Page</title>
  </head>
  <body>
    <h1>Hello, WDLE!</h1>
    <p>I am learning web development at DSVV.</p>
  </body>
</html>` },
          { type: "text", text: "Line by line: `<!DOCTYPE html>` tells the browser this is modern HTML. `<html lang=\"en\">` wraps everything and declares the language (important for screen readers). `<head>` holds *information about* the page — the character set, the mobile viewport rule, and the tab title. `<body>` holds everything *visible*." },
          { type: "infographic", id: "html-elements", title: "The Four Parts of an Element", caption: "Opening tag + content + attributes + closing tag = one element." },
          { type: "heading", text: "Headings, paragraphs and text" },
          { type: "text", text: "Use `<h1>` to `<h6>` for headings — one `<h1>` per page, then descend in order without skipping levels. Screen readers and Google both use this hierarchy to understand your page. Paragraphs go in `<p>`. For emphasis use `<strong>` (important) and `<em>` (stress), not `<b>`/`<i>` — they carry *meaning*, not just looks." },
          { type: "code", language: "html", code: `<h1>Department of Computer Science</h1>
<h2>About the department</h2>
<p>The department offers <strong>BCA</strong> and <em>M.Sc.</em> programmes.</p>` },
          { type: "tryit", title: "Build and open your first page", steps: [
            "Create a folder `my-first-site`; inside it create `index.html` with the code above.",
            "Open the file in VS Code and double-click it (or drag it) into Chrome.",
            "Change the `<h1>` text and reload — see the page change.",
            "Look at the browser tab: the `<title>` is what appears there.",
          ], expected: "A white page with one big heading, one paragraph, and your title in the tab." },
          { type: "mistakes", items: [
            { wrong: "<H1>Hello</h1>", right: "<h1>Hello</h1>", why: "Tags are lowercase by convention; mixing case invites errors." },
            { wrong: "Forgetting the viewport meta tag", right: "Always include it in <head>", why: "Without it your page looks tiny and zoomed-out on phones, and media queries misbehave." },
            { wrong: "Using three <h1>s for three sections", right: "One <h1>, then <h2>/<h3> in order", why: "Skipping heading levels confuses screen readers and hurts SEO." },
          ] },
          { type: "summary", points: [
            "HTML = structure. Tags wrap content; attributes describe them.",
            "head = invisible info; body = visible content.",
            "One h1 per page; headings in logical order.",
            "Always start from the full document skeleton above.",
          ] },
          { type: "references", links: [
            { label: "MDN — Basic HTML text", url: "https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML/HTML_text_fundamentals" },
            { label: "web.dev — Learn HTML overview", url: "https://web.dev/learn/html/overview" },
          ], reviewed: "2025-01" },
        ],
      },
      {
        id: "html-2", title: "Links, Images, Lists & Tables", minutes: 35,
        blocks: [
          { type: "text", text: "Links and images are what make the web a *web* — pages connected to pages, pages carrying pictures. Lists organise content humans scan quickly, and tables show genuinely tabular data like timetables. These four tools cover most of the content in any beginner project." },
          { type: "heading", text: "Links: <a> and href" },
          { type: "code", language: "html", caption: "Three kinds of links you will use constantly", code: `<a href="https://www.dsvv.ac.in" target="_blank" rel="noopener">DSVV website</a>

<a href="about.html">About page (same site, relative path)</a>

<a href="#contact">Jump to contact section on this page</a>` },
          { type: "text", text: "A **relative path** (`about.html`) points inside your own project; an **absolute URL** points anywhere. In-page links (`#contact`) scroll to the element whose `id=\"contact\"`. `target=\"_blank\"` opens a new tab — always pair it with `rel=\"noopener\"` for security." },
          { type: "heading", text: "Images: <img> and alt" },
          { type: "code", language: "html", code: `<img src="images/campus.jpg" alt="Students walking between DSVV campus buildings" width="600" />` },
          { type: "text", text: "`<img>` is a **void element** — no closing tag, no content between tags. `src` is the path; `alt` is text describing the image for screen readers and for when the image fails to load. Good alt text describes *information the image carries*, not \"image of\" or \"picture\". If the image is purely decorative, use `alt=\"\"` (empty) so screen readers skip it." },
          { type: "callout", variant: "mistake", title: "The #1 broken-image cause", text: "src=\"Images/campus.jpg\" fails on servers when your folder is actually named images (lowercase). Local Windows/Mac machines forgive case; the web server does not. Always match case exactly." },
          { type: "heading", text: "Lists" },
          { type: "code", language: "html", code: `<ul>
  <li>HTML</li>
  <li>CSS</li>
  <li>JavaScript</li>
</ul>

<ol>
  <li>Download VS Code</li>
  <li>Create index.html</li>
  <li>Open it in a browser</li>
</ol>` },
          { type: "text", text: "`<ul>` is a bullet list; `<ol>` is a numbered list. Only `<li>` may be a direct child. Navigation menus, skill lists, feature lists — all are lists semantically." },
          { type: "heading", text: "Tables (for data, never for layout)" },
          { type: "code", language: "html", code: `<table>
  <thead>
    <tr><th>Module</th><th>Hours</th></tr>
  </thead>
  <tbody>
    <tr><td>HTML5</td><td>14</td></tr>
    <tr><td>CSS3</td><td>16</td></tr>
  </tbody>
</table>` },
          { type: "text", text: "Use `<th>` for header cells (it helps screen readers announce column names). Never use tables to position content — that is a 2005 habit; CSS layout tools (Flexbox/Grid) do that job now." },
          { type: "tryit", title: "Add a links + images + list section", steps: [
            "In your `my-first-site` folder, create an `images` subfolder and save any photo inside it as me.jpg.",
            "Add an <img> with a real alt description.",
            "Add a <ul> with three hobbies as <li> items.",
            "Add a link back to the DSVV homepage with target=\"_blank\" and rel=\"noopener\".",
          ], expected: "Your page shows the photo (alt text if missing), a bulleted hobby list, and a working external link." },
          { type: "summary", points: [
            "<a href> links; relative paths point inside your project.",
            "<img src alt> — alt text is not optional for meaningful images.",
            "<ul>/<ol> with <li> children for any list-like content.",
            "Tables are for data; layout belongs to CSS.",
          ] },
          { type: "references", links: [
            { label: "MDN — Images in HTML", url: "https://developer.mozilla.org/en-US/docs/Learn/HTML/Multimedia_and_embedding/Images_in_HTML" },
            { label: "MDN — Creating hyperlinks", url: "https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML/Creating_hyperlinks" },
          ], reviewed: "2025-01" },
        ],
      },
      {
        id: "html-3", title: "Semantic HTML & Page Structure", minutes: 30,
        blocks: [
          { type: "text", text: "A `<div>` means nothing — it is a blank box. **Semantic elements** are boxes with meaning: `<header>` is the page header, `<nav>` is the menu, `<main>` is the main content, `<article>` is a self-contained post, `<aside>` is related extras, `<footer>` is the footer. Using them makes your code readable, helps screen readers navigate, and improves how search engines read your page." },
          { type: "infographic", id: "semantic-layout", title: "The Semantic Page Blueprint", caption: "Almost every page you build fits this skeleton." },
          { type: "code", language: "html", caption: "A complete semantic page skeleton you will reuse in every project", code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>College Club — Home</title>
</head>
<body>
  <header>
    <h1>Code Club DSVV</h1>
    <nav>
      <a href="index.html">Home</a>
      <a href="events.html">Events</a>
      <a href="contact.html">Contact</a>
    </nav>
  </header>

  <main>
    <section>
      <h2>Upcoming events</h2>
      <article>
        <h3>Web Dev Bootcamp</h3>
        <p>A two-day hands-on bootcamp for first-year students.</p>
      </article>
    </section>
    <aside>
      <h2>Quick links</h2>
      <ul><li><a href="#">Registration form</a></li></ul>
    </aside>
  </main>

  <footer>
    <p>© 2026 Code Club, DSVV</p>
  </footer>
</body>
</html>` },
          { type: "callout", variant: "tip", title: "div is a last resort", text: "Reach for a semantic tag first. Use <div> only when you need a plain box purely for styling and no meaningful element fits. Ask: “what IS this content?” — the answer is usually header, nav, main, article, section, aside or footer." },
          { type: "heading", text: "Metadata: title, description and favicon" },
          { type: "code", language: "html", code: `<title>Code Club DSVV — Web Development for Students</title>
<meta name="description" content="Weekly web development workshops for DSVV students." />
<link rel="icon" href="images/favicon.png" />` },
          { type: "text", text: "`<title>` appears in the browser tab and in Google results; `<meta name=\"description\">` is the snippet under results. Titles should be unique per page and descriptive — \"Home\" is a wasted title. These small tags are your first SEO habit." },
          { type: "mistakes", items: [
            { wrong: "<div class=\"header\">…</div>", right: "<header>…</header>", why: "Semantic tags carry meaning for assistive tech and search engines; a class name carries meaning only for you." },
            { wrong: " Putting <nav> around every list of links inside <main>", right: "One primary <nav> (a second is allowed only if labelled with aria-label)", why: "Screen-reader users jump to nav landmarks; duplicate unlabeled navs waste their time." },
          ] },
          { type: "summary", points: [
            "Semantic tags name their content: header, nav, main, article, aside, footer.",
            "One <main> per page; <div> only when nothing semantic fits.",
            "Unique, descriptive <title> and <meta description> on every page.",
            "Semantic HTML = free accessibility and SEO improvements.",
          ] },
          { type: "references", links: [
            { label: "MDN — Document and website structure", url: "https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML/Document_and_website_structure" },
            { label: "web.dev — Semantic HTML", url: "https://web.dev/learn/html/semantic-html" },
          ], reviewed: "2025-01" },
        ],
      },
      {
        id: "html-4", title: "Forms, Media & Accessibility", minutes: 35,
        blocks: [
          { type: "text", text: "Forms are how websites collect input — registrations, feedback, contact messages. Media tags bring audio and video into pages without plugins. Both need accessibility habits from day one, because a form a screen-reader user cannot complete is a broken form." },
          { type: "heading", text: "A complete, accessible form" },
          { type: "code", language: "html", caption: "Registration form pattern used in the Event Registration project", code: `<form action="/register" method="post">
  <p>
    <label for="name">Full name</label>
    <input type="text" id="name" name="name" required />
  </p>
  <p>
    <label for="email">Email</label>
    <input type="email" id="email" name="email" required />
  </p>
  <p>
    <label for="dept">Department</label>
    <select id="dept" name="dept">
      <option value="cs">Computer Science</option>
      <option value="mgmt">Management</option>
    </select>
  </p>
  <p>
    <label for="msg">Message</label>
    <textarea id="msg" name="msg" rows="4"></textarea>
  </p>
  <button type="submit">Register</button>
</form>` },
          { type: "text", text: "Three rules make this accessible: every input has a `<label for>` pointing at its `id`; every input has a `name` (without it the browser cannot send its data); and `type` matches the content (`email` shows a mobile email keyboard and blocks non-emails automatically). The `required` attribute gives free client-side validation — the browser refuses to submit empty fields." },
          { type: "table", headers: ["Input type", "Best for", "Browser behaviour"], rows: [
            ["text", "Names, single-line text", "Basic text keyboard"],
            ["email", "Email addresses", "Validates format, @ keyboard on mobile"],
            ["tel", "Phone numbers", "Number pad on mobile"],
            ["number", "Quantity, marks", "Arrow steppers, blocks letters"],
            ["date", "Deadlines, birthdays", "Native date picker"],
            ["password", "Passwords", "Masked characters"],
          ] },
          { type: "heading", text: "Audio and video" },
          { type: "code", language: "html", code: `<video src="media/clip.mp4" controls width="480"></video>

<audio src="media/talk.mp3" controls></audio>` },
          { type: "text", text: "The `controls` attribute shows play/pause UI. Provide your own files or royalty-free media; not every browser plays every format, so MP4 with H.264 is the safe video default. Add `muted` + `autoplay` together if a background video must start without user action (browsers block unmuted autoplay)." },
          { type: "callout", variant: "warning", title: "Frontend validation is not security", text: "The browser's `required`, `type=email` etc. are conveniences for honest users. Anyone can open DevTools and bypass them. Real validation must happen again on a server — covered properly in the Forms & Validation module." },
          { type: "summary", points: [
            "label[for] + input[id] pairs are the #1 accessibility habit.",
            "name attributes are required for submission; type gives free validation.",
            "Use the right input type for better mobile keyboards.",
            "<video>/<audio> with controls need no plugins.",
          ] },
          { type: "references", links: [
            { label: "MDN — Web forms basics", url: "https://developer.mozilla.org/en-US/docs/Learn/Forms" },
            { label: "MDN — HTML video and audio", url: "https://developer.mozilla.org/en-US/docs/Learn/HTML/Multimedia_and_embedding/Video_and_audio_content" },
          ], reviewed: "2025-01" },
        ],
      },
    ],
  },
  {
    id: "css3",
    number: 3,
    title: "CSS3",
    tagline: "Turn plain structure into a designed experience — colours, spacing, typography, layout.",
    difficulty: "Beginner",
    hours: 16,
    icon: "Palette",
    objectives: [
      "Apply CSS with external stylesheets using selectors",
      "Explain and use the box model in every layout decision",
      "Use units (px, %, rem, em) appropriately",
      "Control positioning and display for common UI patterns",
      "Organise CSS so it stays maintainable as projects grow",
    ],
    prerequisites: ["html5"],
    concepts: ["Adding CSS", "Selectors", "Colors & typography", "Backgrounds & borders", "Box model", "Margin & padding", "Display", "Positioning", "Units", "Specificity & inheritance", "Pseudo-classes", "Organization"],
    outcomes: ["You can style a semantic HTML page into a clean, modern design without copying CSS you don't understand."],
    resources: [
      { label: "MDN CSS basics", url: "https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/CSS_basics" },
      { label: "web.dev Learn CSS", url: "https://web.dev/learn/css" },
    ],
    assessmentIds: ["quiz-css"],
    projectIds: ["personal-intro", "resume-site", "book-movie-site", "restaurant-site"],
    nextModule: "responsive",
    lessons: [
      {
        id: "css-1", title: "Selectors, Colors & Typography", minutes: 35,
        blocks: [
          { type: "text", text: "**CSS (Cascading Style Sheets)** describes how HTML should *look*. A CSS file is a list of rules; each rule selects elements and declares properties for them. The selector decides *what* gets styled; the declarations decide *how*." },
          { type: "code", language: "css", caption: "style.css — one rule, three declarations", code: `h1 {
  color: #1d4ed8;
  font-size: 2rem;
  font-family: Georgia, serif;
}` },
          { type: "infographic", id: "css-cascade", title: "Three Ways to Add CSS — and the Cascade", caption: "External stylesheets are the professional default." },
          { type: "code", language: "html", caption: "Connecting the stylesheet (in <head>)", code: `<link rel="stylesheet" href="style.css" />` },
          { type: "heading", text: "The selector family you need first" },
          { type: "table", headers: ["Selector", "Matches", "Example"], rows: [
            ["element", "All elements of that type", "p { }"],
            [".class", "Elements with that class", ".card { }"],
            ["#id", "The one element with that id", "#top { }"],
            ["A B", "B inside A (descendant)", "nav a { }"],
            ["A, B", "A and B (group)", "h1, h2 { }"],
            [":hover", "When pointed at (pseudo-class)", "a:hover { }"],
          ] },
          { type: "text", text: "**Classes are your everyday tool**: you design reusable styles (`.card`, `.btn-primary`) and apply them in HTML with `class=\"card\"`. IDs are for unique elements (one per page) and in-page links. Prefer classes for styling — IDs are too specific and create fights you do not need." },
          { type: "infographic", id: "css-specificity", title: "The Specificity Ladder", caption: "When two rules fight, the more specific one wins." },
          { type: "heading", text: "Colour and typography" },
          { type: "code", language: "css", code: `:root {
  --brand: #2563eb;
  --ink: #0b1f3a;
  --paper: #f8fafc;
}

body {
  background: var(--paper);
  color: var(--ink);
  font-family: system-ui, sans-serif;
  line-height: 1.6;
}

h1, h2 { color: var(--brand); }` },
          { type: "text", text: "**CSS variables** (`--name`) store design decisions once and reuse them everywhere — the foundation of the design-token system this very platform uses. `system-ui` matches the user's device font: fast and native-feeling. `line-height: 1.6` is a readable default for body text; headings use larger, bolder values." },
          { type: "tryit", title: "Style your first page", steps: [
            "Open your my-first-site project; create style.css and link it.",
            "Copy the :root + body rules above and reload.",
            "Add a .highlight class with background: #fef3c7 and apply it to one paragraph.",
            "Change --brand to #06b6d4 and watch every usage update.",
          ], expected: "A soft background, dark readable text, blue headings — with one variable controlling all brand colour." },
          { type: "summary", points: [
            "CSS rule = selector + declarations.",
            "External stylesheet via <link> is the professional default.",
            "Classes for reusable styles; CSS variables for design tokens.",
            "Specificity: element < class < id < inline.",
          ] },
          { type: "references", links: [
            { label: "MDN — CSS selectors", url: "https://developer.mozilla.org/en-US/docs/Learn/CSS/Building_blocks/Selectors" },
            { label: "MDN — Handling conflicts (cascade)", url: "https://developer.mozilla.org/en-US/docs/Learn/CSS/Building_blocks/Cascade_and_inheritance" },
          ], reviewed: "2025-01" },
        ],
      },
      {
        id: "css-2", title: "The Box Model, Units & Spacing", minutes: 35,
        blocks: [
          { type: "text", text: "Every element on a page is a rectangle, and every rectangle is four nested layers: the **content**, its **padding**, the **border**, and the **margin** outside. Master this one picture and 80% of \"why is there a weird gap?\" mysteries disappear." },
          { type: "infographic", id: "box-model", title: "The Box Model", caption: "Content → padding → border → margin. Learn the luggage analogy once, use it forever." },
          { type: "code", language: "css", caption: "The reset you should start every project with", code: `*, *::before, *::after {
  box-sizing: border-box;
}

body {
  margin: 0;
}` },
          { type: "text", text: "`box-sizing: border-box` changes width calculations so `width: 300px` means the *whole box* including padding and border — the sane behaviour everyone uses. The `body { margin: 0 }` line removes the browser's default page gap. Without these two rules, layouts surprise you." },
          { type: "heading", text: "Units: when to use which" },
          { type: "table", headers: ["Unit", "Means", "Use for"], rows: [
            ["px", "Fixed pixels", "Borders, precise small details"],
            ["%", "Percent of the parent", "Fluid widths inside layouts"],
            ["rem", "× root font size (usually 16px)", "Font sizes, spacing that should scale"],
            ["em", "× the element's own font size", "Component-internal spacing"],
            ["vh / vw", "1% of viewport height / width", "Full-screen hero sections"],
          ] },
          { type: "text", text: "A practical beginner rule: **borders and 1px details in px; text in rem; spacing in rem; container widths in % or max-width in rem**. Because rem scales with the user's chosen font size, your design respects accessibility preferences automatically." },
          { type: "code", language: "css", code: `.card {
  max-width: 24rem;        /* ~384px, scales with user font size */
  padding: 1.5rem;         /* inner breathing room */
  border: 1px solid #e2e8f0;
  border-radius: 0.75rem;  /* rounded corners */
  margin: 0 auto;          /* centers horizontally */
}` },
          { type: "callout", variant: "tip", title: "Margin vs padding in one line", text: "Padding pushes content away from the element's own edge (inside the box); margin pushes neighbouring boxes away (outside the box). Padding shows the background; margin never does." },
          { type: "summary", points: [
            "Every element = content + padding + border + margin.",
            "Start every project with box-sizing: border-box + margin: 0.",
            "rem for text/spacing; px for hairlines; % for fluid widths.",
            "margin: 0 auto centers a block element.",
          ] },
          { type: "references", links: [
            { label: "MDN — The box model", url: "https://developer.mozilla.org/en-US/docs/Learn/CSS/Building_blocks/The_box_model" },
            { label: "MDN — CSS values and units", url: "https://developer.mozilla.org/en-US/docs/Learn/CSS/Building_blocks/Values_and_units" },
          ], reviewed: "2025-01" },
        ],
      },
      {
        id: "css-3", title: "Display, Positioning & Pseudo-classes", minutes: 35,
        blocks: [
          { type: "text", text: "Two properties decide how elements behave in the flow of the page: **display** (what kind of box is it?) and **position** (where does it sit?). Together with pseudo-classes for interactive states, they cover nearly everything before you reach Flexbox and Grid." },
          { type: "heading", text: "display: the box's nature" },
          { type: "table", headers: ["Value", "Behaviour", "Typical use"], rows: [
            ["block", "Full width, starts a new line", "Sections, paragraphs, divs"],
            ["inline", "Flows within text, no width/height", "Links, <strong>, <em>"],
            ["inline-block", "Flows inline but accepts size", "Badges, small buttons"],
            ["none", "Removed from the page entirely", "Toggling visibility with JS"],
          ] },
          { type: "heading", text: "position: breaking out of the flow" },
          { type: "code", language: "css", code: `.site-header {
  position: sticky;   /* stays visible when scrolling */
  top: 0;
  background: #fff;
  z-index: 10;
}

.badge {
  position: absolute;  /* placed relative to nearest positioned ancestor */
  top: -8px;
  right: -8px;
}

.hero {
  position: relative;  /* the anchor for absolute children */
}` },
          { type: "text", text: "`static` is the default (normal flow). `relative` keeps the spot but allows offsets and becomes the reference for absolute children. `absolute` removes the element from flow and pins it to the nearest positioned ancestor. `fixed` pins to the browser window; `sticky` is a scroll-aware hybrid — the modern choice for headers." },
          { type: "heading", text: "Interactive states with pseudo-classes" },
          { type: "code", language: "css", code: `.btn { background: #2563eb; color: #fff; }
.btn:hover  { background: #1d4ed8; }   /* mouse over */
.btn:focus-visible { outline: 3px solid #93c5fd; }  /* keyboard users */
a:visited   { color: #6d28d9; }        /* already-seen link */` },
          { type: "text", text: "`:hover` gives mouse feedback; `:focus-visible` gives keyboard users a clear indicator — keep it, never `outline: none` without a replacement. These states are how a static page starts feeling alive before JavaScript enters." },
          { type: "callout", variant: "mistake", title: "The z-index trap", text: "position/z-index only work together: z-index has no effect on statically positioned elements. If z-index seems ignored, check that the element (or its ancestor for absolute) actually has a position other than static." },
          { type: "summary", points: [
            "display decides the box type; position decides placement.",
            "sticky for headers, relative+absolute for badges/overlays.",
            ":hover and :focus-visible make interfaces feel responsive.",
            "z-index needs a non-static position to apply.",
          ] },
          { type: "references", links: [
            { label: "MDN — Display", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/display" },
            { label: "MDN — Position", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/position" },
          ], reviewed: "2025-01" },
        ],
      },
    ],
  },
];
