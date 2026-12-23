#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, "..");

function printUsage() {
  console.log(
    [
      "Usage: node scripts/init.mjs <target-dir> [--force]",
      "",
      "Options:",
      "  --force    Overwrite existing files in <target-dir>",
      "  -h, --help Show this help message",
    ].join("\n")
  );
}

function parseArgs(argv) {
  let targetDir = null;
  let force = false;
  let help = false;

  for (const arg of argv) {
    if (arg === "--force") {
      force = true;
    } else if (arg === "-h" || arg === "--help") {
      help = true;
    } else if (arg.startsWith("-")) {
      throw new Error(`Unknown option: ${arg}`);
    } else if (!targetDir) {
      targetDir = arg;
    } else {
      throw new Error(`Unexpected extra argument: ${arg}`);
    }
  }

  return { targetDir, force, help };
}

function copyFileSafe(srcPath, destPath, force, stats) {
  const relDest = path.relative(process.cwd(), destPath) || destPath;
  const exists = fs.existsSync(destPath);

  if (exists && !force) {
    stats.skipped.push(relDest);
    console.log(`[skip] ${relDest} (already exists; use --force to overwrite)`);
    return;
  }

  fs.mkdirSync(path.dirname(destPath), { recursive: true });
  fs.copyFileSync(srcPath, destPath);
  if (exists) {
    stats.overwritten.push(relDest);
    console.log(`[overwrite] ${relDest}`);
  } else {
    stats.copied.push(relDest);
    console.log(`[copy] ${relDest}`);
  }
}

function copyDirSafe(srcDir, destDir, force, stats) {
  const entries = fs.readdirSync(srcDir, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);
    if (entry.isDirectory()) {
      copyDirSafe(srcPath, destPath, force, stats);
    } else if (entry.isFile()) {
      copyFileSafe(srcPath, destPath, force, stats);
    }
  }
}

function main() {
  let parsed;
  try {
    parsed = parseArgs(process.argv.slice(2));
  } catch (err) {
    console.error(`Error: ${err.message}`);
    printUsage();
    process.exit(1);
  }

  if (parsed.help) {
    printUsage();
    process.exit(0);
  }

  if (!parsed.targetDir) {
    console.error("Error: <target-dir> is required.");
    printUsage();
    process.exit(1);
  }

  const targetRoot = path.resolve(process.cwd(), parsed.targetDir);
  if (targetRoot === repoRoot) {
    console.error("Error: <target-dir> cannot be the starter kit repository itself.");
    process.exit(1);
  }

  fs.mkdirSync(targetRoot, { recursive: true });

  const stats = { copied: [], overwritten: [], skipped: [] };

  copyFileSafe(
    path.join(repoRoot, "AGENTS.md"),
    path.join(targetRoot, "AGENTS.md"),
    parsed.force,
    stats
  );
  copyDirSafe(
    path.join(repoRoot, ".agents"),
    path.join(targetRoot, ".agents"),
    parsed.force,
    stats
  );
  copyDirSafe(
    path.join(repoRoot, "templates", "ts-dune-guardrails"),
    path.join(targetRoot, "templates", "ts-dune-guardrails"),
    parsed.force,
    stats
  );
  copyFileSafe(
    path.join(repoRoot, "templates", "ts-dune-guardrails", "docs", "feature-map.template.md"),
    path.join(targetRoot, "docs", "feature-map.template.md"),
    parsed.force,
    stats
  );

  console.log("");
  console.log(
    `Done. Copied: ${stats.copied.length}, Overwritten: ${stats.overwritten.length}, Skipped: ${stats.skipped.length}`
  );
  console.log("");
  console.log("Next steps:");
  console.log(`  1. cd "${targetRoot}"`);
  console.log("  2. Install Stage 0 devDependencies (eslint.dune.config.mjs has zero external plugin imports):");
  console.log("       npm i -D eslint typescript");
  console.log("     (Add typescript-eslint if ESLint needs to parse .ts/.tsx syntax directly.)");
  console.log("  3. Review AGENTS.md and wire templates/ts-dune-guardrails/ into your project scripts.");
  console.log("  4. Authenticate Codex CLI in PowerShell (reads from stdin):");
  console.log('       $env:OPENAI_API_KEY="sk-..."');
  console.log("       $env:OPENAI_API_KEY | codex login --with-api-key");
  console.log("  5. Open the folder in Orca ADE and run: $poteto-mode");
}

main();
