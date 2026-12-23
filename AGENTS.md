# AGENTS.md — poteto-orca-starter

Token-frugal, deterministic-first rules for Orca ADE + OpenAI Codex CLI.

## 1. Inverted Pyramid Priority
1. **Deterministic Guardrails First**: Rely on `templates/ts-dune-guardrails/eslint.dune.config.mjs` and `templates/ts-dune-guardrails/tsconfig.strict.json` rather than prose reminders.
2. **Runtime Verification Second**: Prove behavior with commands, logs, tests, or screenshots before claiming done.
3. **Prose Last**: Keep instructions minimal to preserve context and API rate limits.

## 2. Core Behavioral Rules
- **Read Before Guessing**: Trace actual files, symbols, and tool outputs before proposing or editing code. Use `$how` when exploring unfamiliar code.
- **No Excuse Comments**: Never write explanatory, apologetic, or TODO comments in code. Only comments containing `http://` or `https://` reference URLs are permitted by the Dune Comment Ban.
- **Harden Repeated Corrections**: Whenever a human corrects the same mistake twice, encode the rule as a deterministic lint rule, type constraint, or test instead of adding more prose here.
- **Respect Directory Boundaries**: Keep `server/` and `client/` isolated, and prevent cross-feature imports inside `features/`.

## 3. Orca & API Rate-Limit Discipline
- **Work Solo by Default**: Handle single-feature or tightly coupled edits in one Codex session.
- **Cap Parallel Worktrees <= 3**: On gifted or low-tier OpenAI API plans, never dispatch more than 3 parallel `orca dispatch --agent codex` worktrees at once.
- **Require Goal + Pass/Fail + Evidence**: Every non-trivial task must follow `$poteto-mode` and finish with `$verify`.

## 4. Available Skills (`.agents/skills/`)
- `$poteto-mode` — `.agents/skills/poteto-mode/SKILL.md`
- `$how` — `.agents/skills/how/SKILL.md`
- `$verify` — `.agents/skills/verify/SKILL.md`
