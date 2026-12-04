import type { PracticeExercise, WeeklyMiniProject } from "./types";

export const PRACTICE_EXERCISES: PracticeExercise[] = [
  { id: "pe-1", title: "Create a valid HTML document", topic: "HTML", difficulty: "Beginner",
    task: "Write a complete HTML5 document with proper head (charset, viewport, title) and a body containing one h1 and one paragraph about your day.",
    hints: ["Start with <!DOCTYPE html>", "The <title> goes inside <head>", "Check: does your tab show the title?"],
    expected: "A page that opens with no errors, correct tab title, visible heading and paragraph.",
    solution: { language: "html", code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>My day</title>
</head>
<body>
  <h1>Today I started learning HTML</h1>
  <p>I wrote my first complete document from memory.</p>
</body>
</html>` } },
  { id: "pe-2", title: "Add images with proper alt text", topic: "HTML", difficulty: "Beginner",
    task: "Add an image of a campus (any image you have) with descriptive alt text, width attribute, and wrap it in a <figure> with a <figcaption>.",
    hints: ["<img> is a void element — no closing tag", "alt describes the image's information, not 'image of'", "<figcaption> must be inside <figure>"],
    expected: "Image displays; if you break the src, the alt text appears instead.",
    solution: { language: "html", code: `<figure>
  <img src="images/campus.jpg" alt="Students walking between the academic blocks of DSVV campus" width="640" />
  <figcaption>Main academic block on a winter morning</figcaption>
</figure>` } },
  { id: "pe-3", title: "Build a semantic page layout", topic: "HTML", difficulty: "Beginner",
    task: "Create a page with header (site title + nav), main (two sections with articles), aside, and footer — using zero divs.",
    hints: ["header, nav, main, section, article, aside, footer", "One <main> per page", "No semantic tag fits? THEN use div"],
    expected: "A structurally valid page; test by un-hiding CSS — structure should still make sense.",
  },
  { id: "pe-4", title: "Create an accessible form", topic: "HTML", difficulty: "Beginner",
    task: "Build a feedback form: name, email (type=email), rating (number 1–5), message textarea. Every input labelled, every field required except message.",
    hints: ["label for = input id", "type=email gives free format checking", "min/max on number inputs"],
    expected: "Submitting with empty required fields is blocked by the browser with clear messages.",
  },
  { id: "pe-5", title: "Center content two ways", topic: "CSS", difficulty: "Beginner",
    task: "Center a card horizontally with margin: 0 auto, then center it both axes in a tall parent with Flexbox. Two files or two sections.",
    hints: ["margin: 0 auto needs a width or max-width", "Flex centering: align-items + justify-content"],
    expected: "Both methods visually center; you can explain when to use which.",
    solution: { language: "css", code: `/* Method 1: block centering */
.card-1 { max-width: 20rem; margin: 0 auto; }

/* Method 2: flex centering */
.parent {
  display: flex;
  align-items: center;      /* vertical */
  justify-content: center;  /* horizontal */
  min-height: 60vh;
}` } },
  { id: "pe-6", title: "Style the box model deliberately", topic: "CSS", difficulty: "Beginner",
    task: "Build a box where content is 200px wide, padding 16px, border 2px solid, margin 24px. With box-sizing: border-box, predict the final outer width before checking.",
    hints: ["border-box: width includes padding + border", "Outer width = width + margins", "Draw it on paper first"],
    expected: "You predicted 200 + 48 = 248px of layout space and verified it in DevTools.",
  },
  { id: "pe-7", title: "Build a responsive card grid", topic: "CSS", difficulty: "Intermediate",
    task: "Create a grid of 6 cards that shows 3 columns on desktop, 2 on tablet, 1 on mobile — using ONE grid rule with auto-fit and minmax.",
    hints: ["repeat(auto-fit, minmax(260px, 1fr))", "gap handles spacing", "No media queries needed"],
    expected: "Columns collapse smoothly as you narrow the window; zero media queries.",
    solution: { language: "css", code: `.grid {
  display: grid;
  gap: 1.5rem;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
}` } },
  { id: "pe-8", title: "Mobile navigation pattern", topic: "CSS", difficulty: "Intermediate",
    task: "Build a navbar where links hide below 768px behind a 'Menu' button that toggles them with JS, updating aria-expanded.",
    hints: ["CSS: .site-nav { display:none } then @media shows it", "JS: classList.toggle + setAttribute", "Button first in HTML order matters"],
    expected: "Menu opens/closes on mobile; screen readers hear the state change.",
  },
  { id: "pe-9", title: "Variables & conditions practice", topic: "JavaScript", difficulty: "Beginner",
    task: "Write a grade function: takes marks (0–100), returns 'A' (≥90), 'B' (≥75), 'C' (≥60), 'F' otherwise. Reject values outside 0–100.",
    hints: ["const grade = (marks) => {...}", "Guard clause first: if (marks < 0 || marks > 100) return 'invalid'", "Return early, return often"],
    expected: "grade(95)='A', grade(76)='B', grade(59)='F', grade(-5)='invalid'.",
    solution: { language: "javascript", code: `const grade = (marks) => {
  if (marks < 0 || marks > 100) return "invalid";
  if (marks >= 90) return "A";
  if (marks >= 75) return "B";
  if (marks >= 60) return "C";
  return "F";
};` } },
  { id: "pe-10", title: "Array methods drill", topic: "JavaScript", difficulty: "Intermediate",
    task: "Given const scores = [45, 82, 91, 67, 38, 74]: return (1) scores above 70, (2) each score +5, (3) the average.",
    hints: ["filter, map, reduce — one line each", "Average = sum / length", "reduce((a, b) => a + b, 0)"],
    expected: "[82,91,74], [50,87,96,72,43,79], 66.1666…",
    solution: { language: "javascript", code: `const scores = [45, 82, 91, 67, 38, 74];
scores.filter((s) => s > 70);                    // [82, 91, 74]
scores.map((s) => s + 5);                        // +5 to each
scores.reduce((sum, s) => sum + s, 0) / scores.length;  // average` } },
  { id: "pe-11", title: "Interactive counter", topic: "JavaScript", difficulty: "Intermediate",
    task: "Build a counter with +1, -1 and Reset buttons. Display cannot go below zero. Use addEventListener, never inline onclick.",
    hints: ["State variable + render function", "Clamp: Math.max(0, value)", "Three listeners, one render"],
    expected: "Buttons update the display; minus at zero does nothing.",
  },
  { id: "pe-12", title: "To-do list logic", topic: "JavaScript", difficulty: "Advanced",
    task: "Build a to-do list: input + Add button creates list items; clicking an item toggles a 'done' class; each item has a remove button.",
    hints: ["Array of {id, text, done} as state", "Re-render the list from state after each change", "Event delegation: one listener on the <ul>"],
    expected: "Add, toggle, remove all work; refresh loses data (that's OK — no localStorage requirement).",
  },
  { id: "pe-13", title: "First repository", topic: "Git & GitHub", difficulty: "Beginner",
    task: "Turn any practice folder into a Git repository: init, add a .gitignore, make three commits describing real changes, then view your log.",
    hints: ["git init → git status → git add . → git commit -m", "One change per commit", "git log --oneline to review"],
    expected: "A clean 3-commit history with meaningful messages.",
  },
  { id: "pe-14", title: "Branch and merge safely", topic: "Git & GitHub", difficulty: "Intermediate",
    task: "On a practice repo, create branch 'feature-title', change the page title there, commit, switch back to main (verify title unchanged), then merge.",
    hints: ["git switch -c feature-title", "Commits land on the CURRENT branch", "Merge from main: git switch main; git merge feature-title"],
    expected: "Main has the new title; you saw isolation work before merging.",
  },
  { id: "pe-15", title: "First deployment", topic: "Deployment", difficulty: "Beginner",
    task: "Deploy any static project to GitHub Pages. Verify it on your phone. Then find and fix one relative-path issue (introduce one on purpose first).",
    hints: ["Settings → Pages → main branch → Save", "Wait ~1 minute for the URL", "404 on images? Check case + relative path"],
    expected: "A working public URL on your phone; you can explain the 404 you fixed.",
  },
  { id: "pe-16", title: "Debug a broken page", topic: "Web Fundamentals", difficulty: "Beginner",
    task: "A page shows broken-image icons and no styles. Using DevTools Console and Network tabs, list every failed request and classify each cause (path? case? missing file?).",
    hints: ["Network tab shows 404s with the exact URL", "Console shows JS errors in red", "Compare requested path vs real path character by character"],
    expected: "A written list: URL → cause → fix for each failure.",
  },
];

export const WEEKLY_MINI_PROJECTS: WeeklyMiniProject[] = [
  { id: "wk-1", week: 1, title: "Structured Profile Card",
    objective: "Reinforce HTML semantics and first CSS tokens by building a personal profile card.",
    features: ["Semantic header/main/footer", "Profile image with alt", "Skills list with 3+ items", "One CSS variable used twice+"],
    hints: ["Write the HTML first, style second", "max-width on the card keeps it sane", "Variables: --accent, --ink"],
    expected: "A centered card that looks intentional, not accidental.",
    checklist: ["Semantic tags used correctly", "Alt text describes the photo", "At least 2 CSS variables", "No inline styles"],
    selfEval: ["Can I explain every line to a classmate?", "Does it survive 320px width?", "Is my heading hierarchy h1 → h2?"] },
  { id: "wk-2", week: 2, title: "Responsive College Notice Board",
    objective: "Practise mobile-first layout with a grid of notice cards.",
    features: ["6+ notice cards in a grid", "1 → 2 → 3 columns responsive", "Date badge on each card", "Category tags"],
    hints: ["repeat(auto-fit, minmax(240px, 1fr))", "Dates in <time datetime>", "Badges: text + color"],
    expected: "Smooth column collapse; no overflow at any width.",
    checklist: ["Grid collapses correctly", "time elements use datetime", "No horizontal scroll", "Card content realistic"],
    selfEval: ["Which breakpoint did I choose and why?", "Are my cards consistent?", "Would a screen reader announce dates sensibly?"] },
  { id: "wk-3", week: 3, title: "Interactive Quiz Widget",
    objective: "First real JavaScript state management with a 3-question quiz.",
    features: ["3 questions, 4 options each", "Next button flow", "Score at the end", "Restart option"],
    hints: ["Questions as an array of objects", "Track index + score in variables", "Render function rebuilds the question UI"],
    expected: "Complete playable quiz loop: answer → next → score → restart.",
    checklist: ["Answers evaluate correctly", "Restart resets everything", "Buttons are real <button>s", "No console errors"],
    selfEval: ["Where does my state live?", "What happens on double-click?", "Could I add a 4th question in 2 minutes?"] },
  { id: "wk-4", week: 4, title: "Validated Event Signup",
    objective: "Combine forms + JS validation into one accessible flow.",
    features: ["Name, email, department select", "Inline errors on blur", "Accessible error summary", "Success confirmation"],
    hints: ["Validate on blur AND on submit", "aria-describedby links errors", "preventDefault only when invalid... decide and be consistent"],
    expected: "Invalid submits are blocked with clear guidance; valid submits confirm politely.",
    checklist: ["All inputs labelled", "Errors announced (role=alert)", "Focus moves to first error", "Success message honest"],
    selfEval: ["Which validation is HTML vs JS?", "Is my feedback keyboard-friendly?", "Would I trust this form with my data?"] },
  { id: "wk-5", week: 5, title: "Git-Powered Mini Site",
    objective: "Practise the full Git workflow on a tiny project.",
    features: ["Feature branch for a theme change", "5+ meaningful commits", "Merged to main", "Pushed to GitHub"],
    hints: ["Branch BEFORE starting the theme", "Commit per logical change", "Merge only when the feature works"],
    expected: "A clean, branchy history on GitHub telling the story of the build.",
    checklist: ["Feature branch used", "Commits are small + described", "Merged without conflicts", "GitHub repo is public"],
    selfEval: ["Can a stranger follow my history?", "Did .gitignore exclude junk?", "What would I do differently next time?"] },
  { id: "wk-6", week: 6, title: "Deploy Day",
    objective: "Take ANY previous weekly project live and verify it properly.",
    features: ["Deployed URL", "Tested on phone", "One deliberate bug found + fixed post-deploy", "URL added to your GitHub profile README"],
    hints: ["Relative paths for assets!", "Test on mobile data, not just WiFi", "Keep the deploy log open to watch for errors"],
    expected: "A public URL you can send to anyone — and the habit of deploying.",
    checklist: ["Live URL works on phone", "Assets all load (Network tab clean)", "README includes the live link", "Fixed bug is committed + pushed"],
    selfEval: ["What broke on deploy and why?", "How long did the fix take?", "What will I check BEFORE deploying next time?"] },
];
