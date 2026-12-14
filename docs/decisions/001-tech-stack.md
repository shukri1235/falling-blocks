# 001: Tech stack

Status: Accepted · 2026-12-14

## Context
SPEC §8: single-player browser game, desktop Edge only, steady 60 FPS, no server,
game logic must be unit-tested. The game is small and the team is learning.

## Decision
TypeScript (strict) + Vite (dev server and build) + Vitest (tests) + HTML5 Canvas 2D.
ESLint + Prettier for code checks and formatting. No UI framework, no game engine. localStorage only.

## Consequences
- Fast startup, few dependencies, nothing to learn beyond TypeScript and Canvas.
- We write our own game loop, menus and input handling.
- Vitest shares Vite's config, so tests and the app compile the same way.
