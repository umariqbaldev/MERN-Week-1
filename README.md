# MERN-Week-1

A Node CLI project for CMIT Week 1, built with modern JavaScript and strict TypeScript.

## Assignment 4 — Tooling & collaboration

Problems solved: **P1** (warm-up), **P4–P6** (core), **P7–P8** (challenge).

- **P1:** conventional commit examples with semver mapping — `docs/commit-conventions.md`
  (and every commit in this repo follows the convention).
- **P4:** a deliberate merge conflict, manufactured and cleanly resolved — see the
  merge commit in this branch's history (`git log --graph`); both sides' intents
  survive in the final tagline, no conflict markers remain.
- **P5:** shared ESLint + Prettier config (`eslint.config.js`, `.prettierrc`) used by
  all Week 1 projects; `npm run lint` fails on any warning (`--max-warnings=0`).
  `.gitignore` excludes `node_modules`/`dist`/`.env` but keeps `.env.example`.
- **P6:** review guide with a concrete must-fix + nit example and a tone rewrite —
  `docs/pr-review-guide.md`; the live review happens on a teammate's PR.
- **P7:** committed pre-commit hook (`.githooks/pre-commit`, activated by the
  `prepare` script) that blocks commits when lint or typecheck fail.
- **P8:** six-section PR template — `.github/pull_request_template.md` — auto-fills
  every new PR's description.

Setup: `npm install` (installs dev tools and activates the pre-commit hook), then
`npm run lint` / `npm run format`.
