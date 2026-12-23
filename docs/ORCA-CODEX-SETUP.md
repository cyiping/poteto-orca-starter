# Orca ADE + Codex CLI Setup Guide

This guide covers setting up **OpenAI Codex CLI** and **Orca ADE** on **Windows PowerShell**, **macOS**, and **Linux**, with tips for limited or gifted OpenAI API credits.

---

## 1. Prerequisites
- **Node.js 20+** (required for `scripts/init.mjs` and `scripts/self-check.mjs`).
- **Git** installed and available in your PATH.
- **OpenAI Codex CLI** installed globally (`npm install -g @openai/codex`).
- **Orca ADE** installed for managing isolated git worktrees.

---

## 2. Authenticate Codex CLI with Your API Key

`codex login --with-api-key` reads the API key from **stdin** rather than showing an interactive prompt. Piping the key avoids getting stuck at an empty terminal prompt.

### Windows PowerShell
```powershell
$env:OPENAI_API_KEY="sk-..."
$env:OPENAI_API_KEY | codex login --with-api-key
```

### macOS / Linux
```bash
printf "%s" "$OPENAI_API_KEY" | codex login --with-api-key
```

> **Tip:** Avoid storing raw API keys inside project files or `.env` files committed to Git.

---

## 3. Bootstrap a Project (Cross-Platform)

From the `poteto-orca-starter` directory, run:

```powershell
node scripts/init.mjs ../my-project
```

- Uses pure Node.js built-ins (no bash or WSL required on Windows).
- Safely skips files that already exist unless you pass `--force`.
- Copies:
  - `AGENTS.md`
  - `.agents/skills/` (`poteto-mode`, `how`, `verify`)
  - `templates/ts-dune-guardrails/` (`eslint.dune.config.mjs`, `tsconfig.strict.json`)
  - `docs/feature-map.template.md`

---

## 4. Orca Worktree Best Practices (Especially on Limited Credits)

1. **Start Solo:** Run a single Codex session in Orca for normal tasks.
2. **Cap Parallel Worktrees to 1–3:** When using `orca dispatch --agent codex`, never launch more than 3 parallel worktrees on gifted or Tier 1 API accounts.
3. **Disjoint Ownership:** Only parallelize tasks that touch separate folders (e.g., `features/search` and `features/settings`).
4. **Always Close with `$verify`:** Have each worktree agent run Stage 0 lint/typecheck and Stage 1 runtime checks before you merge its branch.

---

## 5. Troubleshooting

- **Default Model Fails on Gifted / Low-Tier API Accounts:** If Codex CLI errors out on its default model under a gifted or low-tier OpenAI API account, switch to a compatible model available on your account (for example, `GPT-6-Astra`).
