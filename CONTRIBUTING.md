# Contributing & End-to-End Smoke Test

Before opening a pull request, run `node scripts/self-check.mjs` and verify the starter kit end-to-end in an isolated sibling directory.

## End-to-End Smoke Test (`../test-my-app`)

1. **Bootstrap a temporary sibling project** from the repo root:
   ```powershell
   node scripts/init.mjs ../test-my-app
   cd ../test-my-app
   ```

2. **Initialize `package.json` and install Stage 0 devDependencies**:
   ```powershell
   npm init -y
   npm i -D eslint typescript
   ```

3. **Negative Test (Comment Ban must fail)**:
   Create `src/index.ts` containing a non-URL comment:
   ```ts
   // quick workaround
   export const greet = (name: string): string => `Hello, ${name}`;
   ```
   Run ESLint with the Dune config:
   ```powershell
   npx eslint -c templates/ts-dune-guardrails/eslint.dune.config.mjs src/index.ts
   ```
   **Expected:** Exits with code `1` and reports `dune/no-comments-except-urls`.

4. **Positive Test (Lint & Typecheck must pass)**:
   Remove the `// quick workaround` comment from `src/index.ts`, then run both checks:
   ```powershell
   npx eslint -c templates/ts-dune-guardrails/eslint.dune.config.mjs src/index.ts
   npx tsc --noEmit -p templates/ts-dune-guardrails/tsconfig.strict.json
   ```
   **Expected:** Both commands exit with code `0`.

## Cleanup Note

Orca / Codex safety policies intentionally block automated deletion of external or sibling directories (`rejected: blocked by policy`). Remove `../test-my-app` manually when finished:

```powershell
cd ..
Remove-Item -Recurse -Force ./test-my-app
```
