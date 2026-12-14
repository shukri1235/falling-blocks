# 002: Keep game logic separate from rendering and input

Status: Accepted · 2026-12-14

## Context
SPEC §8 requires unit-tested game logic. Logic mixed with canvas or DOM code
can't be tested without a browser.

## Decision
src/game/ holds plain functions only. src/render/ draws, src/input/ maps keys to actions,
src/main.ts connects them. eslint.config.js enforces this for src/game/**:
`no-restricted-imports` blocks render/input/audio, and `no-restricted-globals`
blocks window, document, localStorage, requestAnimationFrame, performance and navigator.

## Consequences
- All rules are tested in Node, fast and deterministic (randomness is passed in).
- Time is passed into game functions; they never read the clock.
- npm run lint fails if logic reaches into the browser.
