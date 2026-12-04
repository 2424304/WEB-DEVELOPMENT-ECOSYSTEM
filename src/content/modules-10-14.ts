import type { Module } from "../types";

export const modules1014: Module[] = [
  {
    id: "git",
    number: 10,
    title: "Git",
    tagline: "Version control — a time machine and safety net for every project you build.",
    difficulty: "Beginner",
    hours: 6,
    icon: "GitBranch",
    objectives: [
      "Explain why version control matters and how Git thinks",
      "Install and configure Git with your name and email",
      "Track work through working directory → staging → commits",
      "Use status, add, commit, log, branch and switch daily",
      "Create branches to develop features without breaking main",
    ],
    prerequisites: [],
    concepts: ["Version control concepts", "Installation & config", "Repositories", "Three areas", "status/add/commit/log", "Branches", "switch", "Safe beginner workflows"],
    outcomes: ["You can record project history confidently and experiment safely on branches."],
    resources: [
      { label: "Pro Git book (official, free)", url: "https://git-scm.com/book/en/v2" },
      { label: "Git documentation", url: "https://git-scm.com/docs" },
    ],
    assessmentIds: ["quiz-git"],
    projectIds: ["portfolio", "business-site", "ngo-site"],
    nextModule: "github",
    lessons: [
      {
        id: "git-1", title: "Why Git & How It Thinks", minutes: 30,
        blocks: [
          { type: "text", text: "Have you ever saved `index.html`, `index-final.html`, `index-FINAL-v2.html`? **Version control** solves exactly that chaos. **Git** records snapshots (commits) of your project so you can look back, undo mistakes, and collaborate without overwriting each other. It runs on your computer — no internet needed — and GitHub (next module) is where that history gets backed up online." },
          { type: "heading", text: "Install and configure once" },
          { type: "code", language: "bash", caption: "Windows: git-scm.com installer → Next through defaults. Verify in any terminal:", code: `git --version

git config --global user.name "Asha Verma"
git config --global user.email "asha@example.com"
git config --global init.defaultBranch main` },
          { type: "text", text: "Your name and email are stamped into every commit you make — on team projects this is how work is attributed. `init.defaultBranch main` follows the modern default branch name." },
          { type: "infographic", id: "git-areas", title: "Git's Three Areas + GitHub", caption: "Your files travel: edit → git add → git commit → git push. Git status tells you where everything stands." },
          { type: "heading", text: "Your first repository" },
          { type: "code", language: "bash", code: `cd my-first-site
git init                 # start tracking this folder
git status               # untracked files shown in red
git add index.html       # stage one file (or: git add . for all)
git status               # staged files shown in green
git commit -m "Add first page with heading and paragraph"
git log --oneline        # your history, newest first` },
          { type: "text", text: "The three-area picture is the mental model: edits in the **working directory** are invisible to history until you **stage** them (`git add`) and **commit** them (a permanent snapshot with a message). `git status` is your always-safe command — it changes nothing, only reports. When confused, run `git status` first." },
          { type: "callout", variant: "tip", title: "Commit messages that help future-you", text: "Write messages that finish the sentence “If applied, this commit will…”. Good: “Add contact form validation”, “Fix broken image path on events page”. Bad: “update”, “changes”, “asdf”. In six weeks, good messages are the only notes you will have." },
          { type: "summary", points: [
            "Git = local snapshots; GitHub = cloud backup of that history.",
            "Flow: edit → git add (stage) → git commit (snapshot).",
            "git status is the safe, always-helpful command.",
            "Messages describe what changed and why, briefly.",
          ] },
          { type: "references", links: [
            { label: "Git — Book ch.1 Getting started", url: "https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control" },
          ], reviewed: "2025-01" },
        ],
      },
      {
        id: "git-2", title: "Branches & Safe Workflows", minutes: 30,
        blocks: [
          { type: "text", text: "A **branch** is a parallel timeline. `main` holds your stable, working project; feature branches hold experiments. When the experiment works, you merge it back. Nothing on main ever breaks while you explore — that is the entire point." },
          { type: "infographic", id: "git-branch", title: "How Branching Works", caption: "Branch out, commit freely, merge back when it works." },
          { type: "code", language: "bash", code: `git branch                       # list branches (* marks current)
git switch -c dark-mode          # create + switch to a new branch
# ...make changes, add, commit as usual...
git switch main                  # back to stable — your experiment vanished from view, not lost
git switch dark-mode             # and back again
git merge dark-mode              # on main: bring the feature in
git branch -d dark-mode          # clean up the merged branch` },
          { type: "text", text: "A beginner-safe workflow for every project: 1) commit early and often on your branch; 2) one idea per branch (a branch named `dark-mode` should only do dark mode); 3) merge only when the feature works; 4) never commit files with passwords or personal data." },
          { type: "heading", text: "The .gitignore file" },
          { type: "code", language: "bash", caption: ".gitignore — patterns Git should never track", code: `node_modules/
.DS_Store
.env
*.log` },
          { type: "text", text: "Some files never belong in history: dependencies (`node_modules/`, re-installable via npm), machine files, `.env` secrets, logs. Adding them to `.gitignore` keeps repositories small and safe. Create it in your project root before your first commit." },
          { type: "mistakes", items: [
            { wrong: "Committing node_modules to the repo", right: "Add node_modules/ to .gitignore", why: "Thousands of files bloat history; anyone can rebuild them from package.json." },
            { wrong: "One giant commit at project end: “finished everything”", right: "Small commits per feature/fix", why: "Small commits are reviewable, revertable, and tell a story." },
          ] },
          { type: "summary", points: [
            "Branch = safe parallel timeline; merge when it works.",
            "switch -c creates; switch moves; merge combines; -d cleans up.",
            ".gitignore keeps dependencies, secrets and junk out of history.",
            "Commit small, commit often, one idea per commit.",
          ] },
          { type: "references", links: [
            { label: "Git — Book ch.2 Basics", url: "https://git-scm.com/book/en/v2/Git-Basics-Getting-a-Git-Repository" },
          ], reviewed: "2025-01" },
        ],
      },
    ],
  },
  {
    id: "github",
    number: 11,
    title: "GitHub",
    tagline: "Put your work online — backup, portfolio, and the door to collaboration.",
    difficulty: "Beginner",
    hours: 5,
    icon: "Github",
    objectives: [
      "Create a GitHub account and understand public vs private repositories",
      "Connect a local repository to a remote and push",
      "Clone existing projects and pull updates",
      "Open and review pull requests; handle simple conflicts",
      "Write a README that makes your project understandable",
    ],
    prerequisites: ["git"],
    concepts: ["Account & repositories", "remote add origin", "push & pull", "clone", "Pull requests", "Merge conflicts", "README", "Public vs private"],
    outcomes: ["Your projects live on GitHub with clear READMEs — visible to evaluators and future employers."],
    resources: [
      { label: "GitHub Docs — Get started", url: "https://docs.github.com/en/get-started" },
      { label: "GitHub Skills (interactive)", url: "https://skills.github.com" },
    ],
    assessmentIds: ["quiz-github"],
    projectIds: ["portfolio", "ngo-site", "startup-landing"],
    nextModule: "deployment",
    lessons: [
      {
        id: "gh-1", title: "Remotes: Push, Pull, Clone", minutes: 30,
        blocks: [
          { type: "text", text: "**GitHub** hosts your Git repositories in the cloud. Beyond backup, it is the portfolio employers actually read and the collaboration space for teams. A repository on GitHub is called a **remote**; your machine's copy is local; the conversation between them is push and pull." },
          { type: "code", language: "bash", caption: "Connect an existing local project (after creating an empty repo on github.com)", code: `git remote add origin https://github.com/<username>/my-first-site.git
git remote -v                 # confirm the connection
git push -u origin main       # first push; -u remembers the pairing
git push                      # every later save-to-cloud` },
          { type: "infographic", id: "git-areas", title: "The Full Round Trip", caption: "add → commit live locally; push sends to GitHub; pull brings others' work down." },
          { type: "text", text: "**Public** repositories are visible to everyone — right choice for portfolios and course projects. **Private** ones are visible only to you and people you invite — right for anything unpublished or sensitive. You can flip visibility later in settings." },
          { type: "code", language: "bash", caption: "Getting other people's work", code: `git clone https://github.com/<username>/project.git   # download a full copy
git pull                                              # fetch + merge latest changes` },
          { type: "heading", text: "Pull requests and conflicts" },
          { type: "text", text: "On GitHub, a **pull request (PR)** proposes merging one branch into another and shows the exact differences — the standard way teams review work, even solo students doing it for practice. A **merge conflict** happens when two branches edit the same lines differently; Git marks the file with `<<<<<<<`, `=======`, `>>>>>>>` and asks you to choose. Edit the file to the version you want, `git add`, and commit. Conflicts are normal, not failures — slow down and read the markers." },
          { type: "callout", variant: "warning", title: "Never commit secrets", text: "Once pushed to a public repo, consider any password/API key public forever (history keeps it). Use .env + .gitignore, and rotate any key you accidentally push." },
          { type: "summary", points: [
            "remote add origin links local ↔ GitHub; push uploads, pull downloads.",
            "Public repos = portfolio; private = sensitive work.",
            "PRs are review proposals; conflicts are normal and readable.",
            "README is your project's front door — write it for strangers.",
          ] },
          { type: "references", links: [
            { label: "GitHub Docs — About remote repositories", url: "https://docs.github.com/en/get-started/getting-started-with-git/about-remote-repositories" },
          ], reviewed: "2025-01" },
        ],
      },
    ],
  },
  {
    id: "deployment",
    number: 12,
    title: "Website Deployment",
    tagline: "Ship it — from files on your laptop to a real URL anyone can visit.",
    difficulty: "Intermediate",
    hours: 8,
    icon: "Rocket",
    objectives: [
      "Explain how local, Git, and production copies relate",
      "Deploy a static site with GitHub Pages",
      "Connect a repo to Vercel or Netlify for automatic deployments",
      "Understand domains, DNS records and HTTPS at a beginner level",
      "Verify a deployment and troubleshoot common failures",
    ],
    prerequisites: ["github"],
    concepts: ["Local vs production", "Build commands", "GitHub Pages", "Vercel", "Netlify", "Environment variables", "Custom domains", "DNS records", "HTTPS", "Deployment verification"],
    outcomes: ["Every project you finish from now on can be deployed — a shareable URL for your CV."],
    resources: [
      { label: "GitHub Pages docs", url: "https://docs.github.com/en/pages" },
      { label: "Vercel documentation", url: "https://vercel.com/docs" },
      { label: "Netlify docs", url: "https://docs.netlify.com" },
    ],
    assessmentIds: ["quiz-deployment"],
    projectIds: ["portfolio", "business-site", "startup-landing"],
    nextModule: "portfolio",
    lessons: [
      {
        id: "dep-1", title: "The Deployment Pipeline", minutes: 30,
        blocks: [
          { type: "text", text: "A website is *deployed* when its files are copied to a server that answers public requests. Until then, your work only exists on your machine. The modern beginner pipeline is beautifully simple: push code to GitHub, connect the repo to a hosting platform, and every push deploys automatically." },
          { type: "infographic", id: "deploy-pipeline", title: "From Code to Live URL", caption: "Connect once — then every git push updates the live site." },
          { type: "heading", text: "GitHub Pages — your first deploy" },
          { type: "list", ordered: true, items: [
            "Push your static site (HTML/CSS/JS at the repo root) to GitHub.",
            "Repo → Settings → Pages → Source: 'Deploy from a branch'.",
            "Choose branch `main`, folder `/ (root)`, Save.",
            "Wait ~1 minute; the URL appears: https://username.github.io/repo-name/",
            "Every future push to main redeploys automatically.",
          ] },
          { type: "callout", variant: "mistake", title: "The classic GitHub Pages bug", text: "Pages serves your site UNDER a subpath (/repo-name/). Absolute paths like /images/me.jpg therefore 404. Use relative paths (images/me.jpg) in HTML/CSS, and check image case-sensitivity exactly." },
          { type: "heading", text: "Vercel and Netlify" },
          { type: "text", text: "Both platforms connect to your GitHub account, detect the framework, build on their servers, and publish — with HTTPS included free. For plain HTML sites there is no build step; for React apps built with Vite they run `npm run build` and publish the `dist` folder. Platform interfaces and free-tier limits change over time, so follow each platform's current official guide — links are in this module's resources." },
          { type: "list", ordered: true, items: [
            "Sign up at the platform with your GitHub account.",
            "Import the repository (grant access when asked).",
            "Confirm the build settings it detects (framework, build command, output dir).",
            "Deploy — you get a temporary *.vercel.app / *.netlify.app URL.",
            "Test the live URL on your phone, not just your laptop.",
          ] },
          { type: "summary", points: [
            "Deploy = copy to a public server; GitHub Pages is the simplest start.",
            "Pages URLs include a subpath — use relative asset paths.",
            "Vercel/Netlify auto-deploy on every push; HTTPS is free.",
            "Verify deployments on a real phone before declaring done.",
          ] },
          { type: "references", links: [
            { label: "GitHub Pages — Quickstart", url: "https://docs.github.com/en/pages/quickstart" },
            { label: "Vercel — Deploy from Git", url: "https://vercel.com/docs/deployments/git" },
          ], reviewed: "2025-01" },
        ],
      },
      {
        id: "dep-2", title: "Domains, DNS & Troubleshooting", minutes: 25,
        blocks: [
          { type: "text", text: "A **domain** (dsvv.ac.in) is a registered name pointing at your hosting. Registration (via a registrar) and hosting (GitHub Pages, Vercel, Netlify) are separate services you connect with DNS records. Platform dashboards change; the DNS concepts below are stable." },
          { type: "table", headers: ["Record", "What it does", "Typical beginner use"], rows: [
            ["A", "Domain → IPv4 address", "Pointing to a server IP"],
            ["CNAME", "Subdomain → another name", "www → your github.io page"],
            ["TXT", "Verification text", "Proving domain ownership"],
            ["NS", "Which nameservers are authoritative", "Set by your registrar"],
          ] },
          { type: "infographic", id: "dns-flow", title: "DNS Refresher", caption: "Names resolve to numbers before anything loads — propagation can take minutes to 48 hours." },
          { type: "heading", text: "Deployment troubleshooting checklist" },
          { type: "table", headers: ["Symptom", "Likely cause", "Fix"], rows: [
            ["404 on the site", "Wrong branch/folder selected in Pages settings", "Check Settings → Pages source"],
            ["Images 404 live but fine locally", "Absolute paths or case mismatch", "Use relative paths; match case exactly"],
            ["Blank page after deploy (React)", "Build output folder wrong (dist vs build)", "Set publish directory per platform docs"],
            ["CSS missing live", "Stylesheet path typo or case mismatch", "Open DevTools Network tab, check the 404 row"],
            ["Custom domain not working", "DNS not propagated / wrong record", "Wait, then verify with dnschecker.org"],
          ] },
          { type: "callout", variant: "tip", title: "Update flow", text: "Fixed a bug? Commit → push → the platform rebuilds automatically. Watch the deploy log on the platform dashboard: green check = live, red X = read the error line — it names the file and problem 90% of the time." },
          { type: "summary", points: [
            "Domain registration ≠ hosting; DNS records connect them.",
            "CNAME for www subdomains; TXT for ownership checks.",
            "404s live = path/case problems; read the Network tab.",
            "Deploy logs tell you what failed — always check them.",
          ] },
          { type: "references", links: [
            { label: "MDN — What is a domain name", url: "https://developer.mozilla.org/en-US/docs/Learn/Common_questions/Web_mechanics/What_is_a_domain_name" },
          ], reviewed: "2025-01" },
        ],
      },
    ],
  },
  {
    id: "portfolio",
    number: 13,
    title: "Portfolio Development",
    tagline: "Your best project IS a project — present your work honestly and professionally.",
    difficulty: "Advanced",
    hours: 10,
    icon: "User",
    objectives: [
      "Plan portfolio content before writing any code",
      "Structure the five essential portfolio sections",
      "Present projects with honest, specific descriptions",
      "Apply responsive, accessible design as first-class requirements",
      "Deploy the portfolio and document it with a README",
    ],
    prerequisites: ["deployment"],
    concepts: ["Planning", "Project selection", "Hero & about", "Skills presentation", "Project cards", "Contact", "Accessibility", "Responsive", "README", "Honest representation"],
    outcomes: ["A deployed, responsive, accessible portfolio you can hand to anyone as your professional introduction."],
    resources: [
      { label: "web.dev — Learn accessibility", url: "https://web.dev/learn/accessibility" },
    ],
    assessmentIds: ["quiz-portfolio"],
    projectIds: ["portfolio"],
    nextModule: "react",
    lessons: [
      {
        id: "pf-1", title: "Planning & Building the Portfolio", minutes: 40,
        blocks: [
          { type: "text", text: "Your portfolio is the first serious site where *you* are the client. Plan on paper before opening an editor: who is it for (faculty evaluators, internship reviewers), what should they learn about you in 60 seconds, and which 3–4 projects prove it. Quality of presentation beats quantity of projects — three well-documented projects outweigh eight unfinished ones." },
          { type: "infographic", id: "portfolio-structure", title: "The Portfolio Blueprint", caption: "Five sections, one story, in scroll order." },
          { type: "code", language: "html", caption: "Project card pattern — the heart of the portfolio", code: `<article class="project-card">
  <img src="images/restaurant-site.png" alt="Screenshot of the Spice Garden restaurant website homepage" />
  <div class="card-body">
    <h3>Restaurant Website</h3>
    <p>A responsive 5-page site with menu, gallery and table-booking form.
       Built with semantic HTML, Flexbox/Grid and vanilla JS validation.</p>
    <ul class="tags"><li>HTML</li><li>CSS Grid</li><li>JavaScript</li></ul>
    <div class="links">
      <a href="https://spice-garden-demo.netlify.app">Live site</a>
      <a href="https://github.com/username/restaurant-site">Source code</a>
    </div>
  </div>
</article>` },
          { type: "text", text: "Every project card should answer three questions: **what** is it, **how** was it built, and **where** can I see/verify it? Live link + source link are non-negotiable — reviewers click both. Describe your *specific contribution* on team projects honestly: \"implemented the menu filtering and form validation\" beats \"made a website\"." },
          { type: "heading", text: "The launch checklist" },
          { type: "list", items: [
            "Tested on phone, tablet and laptop — no horizontal scroll anywhere.",
            "All images have meaningful alt text; all inputs have labels.",
            "Keyboard-only pass: every link and button reachable, visible focus.",
            "Live URL deployed (GitHub Pages / Vercel / Netlify) and tested on your phone.",
            "README documents features, tech, and how to run it locally.",
            "Contact links work: email, GitHub, LinkedIn (no dead ends).",
          ] },
          { type: "callout", variant: "warning", title: "Honesty is a professional skill", text: "List only skills you can discuss in an interview, and describe your real role in group work. Evaluators and recruiters probe claims — accurate portfolios build trust; inflated ones destroy it." },
          { type: "summary", points: [
            "Plan audience + story before code; 3 strong projects > 8 weak ones.",
            "Project cards = what + how + live link + source link.",
            "Accessibility and responsiveness are portfolio requirements, not extras.",
            "README + honest skill claims complete the professional package.",
          ] },
          { type: "references", links: [
            { label: "The Odin Project — Building your portfolio", url: "https://www.theodinproject.com/lessons/node-path-intermediate-html-and-css" },
          ], reviewed: "2025-01" },
        ],
      },
    ],
  },
  {
    id: "react",
    number: 14,
    title: "Introduction to React",
    tagline: "The component library behind most modern interfaces — your next step after fundamentals.",
    difficulty: "Advanced",
    hours: 14,
    icon: "Atom",
    objectives: [
      "Explain why component-based development scales",
      "Write functional components and compose them into pages",
      "Pass data down with props; manage local memory with state",
      "Handle events and render lists with keys",
      "Build and deploy a small React application",
    ],
    prerequisites: ["javascript", "dom", "deployment"],
    concepts: ["Components", "JSX", "Props", "State (useState)", "Event handling", "Conditional rendering", "Lists & keys", "Composition", "Project structure", "Build & deploy"],
    outcomes: ["You can build a small multi-component React app, understand every line you write, and deploy it."],
    resources: [
      { label: "React official docs — Learn", url: "https://react.dev/learn" },
      { label: "Vite — React project setup", url: "https://vite.dev/guide/" },
    ],
    assessmentIds: ["quiz-react"],
    projectIds: ["portfolio", "startup-landing"],
    nextModule: "portfolio",
    lessons: [
      {
        id: "re-1", title: "Components, JSX, Props & State", minutes: 45,
        blocks: [
          { type: "text", text: "Prerequisite honesty: React is JavaScript-heavy. Complete the JavaScript and DOM modules first — components are *functions that return UI*, state is variables with memory, and if you cannot yet write a JS function or use array methods, React will feel like two subjects at once." },
          { type: "text", text: "**React** builds interfaces from **components** — small, reusable, self-contained pieces (a button, a card, a navbar) composed like building blocks into pages. When data changes, React updates only what needs updating. This model scales from student projects to Instagram and Netflix." },
          { type: "infographic", id: "react-tree", title: "The Component Tree", caption: "Apps are trees of components; data flows down through props." },
          { type: "code", language: "jsx", caption: "App.jsx — a first component tree", code: `function ProjectCard({ title, desc, live }) {
  return (
    <article className="project-card">
      <h3>{title}</h3>
      <p>{desc}</p>
      <a href={live}>Live site</a>
    </article>
  );
}

export default function App() {
  const projects = [
    { title: "Restaurant Site", desc: "Responsive 5-page site", live: "#" },
    { title: "Event Portal", desc: "Registration + validation", live: "#" },
  ];
  return (
    <main>
      <h1>My Projects</h1>
      {projects.map((p) => (
        <ProjectCard key={p.title} {...p} />
      ))}
    </main>
  );
}` },
          { type: "text", text: "**JSX** looks like HTML but compiles to JavaScript — note `className` (not class) and `{curly}` expressions for any dynamic value. **Props** are inputs passed from parent to child, read-only. The child renders from props; the parent owns the data." },
          { type: "infographic", id: "props-state", title: "Props vs State", caption: "Gifts you receive vs memory you own." },
          { type: "code", language: "jsx", code: `import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>+1</button>
    </div>
  );
}` },
          { type: "text", text: "**State** is the component's memory. `useState(0)` returns the current value and its setter; calling the setter re-renders the component with fresh values. Events look like DOM events but are props: `onClick`, `onChange`, `onSubmit`. React re-runs your function and patches the DOM efficiently — you never call querySelector yourself." },
          { type: "heading", text: "Lists, keys and conditional rendering" },
          { type: "code", language: "jsx", code: `{tasks.length === 0 ? (
  <p className="empty">No tasks yet — add your first one.</p>
) : (
  <ul>
    {tasks.map((task) => (
      <li key={task.id}>{task.title}</li>
    ))}
  </ul>
)}` },
          { type: "text", text: "`key` gives each item a stable identity so React can update efficiently — use a unique id from your data, not the array index, whenever items can reorder. Conditional rendering is just JavaScript: ternaries and `&&` inside JSX." },
          { type: "callout", variant: "tip", title: "Your React starter path", text: "Create a project with Vite (npm create vite@latest my-app -- --template react), explore src/App.jsx, build the counter above, then rebuild your portfolio hero as a component. Deploy with the exact skills from the Deployment module — Vite builds to dist/." },
          { type: "mistakes", items: [
            { wrong: "count = count + 1 (mutating state directly)", right: "setCount(count + 1)", why: "React only re-renders on setter calls; direct mutation changes nothing visible." },
            { wrong: "key={index} on reorderable lists", right: "key={task.id} (stable unique id)", why: "Index keys confuse React's diffing when items move, causing wrong updates." },
          ] },
          { type: "summary", points: [
            "Components are functions returning JSX; pages are component trees.",
            "Props flow down, read-only; state is owned local memory via useState.",
            "Lists need stable keys; conditional rendering uses JS expressions.",
            "Learn React only after solid JS + DOM; deploy it like any static build.",
          ] },
          { type: "references", links: [
            { label: "react.dev — Describing the UI", url: "https://react.dev/learn/describing-the-ui" },
            { label: "react.dev — State: a component's memory", url: "https://react.dev/learn/state-a-components-memory" },
          ], reviewed: "2025-01" },
        ],
      },
    ],
  },
];
