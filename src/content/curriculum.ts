import type { Module } from "./types";
import { modules123 } from "./modules-1-3";
import { modules456 } from "./modules-4-6";
import { modules789 } from "./modules-7-9";
import { modules1014 } from "./modules-10-14";

export const MODULES: Module[] = [
  ...modules123,
  ...modules456,
  ...modules789,
  ...modules1014,
];

export const LEARNING_JOURNEY: { step: string; moduleId: string; blurb: string }[] = [
  { step: "01. Understand the Web", moduleId: "web-fundamentals", blurb: "How the internet, browsers and servers actually work" },
  { step: "02. Structure with HTML", moduleId: "html5", blurb: "Give content meaning: headings, links, forms, semantics" },
  { step: "03. Design with CSS", moduleId: "css3", blurb: "Colours, typography, the box model and styling systems" },
  { step: "04. Go Responsive", moduleId: "responsive", blurb: "One site for every screen with mobile-first design" },
  { step: "05. Layout with Flexbox", moduleId: "flexbox", blurb: "One-dimensional alignment without hacks" },
  { step: "06. Layout with Grid", moduleId: "grid", blurb: "Two-dimensional page structures in minutes" },
  { step: "07. Program with JavaScript", moduleId: "javascript", blurb: "Logic, data and the language of the browser" },
  { step: "08. Master the DOM", moduleId: "dom", blurb: "Make pages react to users in real time" },
  { step: "09. Validate Forms", moduleId: "forms", blurb: "Collect input accessibly and honestly" },
  { step: "10. Version Control with Git", moduleId: "git", blurb: "A time machine for every line you write" },
  { step: "11. Share on GitHub", moduleId: "github", blurb: "Backup, collaboration and a public portfolio" },
  { step: "12. Deploy Your Website", moduleId: "deployment", blurb: "From your laptop to a live URL" },
  { step: "13. Build Your Portfolio", moduleId: "portfolio", blurb: "Present your work like a professional" },
  { step: "14. Explore React", moduleId: "react", blurb: "Component-based interfaces at scale" },
];

export const getModule = (id: string) => MODULES.find((m) => m.id === id);
export const allLessons = () =>
  MODULES.flatMap((m) => m.lessons.map((l) => ({ module: m, lesson: l })));
