import type { Module } from "../types";

export const modules789: Module[] = [
  {
    id: "javascript",
    number: 7,
    title: "JavaScript Fundamentals",
    tagline: "The programming language of the browser — logic, data and behaviour.",
    difficulty: "Intermediate",
    hours: 20,
    icon: "Braces",
    objectives: [
      "Store and transform data with variables, types and operators",
      "Make decisions with conditions and repeat work with loops",
      "Organise logic into reusable functions and understand scope",
      "Work with arrays and objects — the two structures behind all real data",
      "Use strict equality and avoid the classic beginner traps",
    ],
    prerequisites: ["css3"],
    concepts: ["Variables", "Data types", "Operators", "Type conversion", "Conditions", "Loops", "Functions", "Scope", "Arrays", "Objects", "Error handling", "Browser JS vs Node.js", "Equality", "Common mistakes"],
    outcomes: ["You can write programs that make decisions, process lists of data, and produce correct output — the foundation for DOM work."],
    resources: [
      { label: "javascript.info — The modern tutorial", url: "https://javascript.info" },
      { label: "MDN — JavaScript first steps", url: "https://developer.mozilla.org/en-US/docs/Learn/JavaScript/First_steps" },
    ],
    assessmentIds: ["quiz-js"],
    projectIds: ["event-registration", "product-landing", "portfolio"],
    nextModule: "dom",
    lessons: [
      {
        id: "js-1", title: "Variables, Types & Decisions", minutes: 40,
        blocks: [
          { type: "text", text: "**JavaScript** is a full programming language that runs in the browser (and on servers via Node.js). HTML is structure and CSS is appearance, but behaviour — what happens when you click, submit, scroll — is JavaScript. This module builds your core programming muscles that every later topic depends on." },
          { type: "infographic", id: "js-engine", title: "HTML + CSS + JS = One House", caption: "The skeleton, the skin, and the muscles that react." },
          { type: "heading", text: "Variables: three ways, one best way" },
          { type: "code", language: "javascript", caption: "Modern variable declarations", code: `const name = "Asha";      // cannot be reassigned — your default
let score = 0;             // use let when the value must change
var old = "avoid";         // legacy style — do not use in new code` },
          { type: "text", text: "Rule: **use `const` by default**; switch to `let` only when you truly reassign. This single habit eliminates a whole class of accidental-variable bugs. `var` belongs to old tutorials and legacy code — you will meet it when reading older projects, but you should not write it." },
          { type: "infographic", id: "data-types", title: "Data Types at a Glance", caption: "Five primitives plus arrays and objects cover everything you need." },
          { type: "heading", text: "Decisions with if / else" },
          { type: "code", language: "javascript", code: `const marks = 72;

if (marks >= 75) {
  console.log("Distinction");
} else if (marks >= 60) {
  console.log("First class");
} else {
  console.log("Keep practising");
}` },
          { type: "text", text: "Conditions check boolean expressions and branch. Note `>=` (comparison operator) versus `=` (assignment) — mixing them is the classic typo that assigns instead of compares, and strict mode + `===` habits help you catch it." },
          { type: "infographic", id: "equality", title: "== vs === — The Safer Choice", caption: "Always use triple equals; let type mismatches fail loudly." },
          { type: "callout", variant: "mistake", title: "The assignment-in-condition trap", text: "if (x = 5) assigns 5 to x and is always truthy. You meant if (x === 5). When a condition behaves oddly, first check that you used === and not =." },
          { type: "heading", text: "Loops: repeating without copy-paste" },
          { type: "code", language: "javascript", code: `const subjects = ["HTML", "CSS", "JS", "Git"];

// for-of: best when you just need each item
for (const subject of subjects) {
  console.log(\`I am learning \${subject}\`);
}

// classic for: when you need the index
for (let i = 0; i < subjects.length; i++) {
  console.log(i + 1 + ". " + subjects[i]);
}` },
          { type: "tryit", title: "Run your first programs", steps: [
            "Press F12 in Chrome → Console tab.",
            "Paste the if/else example; change marks and re-run.",
            "Paste the loop; add a subject to the array and re-run.",
            "Try typeof 42, typeof \"hi\", typeof [1,2] in the console.",
          ], expected: "Console output you control by editing values — your first taste of programming feedback loops." },
          { type: "summary", points: [
            "const by default, let when reassigning, never var.",
            "Five primitives + array + object cover all beginner data.",
            "=== everywhere; == silently converts types.",
            "for-of for items, classic for when you need the index.",
          ] },
          { type: "references", links: [
            { label: "javascript.info — Variables", url: "https://javascript.info/variables" },
            { label: "MDN — Making decisions", url: "https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Building_blocks/conditionals" },
          ], reviewed: "2025-01" },
        ],
      },
      {
        id: "js-2", title: "Functions, Arrays & Objects", minutes: 40,
        blocks: [
          { type: "text", text: "A **function** is a named, reusable block of logic. **Arrays** hold ordered lists; **objects** hold labelled data. Real applications are built by passing arrays of objects through functions — this lesson is the exact shape of that idea." },
          { type: "heading", text: "Functions" },
          { type: "code", language: "javascript", code: `// arrow function — modern default
const greet = (name) => {
  return \`Welcome, \${name}!\`;
};

// shorter body form (implicit return)
const double = (n) => n * 2;

greet("Asha");    // "Welcome, Asha!"
double(21);       // 42` },
          { type: "text", text: "Functions take **parameters** (here `name`, `n`), do work, and **return** a value. Once written, a function is a verb you can reuse anywhere. If you copy-paste the same three lines twice, extract them into a function instead — that instinct scales to professional codebases." },
          { type: "heading", text: "Arrays and their everyday methods" },
          { type: "code", language: "javascript", code: `const marks = [78, 92, 65, 88];

marks.length;                 // 4
marks[0];                     // 78  (index starts at 0!)

marks.push(95);               // add at end → [78,92,65,88,95]
marks.includes(92);           // true

const above70 = marks.filter((m) => m > 70);   // [78,92,88]
const doubled = marks.map((m) => m * 2);       // transform each
const total    = marks.reduce((sum, m) => sum + m, 0); // 415` },
          { type: "text", text: "`filter`, `map` and `reduce` are the trio you will use constantly: filter keeps items passing a test, map transforms every item, reduce folds the list into one value. They *return new arrays/values* rather than mutating — a safer style." },
          { type: "heading", text: "Objects: labelled data" },
          { type: "code", language: "javascript", code: `const student = {
  name: "Asha Verma",
  year: 1,
  skills: ["HTML", "CSS"],
  introduce() {
    return \`Hi, I'm \${this.name}, year \${this.year}.\`;
  },
};

student.name;             // dot access
student["year"];          // bracket access
student.skills.push("JS");` },
          { type: "text", text: "An array of objects — `const students = [ {...}, {...} ]` — is how nearly all real data looks (users, products, posts). Practice navigating it: `students[0].skills[1]` is \"the second skill of the first student\"." },
          { type: "heading", text: "Scope and basic error handling" },
          { type: "code", language: "javascript", code: `let total = 0;              // outer scope

const addPoints = (points) => {
  const bonus = points > 90 ? 5 : 0;   // inner scope only
  total += points + bonus;             // can read outer
};

try {
  JSON.parse("not json");
} catch (error) {
  console.log("Caught:", error.message);
}` },
          { type: "text", text: "Variables exist inside the block where they are declared. Inner scopes can read outer variables; outer scopes cannot see inner ones. `try/catch` lets your program recover from runtime errors instead of crashing — used later for fetch calls." },
          { type: "interview", questions: [
            { q: "Difference between let and const?", a: "const binds the name permanently (reassignment throws); let allows reassignment. Both are block-scoped, unlike var." },
            { q: "What do map, filter and reduce do?", a: "map transforms each item into a new array; filter keeps items passing a test; reduce folds the array into a single accumulated value." },
            { q: "Why prefer === over ==?", a: "== converts operand types before comparing, producing surprising results like \"5\" == 5 being true; === checks type and value with no conversion." },
          ] },
          { type: "summary", points: [
            "Functions package logic for reuse; arrow syntax is the modern default.",
            "Arrays: push, includes, filter, map, reduce.",
            "Objects label data; arrays of objects are the universal data shape.",
            "Scope: inner sees outer, not vice versa. try/catch survives errors.",
          ] },
          { type: "references", links: [
            { label: "javascript.info — Functions", url: "https://javascript.info/function-basics" },
            { label: "MDN — Arrays", url: "https://developer.mozilla.org/en-US/docs/Learn/JavaScript/First_steps/Arrays" },
          ], reviewed: "2025-01" },
        ],
      },
    ],
  },
  {
    id: "dom",
    number: 8,
    title: "DOM Manipulation",
    tagline: "Where JavaScript meets the page — select, change, create, and react.",
    difficulty: "Intermediate",
    hours: 12,
    icon: "MousePointerClick",
    objectives: [
      "Explain what the DOM is and how it mirrors your HTML",
      "Select elements with querySelector and querySelectorAll",
      "Read and change text, attributes, classes and styles",
      "Create and remove elements dynamically",
      "Attach event listeners and build genuinely interactive pages",
    ],
    prerequisites: ["javascript"],
    concepts: ["What the DOM is", "Selecting elements", "textContent", "classList", "Creating elements", "Event listeners", "Click events", "Keyboard events", "Debugging in DevTools"],
    outcomes: ["You can build counters, toggles, to-do logic and tabbed UIs — the interactive half of front-end work."],
    resources: [
      { label: "MDN — Manipulating documents", url: "https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Client-side_web_APIs/Manipulating_documents" },
    ],
    assessmentIds: ["quiz-dom"],
    projectIds: ["event-registration", "product-landing", "portfolio"],
    nextModule: "forms",
    lessons: [
      {
        id: "dom-1", title: "Selecting & Changing Elements", minutes: 35,
        blocks: [
          { type: "text", text: "When the browser parses your HTML it builds the **DOM (Document Object Model)** — a live tree of objects. Change an object and the page updates instantly. JavaScript reaches the page through `document`, the entry point of that tree." },
          { type: "infographic", id: "dom-tree", title: "The DOM Tree", caption: "Your HTML as a family tree that JavaScript can walk and edit." },
          { type: "code", language: "javascript", caption: "The two selectors you need 90% of the time", code: `const title  = document.querySelector('#title');     // first match of any CSS selector
const cards  = document.querySelectorAll('.card');    // all matches (a NodeList)

title.textContent = 'New heading!';
title.classList.add('highlight');
title.style.color = '#2563eb';    // inline style — prefer classes when possible` },
          { type: "text", text: "`querySelector` accepts *any* CSS selector — ids, classes, compound selectors like `.card h3`. `textContent` reads or replaces text safely (never use `innerHTML` with user-provided data — it is an injection risk). `classList` is the professional way to change appearance: toggle classes, and let CSS decide the visuals." },
          { type: "code", language: "javascript", code: `// creating and removing elements
const list = document.querySelector('#task-list');

const li = document.createElement('li');
li.textContent = 'Finish HTML module';
li.classList.add('task');
list.appendChild(li);            // add to page

li.remove();                     // and away` },
          { type: "callout", variant: "tip", title: "classList > style", text: "element.style.color works but scatters design logic across JS. Prefer classList.toggle('done') with a .done { … } rule: CSS owns appearance, JS owns state. That separation keeps code maintainable." },
          { type: "tryit", title: "Edit this very page", steps: [
            "Press F12 → Console on any website (your own, not others').",
            "Run: document.querySelector('h1').textContent = 'Hello from JS!';",
            "Run: document.querySelector('h1').style.color = 'crimson';",
            "Refresh to restore — you were editing the live DOM, not the file.",
          ], expected: "The page heading changes instantly — proof the DOM is live and JS-controlled." },
          { type: "summary", points: [
            "DOM = live tree of the page; document is the entry point.",
            "querySelector / querySelectorAll find elements via CSS selectors.",
            "textContent for text; classList for appearance; appendChild/remove for structure.",
            "Prefer toggling classes over inline styles.",
          ] },
          { type: "references", links: [
            { label: "MDN — Introduction to events", url: "https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Building_blocks/Events" },
          ], reviewed: "2025-01" },
        ],
      },
      {
        id: "dom-2", title: "Events & Interactive Patterns", minutes: 35,
        blocks: [
          { type: "text", text: "**Events** are the browser telling you something happened: a click, a keypress, a form submission. `addEventListener` connects an event to a function — the heartbeat of every interactive page." },
          { type: "infographic", id: "event-flow", title: "The 4-Step Event Flow", caption: "User acts → browser fires → your listener runs → the page updates." },
          { type: "code", language: "javascript", caption: "A complete interactive counter in ~15 lines", code: `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8" /><title>Counter</title></head>
<body>
  <h2 id="count">0</h2>
  <button id="plus">+1</button>
  <button id="reset">Reset</button>
  <script>
    let count = 0;
    const label = document.querySelector('#count');

    document.querySelector('#plus').addEventListener('click', () => {
      count++;
      label.textContent = count;
    });

    document.querySelector('#reset').addEventListener('click', () => {
      count = 0;
      label.textContent = count;
    });
  </script>
</body>
</html>` },
          { type: "text", text: "State (the `count` variable) lives in JavaScript; the DOM only *displays* it. This pattern — **state → render** — underlies every interactive feature you will ever build, including React apps later." },
          { type: "heading", text: "Common events you will use" },
          { type: "table", headers: ["Event", "Fires when", "Typical use"], rows: [
            ["click", "Element is clicked", "Buttons, cards, toggles"],
            ["input", "Value changes as typing", "Live search, character counts"],
            ["change", "Value committed (select, checkbox)", "Filters, settings"],
            ["submit", "Form is submitted", "Validation before sending"],
            ["keydown", "Key pressed", "Escape closes modal, Enter submits"],
            ["DOMContentLoaded", "HTML fully parsed", "Safe moment to run setup code"],
          ] },
          { type: "code", language: "javascript", code: `// keyboard: close a modal with Escape
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    modal.classList.add('hidden');
  }
});` },
          { type: "callout", variant: "warning", title: "Script position matters", text: "If your script runs before the HTML exists, querySelector returns null and .addEventListener crashes. Put <script> at the end of <body>, or wrap setup in document.addEventListener('DOMContentLoaded', …)." },
          { type: "mistakes", items: [
            { wrong: "button.onclick = alert('hi')", right: "button.addEventListener('click', () => alert('hi'))", why: "onclick = alert(...) calls immediately (the () runs it) and supports only one handler." },
            { wrong: "Attaching listeners in a loop to many elements one by one", right: "Attach ONE listener to the parent and read event.target", why: "Event delegation is simpler and faster — the parent hears clicks from all children." },
          ] },
          { type: "summary", points: [
            "addEventListener(event, handler) is the universal interaction hook.",
            "Keep state in variables; update the DOM after every change.",
            "input/change/submit/keydown cover most student needs.",
            "Scripts need the HTML to exist — end of body or DOMContentLoaded.",
          ] },
          { type: "references", links: [
            { label: "MDN — addEventListener", url: "https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener" },
          ], reviewed: "2025-01" },
        ],
      },
    ],
  },
  {
    id: "forms",
    number: 9,
    title: "Forms & Validation",
    tagline: "Collect input honestly — accessible fields, clear errors, no false security.",
    difficulty: "Intermediate",
    hours: 8,
    icon: "ClipboardCheck",
    objectives: [
      "Build forms with correct label/input associations",
      "Use built-in HTML validation (required, type, pattern, min/max)",
      "Show accessible error feedback and style invalid states",
      "Handle submit with JS and explain why server-side validation is essential",
    ],
    prerequisites: ["dom"],
    concepts: ["Form structure", "Labels & inputs", "Required fields", "email/tel fields", "Input types", "Client-side validation", "Error messages", "Accessible feedback", "Submission basics", "Server-side necessity"],
    outcomes: ["Your forms guide users to correct input with clear, accessible errors — and never pretend frontend checks are security."],
    resources: [
      { label: "MDN — Client-side form validation", url: "https://developer.mozilla.org/en-US/docs/Learn/Forms/Form_validation" },
    ],
    assessmentIds: ["quiz-forms"],
    projectIds: ["event-registration", "product-landing", "ngo-site"],
    nextModule: "git",
    lessons: [
      {
        id: "form-1", title: "Accessible Forms & Client Validation", minutes: 35,
        blocks: [
          { type: "text", text: "A form is a conversation with your user. Bad forms lose data and users; good forms anticipate mistakes and guide gently. Two pillars: **structure** (labels tied to inputs) and **validation** (helpful, early feedback)." },
          { type: "infographic", id: "form-validation", title: "The Validation Flow", caption: "Check early and kindly on the client — and always again on the server." },
          { type: "code", language: "javascript", caption: "Custom submit handling with accessible errors", code: `<form id="signup" novalidate>
  <label for="email">Email</label>
  <input id="email" name="email" type="email" required
         aria-describedby="email-error" />
  <p id="email-error" class="error" role="alert" hidden></p>
  <button type="submit">Sign up</button>
</form>` },
          { type: "code", language: "javascript", code: `const form  = document.querySelector('#signup');
const email = document.querySelector('#email');
const err   = document.querySelector('#email-error');

form.addEventListener('submit', (event) => {
  event.preventDefault();                    // stop the page reload for now
  const value = email.value.trim();
  const ok = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value);

  if (!ok) {
    err.textContent = 'Please enter a valid email like name@example.com';
    err.hidden = false;
    email.setAttribute('aria-invalid', 'true');
    email.focus();
  } else {
    err.hidden = true;
    email.removeAttribute('aria-invalid');
    form.submit();                           // hand over to real submission
  }
});` },
          { type: "text", text: "Walk through the accessibility decisions: the label is tied by `for`/`id`; `aria-describedby` connects the input to its error text; `role=\"alert\"` makes screen readers announce the error immediately; focus moves to the invalid field. None of this is decoration — it is the difference between a form that works for everyone and one that silently fails." },
          { type: "heading", text: "Styling validity with CSS" },
          { type: "code", language: "css", code: `input:user-invalid {
  border-color: #ef4444;
}

.error {
  color: #ef4444;
  font-size: 0.875rem;
  margin-top: 0.25rem;
}` },
          { type: "callout", variant: "mistake", title: "Relying on frontend checks alone", text: "Disable JavaScript and every line of your JS validation vanishes. Frontend validation is user experience; server validation is correctness and security. Say this in your viva — examiners ask it." },
          { type: "summary", points: [
            "Every input gets a label (for/id) and a name.",
            "Built-in types (email, tel, number) give free validation + better keyboards.",
            "Announce errors accessibly: role=alert, aria-describedby, move focus.",
            "Frontend validation = UX. Server validation = security.",
          ] },
          { type: "references", links: [
            { label: "web.dev — Forms best practices", url: "https://web.dev/learn/forms" },
          ], reviewed: "2025-01" },
        ],
      },
    ],
  },
];
