export interface TeachingPlan {
  moduleId: string;
  moduleTitle: string;
  sessions: { topic: string; duration: string; approach: string; demo: string; exercise: string; homework: string; assessment: string }[];
}

export const TEACHING_PLANS: TeachingPlan[] = [
  { moduleId: "web-fundamentals", moduleTitle: "Internet & Web Fundamentals",
    sessions: [
      { topic: "How the web works: clients, servers, requests", duration: "1 hour", approach: "Guided discussion with live demos", demo: "Open DevTools Network tab; reload a page and narrate each request", exercise: "Students diagram the request–response cycle on paper", homework: "Write a 200-word explanation for a non-CS friend", assessment: "Quiz-fundamentals MCQs (week 1)" } ] },
  { moduleId: "html5", moduleTitle: "HTML5",
    sessions: [
      { topic: "Document structure + text elements", duration: "2 hours", approach: "Live coding, students mirror", demo: "Build the first page from an empty file, no copy-paste", exercise: "Recreate a simple college notice from memory", homework: "Personal introduction page skeleton", assessment: "Peer review of semantic structure" },
      { topic: "Links, images, lists, tables + semantics", duration: "2 hours", approach: "Workshop with checklist", demo: "Break an image path on purpose; debug together", exercise: "Convert a div-based page to semantic tags", homework: "Complete the personal page content", assessment: "Quiz-html (week 2)" } ] },
  { moduleId: "css3", moduleTitle: "CSS3",
    sessions: [
      { topic: "Selectors, colors, typography + cascade", duration: "2 hours", approach: "Live coding + specificity game", demo: "Same page styled 3 ways: inline, internal, external", exercise: "Specificity prediction contest", homework: "Style the personal page", assessment: "Quiz-css (week 3)" },
      { topic: "Box model, units, display/position", duration: "2 hours", approach: "DevTools-first teaching", demo: "Box model visualization in DevTools; change values live", exercise: "Box model prediction drills", homework: "Recreate a simple card design", assessment: "Graded card exercise" } ] },
  { moduleId: "responsive", moduleTitle: "Responsive Web Design",
    sessions: [
      { topic: "Mobile-first + media queries", duration: "2 hours", approach: "Device-toolbar workshop", demo: "Break a fixed-width page at 375px, then fix it", exercise: "Make a broken page responsive", homework: "Responsive card grid", assessment: "Quiz-responsive (week 4)" } ] },
  { moduleId: "flexbox", moduleTitle: "CSS Flexbox",
    sessions: [
      { topic: "Axes, alignment, navbar pattern", duration: "2 hours", approach: "Pattern-based teaching", demo: "Build navbar + centered hero live", exercise: "Flexbox Froggy-style challenges on paper then code", homework: "Toolbar with wrap", assessment: "Quiz-flexbox (week 5)" } ] },
  { moduleId: "grid", moduleTitle: "CSS Grid",
    sessions: [
      { topic: "Columns, areas, auto-fit", duration: "2 hours", approach: "Build a gallery together", demo: "One-line responsive grid vs media-query version", exercise: "Page scaffold with grid-template-areas", homework: "Photo gallery", assessment: "Quiz-grid (week 6)" } ] },
  { moduleId: "javascript", moduleTitle: "JavaScript Fundamentals",
    sessions: [
      { topic: "Variables, types, conditions, loops", duration: "3 hours", approach: "Console-driven: students type everything", demo: "Grade calculator evolving from if to function", exercise: "Grade + FizzBuzz variations", homework: "Array methods drill", assessment: "Quiz-js (week 7)" },
      { topic: "Functions, arrays, objects", duration: "3 hours", approach: "Data-first: arrays of student objects", demo: "filter/map/reduce on real marks data", exercise: "Student data processing challenge", homework: "To-do logic (no DOM yet)", assessment: "Practical: data processing script" } ] },
  { moduleId: "dom", moduleTitle: "DOM Manipulation",
    sessions: [
      { topic: "Select, change, create + events", duration: "3 hours", approach: "Interactive patterns workshop", demo: "Counter → theme toggle → to-do, state→render each time", exercise: "Build the counter unaided", homework: "Quiz widget (weekly project 3)", assessment: "Quiz-dom (week 8)" } ] },
  { moduleId: "forms", moduleTitle: "Forms & Validation",
    sessions: [
      { topic: "Accessible forms + validation", duration: "2 hours", approach: "UX + a11y lens", demo: "Keyboard-only form completion; screen-reader error demo", exercise: "Fix an inaccessible form", homework: "Validated signup (weekly project 4)", assessment: "Quiz-forms (week 9)" } ] },
  { moduleId: "git", moduleTitle: "Git",
    sessions: [
      { topic: "Three areas + branching", duration: "2 hours", approach: "Narrative demo: break and recover", demo: "Accidental bad commit → fix story", exercise: "Branch/merge drill in pairs", homework: "Git-powered mini site (weekly 5)", assessment: "Quiz-git (week 10)" } ] },
  { moduleId: "github", moduleTitle: "GitHub",
    sessions: [
      { topic: "Remotes, PRs, README", duration: "2 hours", approach: "Account-setup workshop", demo: "PR review flow on a sample repo", exercise: "Open a PR on a classmate's repo", homework: "Push weekly 5 project", assessment: "Repo review rubric" } ] },
  { moduleId: "deployment", moduleTitle: "Website Deployment",
    sessions: [
      { topic: "Pages + Vercel/Netlify + DNS", duration: "2 hours", approach: "Deploy-day: everyone ships", demo: "Introduce a path bug post-deploy, fix it live", exercise: "Deploy weekly 4 project", homework: "Deploy day (weekly 6)", assessment: "Live URL verification" } ] },
  { moduleId: "portfolio", moduleTitle: "Portfolio Development",
    sessions: [
      { topic: "Planning + build sprint", duration: "3 hours", approach: "Studio crits", demo: "Good vs weak project card comparison", exercise: "Write one project case study", homework: "Complete portfolio", assessment: "Portfolio rubric (100 points)" } ] },
  { moduleId: "react", moduleTitle: "Introduction to React",
    sessions: [
      { topic: "Components, JSX, props, state", duration: "3 hours", approach: "Compare vanilla vs React side by side", demo: "Rebuild the counter as a React component", exercise: "ProjectCard component from data", homework: "Rebuild portfolio hero in React", assessment: "Quiz-react (final week)" } ] },
];

export const VIVA_QUESTIONS: { module: string; questions: string[] }[] = [
  { module: "Web Fundamentals", questions: [
    "Explain what happens between typing a URL and seeing a page.",
    "Why is HTTPS important even for simple websites?",
    "What is the practical difference between a static and a dynamic website?" ] },
  { module: "HTML5", questions: [
    "Why do semantic elements matter? Give three concrete benefits.",
    "What makes an alt text good or bad?",
    "Why is a label element required for every input?" ] },
  { module: "CSS3", questions: [
    "Walk me through the box model using an everyday analogy.",
    "Two rules target the same element — which wins and why?",
    "When would you choose rem over px?" ] },
  { module: "Responsive & Layout", questions: [
    "Explain mobile-first design and its main advantage.",
    "Flexbox or Grid for a card gallery? Justify.",
    "How does repeat(auto-fit, minmax(260px, 1fr)) actually work?" ] },
  { module: "JavaScript", questions: [
    "const vs let vs var — what's the practical rule?",
    "Why is === safer than ==? Show an example.",
    "What do filter, map and reduce each return?" ] },
  { module: "DOM", questions: [
    "What is the DOM and how does it relate to my HTML file?",
    "Describe the state → render pattern with an example.",
    "Why can a script in <head> crash before the page renders?" ] },
  { module: "Git & GitHub", questions: [
    "Explain the three areas of Git in your own words.",
    "What is a merge conflict and how do you resolve one safely?",
    "What should never be committed, and why?" ] },
  { module: "Deployment", questions: [
    "Why do images 404 on GitHub Pages but work locally?",
    "What is the difference between a domain registrar and a host?",
    "Your deployed site is blank — walk me through your debugging." ] },
];

export const RUBRIC_FULL: { criterion: string; marks: number; desc: string }[] = [
  { criterion: "Functional correctness", marks: 25, desc: "All declared features work; no broken links, dead buttons, or console errors during review." },
  { criterion: "HTML semantics & accessibility", marks: 15, desc: "Semantic landmarks, correct heading order, alt text, labelled inputs, visible focus." },
  { criterion: "CSS quality & visual design", marks: 15, desc: "Design tokens used consistently; readable typography; deliberate, coherent styling." },
  { criterion: "Responsive behaviour", marks: 15, desc: "Clean layout at 320px, 768px, 1200px+; no horizontal overflow anywhere." },
  { criterion: "Code organization & maintainability", marks: 10, desc: "Sensible structure; meaningful names; CSS/JS organised, not fights of overrides." },
  { criterion: "Git & documentation", marks: 10, desc: "Multiple meaningful commits; .gitignore in place; README explains setup and features." },
  { criterion: "Presentation & explanation", marks: 10, desc: "Student explains every submitted line; contribution described honestly." },
];

export const ACADEMIC_INTEGRITY = {
  principles: [
    "Submit only work you can explain line by line in a viva.",
    "Tutorials and references are for learning — type, break, fix, and understand rather than paste.",
    "When AI tools are used, disclose it and be able to explain the produced code.",
    "Credit teammates precisely: state YOUR specific contribution in group projects.",
    "Never submit downloaded templates as original work without clear attribution.",
  ],
  facultyChecks: [
    "Ask students to modify a feature live during review — understanding shows immediately.",
    "Compare commit history with claimed effort: a real process leaves a real story.",
    "Check that described features actually exist in the code.",
    "Ask 'why' questions (why this unit, why this selector), not just 'what'.",
  ],
  note: "These are suggested teaching materials for the WDLE platform and do not represent official university policy.",
};
