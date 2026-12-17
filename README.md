# Falling Blocks

[![CI](https://github.com/shukri1235/falling-blocks/actions/workflows/ci.yml/badge.svg)](https://github.com/shukri1235/falling-blocks/actions/workflows/ci.yml)

A falling-block puzzle game for the desktop browser, built with TypeScript and Canvas 2D. "Falling Blocks" is a working title.

## Status

**Work in progress, not playable yet.** The work is split into three sprints ([milestones](https://github.com/shukri1235/falling-blocks/milestones)):

1. **Pieces fall:** board, pieces, movement, drawing, keyboard. _In progress: the board model is done._
2. **Playable game:** rotation, line clears, scoring, hold, pause, game over.
3. **Menus and polish:** menus, high score, settings, audio.

## What v1.0 will be

The full plan is in [docs/SPEC.md](docs/SPEC.md).

- One endless Marathon mode that speeds up every 10 lines.
- Modern basics: a 7-bag randomizer, hold, a next-3 preview, a ghost piece, simple wall kicks and lock delay.
- Menus, a saved best score, volume settings and key remapping, all kept in localStorage.
- All sound and music generated in code with the Web Audio API, so there are no audio files to license.
- Desktop Microsoft Edge, at a steady 60 FPS.

## How it's built

This project is how I'm learning to do AI-assisted development with Claude Code properly: which documents need to exist before any code is written, and how a DevOps pipeline works with an AI agent inside it. Claude Code does most of the coding. I plan the work with it, make the decisions, and review every change before it reaches `main`.

1. **Plan.** The spec, sprints and issues are drafted together with Claude, and I decide what goes in. Each issue has acceptance criteria.
2. **Record decisions.** Big, hard-to-reverse choices are written up as short ADRs in [docs/decisions/](docs/decisions/).
3. **Set the rules.** [CLAUDE.md](CLAUDE.md) holds the rules Claude Code works under: one issue = one branch = one PR, test-first for game logic, never edit a test just to make it pass, and never commit to or merge into `main`. It also explains each change in plain words, because learning is part of the point.
4. **Check automatically.** The `.claude/` folder holds a hook that runs typecheck, tests and lint before Claude Code can finish a reply, and a reviewer agent that checks each branch against its issue's acceptance criteria.
5. **Review and merge.** GitHub Actions runs lint, typecheck, tests and a build on every PR. `main` is protected, and I review and merge every PR myself.

Game logic in `src/game/` is plain functions with no DOM, canvas, timers or storage. ESLint enforces this ([ADR 002](docs/decisions/002-logic-render-split.md)), so every rule can be unit-tested quickly in Node.

## Before any code: the documents

These were drafted together with Claude, and I decided what went in. They exist so the agent builds what was agreed, not what it guesses.

| Document                                                      | What it's for                                                                                                                                                               |
| ------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [docs/SPEC.md](docs/SPEC.md)                                  | What v1.0 is, what's out of scope, and a "done" checklist.                                                                                                                  |
| [docs/decisions/](docs/decisions/)                            | ADRs: short records of big, hard-to-reverse choices and why they were made.                                                                                                 |
| [CLAUDE.md](CLAUDE.md)                                        | The rules Claude Code works under: commands, architecture, one issue = one branch = one PR, test-first for game logic, never edit a test just to make it pass, never merge. |
| [Issues](https://github.com/shukri1235/falling-blocks/issues) | One small piece of work each, with acceptance criteria, grouped into sprint milestones.                                                                                     |

## The pipeline

Each issue goes through the same steps:

1. **Branch.** Claude Code works on its own branch, never on `main`.
2. **Test first.** Game logic gets a failing unit test before the code that makes it pass.
3. **Local checks.** A hook in `.claude/` runs typecheck, tests and lint before Claude Code can finish a reply, and blocks it if anything fails.
4. **Review against the issue.** A reviewer agent (`.claude/agents/reviewer.md`) checks the branch against the issue's acceptance criteria and reports gaps.
5. **CI.** GitHub Actions runs lint, typecheck, tests and a build on every pull request.
6. **Merge.** `main` is protected: a PR can only be merged with CI green, and I review and merge every PR myself.

## Tech

TypeScript (strict) · Vite · Vitest · HTML5 Canvas 2D · ESLint + Prettier · GitHub Actions. No framework and no game engine.

## Run it

Needs [Node.js](https://nodejs.org) (CI uses version 24).

```bash
npm install
npm run dev     # start the dev server
npm test        # run the unit tests
npm run lint    # ESLint, then a Prettier check
```
