# Changelog

All notable changes to `poteto-orca-starter` will be documented in this file.

## [0.1.0] - 2026-12-23

### Added
- Root `AGENTS.md` (< 120 lines) with Inverted Pyramid and API rate-limit discipline.
- 3 progressive-disclosure skills under `.agents/skills/`: `poteto-mode`, `how`, and `verify`.
- Stage 0 deterministic guardrails under `templates/ts-dune-guardrails/` (`eslint.dune.config.mjs`, `tsconfig.strict.json`, and `docs/feature-map.template.md`).
- Cross-platform zero-dependency CLI scripts (`scripts/init.mjs` and `scripts/self-check.mjs`).
- Beginner guides (`docs/STAGE-0-TO-3.md`, `docs/ORCA-CODEX-SETUP.md`, and `CONTRIBUTING.md`).
- GitHub Actions cross-platform CI (`ubuntu-latest` and `windows-latest`), Issue/PR templates, and `package.json` for `npx` support.
