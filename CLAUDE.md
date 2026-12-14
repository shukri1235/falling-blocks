# Falling Blocks (working title)

A browser falling-block puzzle game. The spec is docs/SPEC.md: read it before starting a feature.

# Commands

- Dev server: npm run dev
- Build: npm run build (typecheck, then a Vite production build)
- All tests: npm test
- One test file: npx vitest run src/game/constants.test.ts
- Tests in watch mode: npm run test:watch
- Typecheck: npm run typecheck
- Lint: npm run lint (ESLint, then a Prettier check)
- Fix formatting: npm run format

# Architecture

- src/game/: game logic only (board, pieces, rules, scoring). Plain functions, no DOM,
  canvas, timers or storage. ESLint enforces this (see docs/decisions/002-logic-render-split.md).
- src/render/: Canvas 2D drawing. Reads game state and never changes it.
- src/input/: turns keys into game actions.
- src/main.ts: connects input → game → render.
- Tests sit next to the code they cover: src/game/foo.ts → src/game/foo.test.ts.

# Workflow

- Never commit to main. One issue = one branch = one PR.
  The single exception is the initial project scaffold commit, which goes on main.
- Never merge PRs. The user reviews and merges every PR on GitHub. main is protected:
  merging needs a PR with the CI "check" job green.
- Branch names: feat/<issue>-<slug> or fix/<issue>-<slug>
- Commit messages: feat: ..., fix: ..., test: ..., chore: ... and reference the issue (#12)
- Game logic in src/game/ must have unit tests. Write the failing test first.
- Never edit or delete tests just to make them pass.
- A Stop hook (.claude/hooks/stop-checks.mjs) runs typecheck, tests and lint before you
  finish a reply and blocks you if any of them fail. Fix the cause; don't work around the hook.

# Working style

- Keep solutions simple. Don't add features, abstractions or dependencies the issue
  didn't ask for; suggest them instead.
- When you say what the code does or doesn't do, cite file:line. If you're unsure,
  say so instead of guessing.
- If my request conflicts with docs/SPEC.md, point it out before doing it.
- Record big, hard-to-reverse decisions as a short ADR in docs/decisions/.

# Environment

- Windows. Use forward slashes in paths in scripts and config.

# Notes for the user

- I'm learning. After each change, explain what you did in plain words.
