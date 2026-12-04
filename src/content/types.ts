export type Difficulty = "Beginner" | "Intermediate" | "Advanced";

export type Block =
  | { type: "heading"; text: string }
  | { type: "text"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "code"; language: string; code: string; caption?: string }
  | {
      type: "callout";
      variant: "tip" | "warning" | "info" | "mistake";
      title: string;
      text: string;
    }
  | { type: "infographic"; id: string; title: string; caption?: string }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "tryit"; title: string; steps: string[]; code?: string; expected?: string }
  | { type: "terminology"; terms: { term: string; def: string }[] }
  | { type: "mistakes"; items: { wrong: string; right: string; why: string }[] }
  | { type: "interview"; questions: { q: string; a: string }[] }
  | { type: "summary"; points: string[] }
  | {
      type: "references";
      links: { label: string; url: string }[];
      reviewed: string;
    };

export interface Lesson {
  id: string;
  title: string;
  minutes: number;
  blocks: Block[];
}

export interface Module {
  id: string;
  number: number;
  title: string;
  tagline: string;
  difficulty: Difficulty;
  hours: number;
  icon: string;
  objectives: string[];
  prerequisites: string[];
  concepts: string[];
  outcomes: string[];
  resources: { label: string; url: string }[];
  assessmentIds: string[];
  projectIds: string[];
  nextModule: string;
  lessons: Lesson[];
}

export interface MCQ {
  q: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface Assessment {
  id: string;
  title: string;
  topic: string;
  difficulty: Difficulty;
  minutes: number;
  marks: number;
  objectives: string[];
  questions: MCQ[];
}

export interface PracticeExercise {
  id: string;
  title: string;
  topic: "HTML" | "CSS" | "JavaScript" | "Git & GitHub" | "Deployment" | "Web Fundamentals";
  difficulty: Difficulty;
  task: string;
  hints: string[];
  expected: string;
  solution?: { language: string; code: string };
}

export interface WeeklyMiniProject {
  id: string;
  week: number;
  title: string;
  objective: string;
  features: string[];
  hints: string[];
  expected: string;
  checklist: string[];
  selfEval: string[];
}

export interface ProjectGuide {
  id: string;
  title: string;
  level: Difficulty;
  hours: number;
  emoji: string;
  objective: string;
  problem: string;
  outcomes: string[];
  tech: string[];
  features: string[];
  prerequisites: string[];
  structure: string;
  plan: { step: string; detail: string }[];
  design: string[];
  starter?: { file: string; code: string }[];
  testing: string[];
  accessibility: string[];
  submission: string[];
  rubric: { criterion: string; marks: number; desc: string }[];
  extensions: string[];
}

export interface TemplateItem {
  id: string;
  name: string;
  purpose: string;
  difficulty: Difficulty;
  tech: string[];
  features: string[];
  structure: string;
  setup: string[];
  customization: string[];
  accessibility: string[];
  responsive: string[];
  deployment: string;
  starter: { file: string; code: string };
}

export interface CheatSection {
  title: string;
  rows: { code: string; meaning: string }[];
}

export interface DebugEntry {
  symptom: string;
  cause: string;
  check: string;
  fix: string;
}

export interface RouteState {
  view: string;
  moduleId?: string;
  lessonId?: string;
  projectId?: string;
  templateId?: string;
  assessmentId?: string;
}
