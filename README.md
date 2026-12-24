![Poteto Orca Starter — all-white starship banner](docs/assets/poteto-orca-starter-banner.png)

# poteto-orca-starter

A beginner-friendly, cross-platform starter kit for **Orca ADE + OpenAI Codex CLI**, grounded in Lauren Tan's (`@poteto`) **Inverted Pyramid** and **Dune** methodology (`pstack`), plus community adaptations (`ScriptedAlchemy/pstack-codex`, `yabasha/pstack-openai`).

Designed specifically for:
- **Beginners** who want a reliable, repeatable agent workflow without drowning in huge prompt libraries.
- **Windows PowerShell, macOS, and Linux** users (pure Node.js built-ins, zero `.sh`-only scripts, zero npm dependencies).
- **Limited / Gifted OpenAI API credit** users who need token-frugal skills and strict rate-limit discipline.

---

## Why the "Inverted Pyramid" Matters

Most AI setups fail because they put all their effort into long prose instructions (`AGENTS.md` walls of text) and skip deterministic enforcement. The **Inverted Pyramid** flips that priority:

1. **Layer 1–2 (Base / Widest): Hard Deterministic Guardrails** — Compiler strictness (`tsconfig.strict.json`) and ESLint rules (`eslint.dune.config.mjs`) that *automatically* block bad imports, foot-gun APIs, and excuse comments before a human ever reviews the diff.
2. **Layer 3: Runtime Verification** — Prove changes work with real commands, logs, tests, or screenshots (`$verify`) and keep user-facing flows documented in a `Feature Map`.
3. **Layer 4 (Tip / Narrowest): Token-Frugal Prose & Skills** — A tiny `AGENTS.md` (< 120 lines) and 3 progressive-disclosure skills under `.agents/skills/` so you don't burn context window or API rate limits.

---

## 3-Step Quickstart

### Step 1: Authenticate Codex CLI with your OpenAI API Key
`codex login --with-api-key` reads the API key from **stdin** (not an interactive prompt), so on Windows PowerShell pipe your key directly to avoid getting stuck at an empty prompt:
```powershell
$env:OPENAI_API_KEY="sk-..."
$env:OPENAI_API_KEY | codex login --with-api-key
```
On macOS/Linux, you can also pipe it: `printf "%s" "$OPENAI_API_KEY" | codex login --with-api-key`. (See [docs/ORCA-CODEX-SETUP.md](docs/ORCA-CODEX-SETUP.md) for detailed setup.)

### Step 2: Bootstrap Your Project
Clone or download this repo, then run the zero-dependency installer targeting your project directory:
```powershell
node scripts/init.mjs ../my-app
```
This safely copies `AGENTS.md`, `.agents/`, `templates/ts-dune-guardrails/`, and `docs/feature-map.template.md` into `../my-app` without overwriting existing files (pass `--force` to overwrite).

`eslint.dune.config.mjs` uses pure ESLint flat config with zero external plugin imports. In your target project, install the devDependencies needed to run Stage 0 checks:
```powershell
npm i -D eslint typescript
```
*(Add `typescript-eslint` if you also want ESLint to parse TypeScript-specific syntax in `.ts`/`.tsx` files.)*

### Optional: Global Skills Mode (Use Across All Projects)
If you prefer to install `$poteto-mode`, `$how`, and `$verify` once for your user account (while keeping `AGENTS.md` and Stage 0 guardrails per-repo), copy `.agents/skills/` into `~/.agents/skills/` (verified on Codex CLI):

- **Windows PowerShell:**
  ```powershell
  New-Item -ItemType Directory -Force "$HOME\.agents\skills" | Out-Null
  Copy-Item -Recurse -Force .agents\skills\* "$HOME\.agents\skills\"
  ```
- **macOS / Linux:**
  ```bash
  mkdir -p ~/.agents/skills && cp -R .agents/skills/* ~/.agents/skills/
  ```

### Step 3: Open in Orca & Run `$poteto-mode`
1. Open `../my-app` in **Orca ADE**.
2. Start a Codex session and invoke:
   ```text
   $poteto-mode Build <your feature> with a clear pass/fail check
   ```
3. Before finishing, run `$verify` to confirm all Stage 0 lint/type checks and Stage 1 runtime checks pass.

---

## Daily Workflow (4-Step Loop)

1. **Bootstrap Once per Project**: Run `node <path-to-poteto-orca-starter>/scripts/init.mjs .`, install `eslint` & `typescript`, wire `lint`/`typecheck`, and open the folder in Orca.
2. **Prompt with `$poteto-mode`**: Always state **Goal + Pass/Fail Check + Expected Evidence** (e.g., `$poteto-mode Build <feature> under features/<name>/. Pass check: lint & typecheck exit 0. Evidence: show command outputs.`).
3. **Parallelize Smartly**: Stay solo (1 chat) by default; only spin up **1–3 parallel Orca worktrees** when tasks touch completely independent directories (prevents 429 rate limits).
4. **`$verify` & Weed the Garden**: Run `$verify` before merging. Whenever Codex repeats the same mistake, tell it: *"Turn this mistake into a deterministic ESLint or TypeScript rule so it fails automatically next time."*

---

## Gifted / Low-Tier API Rate Limit Survival Guide

If you are running on gifted credits, Tier 1, or strict RPM/TPM limits:
- **Cap parallel Orca worktrees to 1–3 max.** Spawning 5+ parallel `codex` agents burns through TPM/RPM limits in seconds and triggers `429` retry storms.
- **Work solo first.** Only use `orca dispatch --agent codex` when tasks touch genuinely independent directories or files.
- **Let Stage 0 lint/tsc catch mistakes for free.** Every error caught by `eslint` or `tsc` costs **0 tokens**, whereas asking the LLM to "remember" rules in prose costs tokens on every single turn.
- **Use `$how` before editing.** Forcing the agent to trace real files and symbols first prevents multi-turn hallucination loops.

---

## Repository Structure

- `AGENTS.md` — Concise, token-frugal root rules (< 120 lines).
- `.agents/skills/` — 3 core progressive-disclosure skills:
  - `poteto-mode/SKILL.md` — Goal + Pass/Fail Check + Expected Evidence workflow router.
  - `how/SKILL.md` — Anti-hallucination code & symbol tracing.
  - `verify/SKILL.md` — Stage 1 runtime verification & Feature Map discipline.
- `templates/ts-dune-guardrails/` — Ready-to-use Stage 0 deterministic guardrails:
  - `eslint.dune.config.mjs` — Comment Ban, Directory Boundary Isolation, and `useEffect` foot-gun ban.
  - `tsconfig.strict.json` — Strict TypeScript compiler baseline.
  - `docs/feature-map.template.md` — Template for tracking user-facing flows, shortcuts, and selectors.
- `scripts/init.mjs` — Cross-platform project bootstrapper (pure Node.js).
- `scripts/self-check.mjs` — Repo integrity validator (pure Node.js).
- `docs/STAGE-0-TO-3.md` — The progression roadmap from Stage 0 solo guardrails to Stage 3 parallel software factory.
- `docs/ORCA-CODEX-SETUP.md` — Windows PowerShell / Orca ADE / Codex CLI key binding & troubleshooting (including compatible model selection).

---

## Verify This Starter Kit

Run the built-in self-check at any time:
```powershell
node scripts/self-check.mjs
```

Or paste this directly into a Codex session in Orca to have the agent verify the repo for you:
```text
Inspect the repo, run `node scripts/self-check.mjs` and `git status`, and show me the exact command outputs.
```

For the full end-to-end smoke test guide (including negative and positive ESLint/TypeScript checks), see [CONTRIBUTING.md](CONTRIBUTING.md).

> **Note:** If you run the full smoke test in a temporary `../test-my-app` folder (see `CONTRIBUTING.md`), please delete `../test-my-app` manually afterward—Orca's safety policy blocks automated deletion of external folders.

---

## License & Credits

Released under the [MIT License](LICENSE).

This project builds upon the methodology and open-source work of:
- **Lauren Tan (`@poteto`)** & **[cursor/plugins (`plugins/pstack`)](https://github.com/cursor/plugins)** — Inverted Pyramid, Dune guardrails, and `pstack` workflow.
- **[ScriptedAlchemy/pstack-codex](https://github.com/ScriptedAlchemy/pstack-codex)** — Codex CLI adaptation of `pstack`.
- **[yabasha/pstack-openai](https://github.com/yabasha/pstack-openai)** — OpenAI/Codex adaptation of `pstack`.
