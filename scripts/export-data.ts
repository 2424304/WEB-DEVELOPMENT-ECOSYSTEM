/**
 * Exports the WDLE educational content layer as JSON files into a target directory.
 * Run with bun (native TS support):
 *   bun /home/z/my-project/scripts/export-data.ts /path/to/data
 */
import { mkdir } from "node:fs/promises";

import { MODULES, LEARNING_JOURNEY } from "../src/content/curriculum";
import { PROJECTS } from "../src/content/projects";
import { TEMPLATES } from "../src/content/templates";
import {
  PRACTICE_EXERCISES,
  WEEKLY_MINI_PROJECTS,
} from "../src/content/practice";
import { ASSESSMENTS } from "../src/content/assessments";
import {
  CHEAT_SHEETS,
  DEBUG_GUIDE,
  KEYBOARD_SHORTCUTS,
  VSCODE_EXTENSIONS,
  USEFUL_LINKS,
} from "../src/content/resources";
import {
  TEACHING_PLANS,
  VIVA_QUESTIONS,
  RUBRIC_FULL,
  ACADEMIC_INTEGRITY,
} from "../src/content/faculty";

const outDir = process.argv[2];
if (!outDir) {
  console.error("Usage: bun export-data.ts <target-dir>");
  process.exit(1);
}

await mkdir(outDir, { recursive: true });

const files: Record<string, unknown> = {
  "curriculum.json": { learningJourney: LEARNING_JOURNEY, modules: MODULES },
  "projects.json": { projects: PROJECTS },
  "templates.json": { templates: TEMPLATES },
  "practice.json": {
    exercises: PRACTICE_EXERCISES,
    weeklyMiniProjects: WEEKLY_MINI_PROJECTS,
  },
  "assessments.json": { assessments: ASSESSMENTS },
  "resources.json": {
    cheatSheets: CHEAT_SHEETS,
    debugGuide: DEBUG_GUIDE,
    keyboardShortcuts: KEYBOARD_SHORTCUTS,
    vscodeExtensions: VSCODE_EXTENSIONS,
    usefulLinks: USEFUL_LINKS,
  },
  "faculty.json": {
    teachingPlans: TEACHING_PLANS,
    vivaQuestions: VIVA_QUESTIONS,
    projectRubric: RUBRIC_FULL,
    academicIntegrity: ACADEMIC_INTEGRITY,
  },
};

for (const [name, data] of Object.entries(files)) {
  await Bun.write(
    `${outDir}/${name}`,
    JSON.stringify(data, null, 2) + "\n"
  );
  console.log(`wrote ${name}`);
}
console.log("done:", Object.keys(files).length, "files");
