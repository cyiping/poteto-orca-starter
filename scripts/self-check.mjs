#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, "..");

const results = [];

function record(passed, label, detail = "") {
  results.push({ passed, label, detail });
  const tag = passed ? "[PASS]" : "[FAIL]";
  console.log(`${tag} ${label}${detail ? ` — ${detail}` : ""}`);
}

function parseFrontmatter(content) {
  const normalized = content.replace(/\r\n/g, "\n");
  if (!normalized.startsWith("---\n")) {
    return null;
  }
  const endIdx = normalized.indexOf("\n---\n", 4);
  if (endIdx === -1) {
    return null;
  }
  const block = normalized.slice(4, endIdx);
  const fields = {};
  for (const rawLine of block.split("\n")) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const colonIdx = line.indexOf(":");
    if (colonIdx === -1) continue;
    const key = line.slice(0, colonIdx).trim();
    const val = line.slice(colonIdx + 1).trim().replace(/^["']|["']$/g, "");
    fields[key] = val;
  }
  return fields;
}

function findSkillFiles(dir) {
  const found = [];
  if (!fs.existsSync(dir)) return found;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      found.push(...findSkillFiles(fullPath));
    } else if (entry.isFile() && entry.name === "SKILL.md") {
      found.push(fullPath);
    }
  }
  return found;
}

function checkReferencedPaths() {
  const requiredPaths = [
    "LICENSE",
    "README.md",
    "AGENTS.md",
    ".agents/skills/poteto-mode/SKILL.md",
    ".agents/skills/how/SKILL.md",
    ".agents/skills/verify/SKILL.md",
    "templates/ts-dune-guardrails/eslint.dune.config.mjs",
    "templates/ts-dune-guardrails/tsconfig.strict.json",
    "templates/ts-dune-guardrails/docs/feature-map.template.md",
    "docs/STAGE-0-TO-3.md",
    "docs/ORCA-CODEX-SETUP.md",
    "scripts/init.mjs",
    "scripts/self-check.mjs",
  ];

  const missing = requiredPaths.filter(
    (rel) => !fs.existsSync(path.join(repoRoot, rel))
  );
  record(
    missing.length === 0,
    "Required & referenced paths exist",
    missing.length === 0 ? `${requiredPaths.length} paths verified` : `Missing: ${missing.join(", ")}`
  );
}

function checkAgentsLineCount() {
  const agentsPath = path.join(repoRoot, "AGENTS.md");
  if (!fs.existsSync(agentsPath)) {
    record(false, "AGENTS.md line count < 120", "AGENTS.md not found");
    return;
  }
  const lines = fs.readFileSync(agentsPath, "utf8").replace(/\r\n/g, "\n").split("\n").length;
  record(lines < 120, "AGENTS.md line count < 120", `${lines} lines`);
}

function checkSkillFrontmatter() {
  const skillsDir = path.join(repoRoot, ".agents", "skills");
  const skillFiles = findSkillFiles(skillsDir);
  if (skillFiles.length === 0) {
    record(false, "SKILL.md frontmatter validation", "No SKILL.md files found");
    return;
  }

  for (const skillPath of skillFiles) {
    const rel = path.relative(repoRoot, skillPath).replace(/\\/g, "/");
    const content = fs.readFileSync(skillPath, "utf8");
    const fm = parseFrontmatter(content);
    const valid = Boolean(fm && fm.name && fm.description);
    record(
      valid,
      `Frontmatter valid: ${rel}`,
      valid ? `name="${fm.name}"` : "Missing YAML frontmatter with name and description"
    );
  }
}

function checkEslintSyntax() {
  const eslintPath = path.join(repoRoot, "templates", "ts-dune-guardrails", "eslint.dune.config.mjs");
  try {
    execFileSync(process.execPath, ["--check", eslintPath], { stdio: "pipe" });
    record(true, "eslint.dune.config.mjs syntax check", "node --check passed");
  } catch (err) {
    record(false, "eslint.dune.config.mjs syntax check", err.stderr?.toString() || err.message);
  }
}

function checkTsconfigJson() {
  const tsconfigPath = path.join(repoRoot, "templates", "ts-dune-guardrails", "tsconfig.strict.json");
  try {
    JSON.parse(fs.readFileSync(tsconfigPath, "utf8"));
    record(true, "tsconfig.strict.json JSON parse", "valid JSON");
  } catch (err) {
    record(false, "tsconfig.strict.json JSON parse", err.message);
  }
}

function main() {
  checkReferencedPaths();
  checkAgentsLineCount();
  checkSkillFrontmatter();
  checkEslintSyntax();
  checkTsconfigJson();

  const failed = results.filter((r) => !r.passed).length;
  console.log("");
  console.log(`Summary: ${results.length - failed}/${results.length} checks passed.`);
  process.exit(failed === 0 ? 0 : 1);
}

main();
