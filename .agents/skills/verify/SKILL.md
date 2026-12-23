---
name: verify
description: Stage 1 Runtime Verification and Feature Map discipline. Prove changes work with real commands, logs, or screenshots before claiming done.
---

# $verify

Never claim a task is complete based solely on reading code or writing edits. Prove it works after your final edit.

## 1. Stage 0 Checks (Static Guardrails)
Run the project's deterministic checks after your final edit:
- Typecheck (e.g., `npx tsc --noEmit -p tsconfig.strict.json`)
- Lint (e.g., `npx eslint -c eslint.dune.config.mjs .`)

If any check fails, fix the root cause (never silence errors with excuse comments or `any` casts).

## 2. Stage 1 Checks (Runtime Verification)
Run at least one real execution check matching the change:
- Unit/integration tests for the modified behavior.
- CLI dry-run or script execution with observed exit code `0`.
- For UI changes: start the app and verify rendered output, console errors, and user flow (or capture a screenshot).

## 3. Feature Map Discipline
When adding or changing a user-facing flow, keyboard shortcut, or key DOM selector:
- Update the project's Feature Map (seeded from `templates/ts-dune-guardrails/docs/feature-map.template.md` into `docs/feature-map.template.md` or `docs/FEATURE-MAP.md`).
- Record the flow name, entry point, expected outcome, and verification command.

## 4. Reporting Rules
- Report **only** commands you ran *after* your final edit.
- Include exact exit codes and key output lines.
- If a check was not run or failed, state that explicitly.
