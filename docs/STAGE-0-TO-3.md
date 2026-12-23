# Roadmap: Stage 0 to Stage 3

This starter kit follows Lauren Tan's (`@poteto`) **Inverted Pyramid** model: build deterministic guardrails at the base before scaling up agent autonomy.

---

## Stage 0 — Deterministic Guardrails (Zero-Token Defense)
**Goal:** Catch structural mistakes automatically before any human or LLM reviews the code.

- **Strict TypeScript (`tsconfig.strict.json`)**: Turns on `strict`, `noUncheckedIndexedAccess`, and `exactOptionalPropertyTypes` so null/undefined bugs fail at compile time.
- **Dune ESLint Rules (`eslint.dune.config.mjs`)**:
  - **Comment Ban**: Blocks excuse or narrative comments (only `http://` / `https://` reference URLs are allowed).
  - **Directory Boundaries**: Prevents `client/` from importing `server/` (and vice versa) and stops cross-feature spaghetti imports.
  - **Foot-gun API Ban**: Blocks raw `useEffect` inside `features/` with an actionable message pointing to render-time derivation, event handlers, or `lib/`.

**Rule of Thumb:** Whenever you correct an agent twice for the same mistake, move that rule into Stage 0.

---

## Stage 1 — Local Runtime Verification (`$verify`)
**Goal:** Never accept "it looks right" as proof.

- Every change must end with a real execution check: test suite, CLI dry-run, or live UI check.
- Keep user-facing flows, shortcuts, and `data-testid` selectors up to date in your **Feature Map** (`docs/feature-map.template.md`).
- Use `$how` before editing unfamiliar code so the agent traces real symbols instead of guessing.

---

## Stage 2 — Evals & Hardening
**Goal:** Turn recurring bugs into permanent regression tests.

- Add unit/integration tests for edge cases discovered during Stage 1.
- Add small evals or smoke scripts for critical CLI/API flows so future agent runs cannot silently regress them.
- Keep `AGENTS.md` under 120 lines; prune prose rules that are now enforced by lint or tests.

---

## Stage 3 — Orca Multi-Worktree Factory (Rate-Limit Safe)
**Goal:** Scale throughput safely using isolated git worktrees in Orca ADE.

- Dispatch parallel agents with `orca dispatch --agent codex` **only** when tasks have disjoint file ownership (e.g., `features/auth/` vs `features/billing/`).
- **Gifted / Low-Tier API Cap:** Keep concurrent worktrees to **1–3 max** so you don't trigger `429` rate-limit storms.
- Every worktree agent runs `$poteto-mode` (Goal + Pass/Fail Check + Expected Evidence) and must pass Stage 0 + Stage 1 checks before merging.
