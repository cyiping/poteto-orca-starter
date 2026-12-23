---
name: how
description: Anti-hallucination code tracing skill. Trace actual files, symbols, and tool outputs before proposing fixes or explaining behavior.
---

# $how

Never guess file paths, symbol names, config keys, or runtime behavior from memory. Trace the real codebase first.

## 1. Locate Before Reading
- Search for the exact symbol, error message, or route using fast workspace search (`rg -n` on Unix or `Select-String` / `rg -n` in PowerShell).
- Read only the relevant line ranges around each match instead of loading entire large files into context.

## 2. Verify Every Claim Against Observed Output
- **Symbols & Paths**: Confirm exact spelling and file location in files you actually read during this session.
- **Behavior**: Distinguish between what you directly observed in code/logs vs. what you inferred.
- **Dependencies & Scripts**: Read `package.json`, `tsconfig.strict.json`, or `eslint.dune.config.mjs` before assuming a script or rule exists.

## 3. Output Format
When answering "how does X work?" or diagnosing a bug:
1. Cite the exact `file:line` and symbol names observed.
2. Summarize the actual data/control flow step by step.
3. Propose the smallest fix grounded in those observed files, then hand off to `$verify`.
