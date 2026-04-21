import { readFile } from "node:fs/promises";
import path from "node:path";

import JSZip from "jszip";

const SKILL_ROOT = path.join(process.cwd(), "ai-first-report-card");

const FILES = [
  "README.md",
  "SKILL.md",
  "agents/openai.yaml",
  "references/scoring-rubric.md",
  "templates/report-card.md",
  "templates/report-card.schema.json",
  "samples/sample-report-card.json",
  "samples/sample-report-card.md",
  "samples/sample-repo-signals.json",
  "scripts/collect_repo_signals.py",
  "scripts/init_report_card.py",
  "scripts/render_report_card.py",
  "scripts/report_card_common.py",
  "scripts/validate_report_card.py",
];

export async function buildSkillArchive() {
  const zip = new JSZip();

  await Promise.all(
    FILES.map(async (relativePath) => {
      const fullPath = path.join(SKILL_ROOT, relativePath);
      const content = await readFile(fullPath);
      zip.file(path.join("ai-first-report-card", relativePath).replaceAll("\\", "/"), content);
    }),
  );

  return zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" });
}

