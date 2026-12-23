---
name: poteto-mode
description: Structured Goal, Pass/Fail Check, and Expected Evidence workflow router for Orca ADE and Codex CLI, including solo vs. parallel worktree dispatch guidance.
---

# $poteto-mode

Use this workflow at the start of any non-trivial task to keep execution focused, deterministic, and token-frugal.

## 1. Define the Contract Upfront
Before editing files, state these three items concisely:
- **Goal**: What concrete outcome is being built or fixed.
- **Pass/Fail Check**: The exact command(s), typecheck, lint, or runtime assertion that must pass.
- **Expected Evidence**: What proof you will report (exit codes, command output, test results, or UI screenshot).

## 2. Choose Execution Mode (Solo vs. Orca Worktrees)
- **Work Solo (Default)**:
  - Single-file or tightly coupled changes.
  - Exploratory debugging where later steps depend on earlier findings.
  - When operating on limited/gifted OpenAI API credits and the task fits cleanly in one session.
- **Use `orca dispatch --agent codex` (Isolated Worktrees)**:
  - Only when work splits into **2–3 genuinely independent** modules or vertical slices with disjoint file ownership.
  - **Rate-Limit Cap**: Keep concurrent Orca worktrees to **<= 3** on gifted or low-tier API plans to avoid `429` throttling.
  - Give each dispatched agent an explicit Goal, Pass/Fail Check, and file boundary.

## 3. Execution Loop
1. If code is unfamiliar, invoke `$how` first to trace real symbols and files.
2. Make minimal, focused edits that satisfy Stage 0 guardrails (`eslint.dune.config.mjs`, `tsconfig.strict.json`).
3. If a human corrects a mistake more than once, convert that correction into a lint rule, type check, or test.
4. Before reporting completion, run `$verify` and present the **Expected Evidence** verbatim.
