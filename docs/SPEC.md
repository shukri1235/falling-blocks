# Falling-Block Puzzle Game: Product Spec v1.0

| | |
|---|---|
| **Status** | Draft, ready for review |
| **Date** | 2026-12-14 |
| **Working title** | "Browser Tetris" (placeholder; see [Open questions](#12-open-questions)) |

---

## 1. Overview

This is a single-player falling-block puzzle game that runs in a desktop web browser. Players start from a main menu. They then guide falling pieces made of four blocks into a 10-wide well and clear full horizontal lines to score points. The game speeds up as the player clears more lines and ends when the stack reaches the top.

v1.0 aims to be **small, polished and complete**: one game mode with solid modern controls, sound, settings, and a saved best score.

> **Naming note:** "Tetris" is a registered trademark. Before anything is published, the game needs an original name, logo and artwork. Internally, "Tetris" is fine as a description.

## 2. Goals and non-goals

**Goals**
- A playable, bug-free Marathon mode that feels responsive (steady 60 FPS, predictable input).
- A clear menu flow: main menu → play → pause / game over → back to menu.
- Settings and the best score are kept between visits.
- Core game logic is unit-tested and kept separate from rendering and input.

**Non-goals (v1.0)**
- Competitive or esports-level accuracy (full SRS, T-spins and so on).
- Mobile, touch, gamepad, or any browser other than Edge.
- Anything that needs a server.

## 3. Glossary

| Term | Meaning |
|---|---|
| **Piece / tetromino** | One of the 7 shapes: I, O, T, S, Z, J, L. |
| **Well / board** | The play field: 10 columns × 20 visible rows. |
| **Soft drop** | Makes the piece fall faster while the key is held. |
| **Hard drop** | Drops the piece instantly to its landing spot and locks it. |
| **Ghost piece** | An outline showing where the current piece will land. |
| **Hold** | Puts the current piece aside to swap it in later. |
| **Lock delay** | A short grace time after a piece lands, before it locks in place. |
| **7-bag** | Randomizer that deals all 7 pieces in random order, then reshuffles. |
| **DAS / ARR** | Delayed Auto Shift / Auto Repeat Rate: how held left/right keys repeat. |
| **Top-out** | Game over: a new piece cannot appear because the stack is too high. |

## 4. v1.0 features

### 4.1 Main menu
The game opens on the main menu. Items, in order:
1. **Play**: starts a Marathon game (with a 3-2-1 countdown).
2. **High Score**: shows the saved best record (see §7).
3. **Controls / How to play**: shows the current key bindings and a short rules summary.
4. **Settings**: volumes and key remapping (see §4.6).

Navigate with W/S or ↑/↓, choose with Enter, and go back with Esc.

### 4.2 Game mode: Marathon (only mode)
- Endless: the game goes on until the player tops out.
- Starts at level 1. The level goes up every 10 lines (see §6).

### 4.3 Board and pieces
- Visible board of **10 × 20** cells, plus **2 hidden rows** above it where pieces spawn.
- The 7 standard tetrominoes with standard colors: I cyan, O yellow, T purple, S green, Z red, J blue, L orange.
- Pieces spawn centered horizontally at the top.
- **Top-out:** the game ends when a new piece overlaps existing blocks at spawn, or when a piece locks entirely inside the hidden rows.

### 4.4 Core rules ("modern-lite")
| Feature | v1.0 behavior |
|---|---|
| Randomizer | **7-bag** |
| Next preview | Shows the next **3** pieces |
| Hold | One hold slot. You can hold **once per piece**; holding again is allowed only after the current piece locks. |
| Ghost piece | Always shown (no toggle in v1.0) |
| Hard drop | Yes; locks at once |
| Soft drop | Yes; about 20× gravity while held |
| Rotation | Clockwise and counter-clockwise |
| Wall kicks | **Simple kicks:** when a rotation is blocked, try shifting the piece by (−1, 0), (+1, 0), then (0, −1 up). The I piece also tries (−2, 0) and (+2, 0). If none fits, the rotation fails. *Not* full SRS kick tables. |
| Lock delay | **500 ms** once a piece rests on something. A successful move or rotation resets it, with **at most 15 resets** per piece, so a piece can't stall forever. |
| T-spins / combos / back-to-back | Not in v1.0 |

### 4.5 Game flow screens
- **3-2-1 countdown** before play starts and every time play resumes from pause.
- **Pause menu** (Esc): Resume / Restart / Quit to main menu. **The board is hidden while paused**, so pausing can't be used to plan moves. Music is ducked or paused.
- **Auto-pause:** the game pauses on its own when the browser tab or window loses focus (`visibilitychange` / `blur`).
- **Game over screen:** shows final score, lines and level, plus a **"New best!"** badge if the score beat the saved record. Buttons: Play again / Main menu.
- **Restart** and **Quit** from the pause menu ask "Are you sure?" first, so progress isn't lost by accident.

### 4.6 Settings
| Setting | Details |
|---|---|
| Music volume | Slider 0–100% (0 = muted). Default 70%. |
| SFX volume | Slider 0–100% (0 = muted). Default 80%. |
| Key remapping | Rebind every game action in §5. Click an action, then press the new key. A key can't be bound to two actions: the conflict is shown and the change is refused. **"Reset to defaults"** button. |

Settings take effect at once and are saved automatically.

### 4.7 Audio
- **Sound effects:** move, rotate, hard drop / lock, line clear (1–3 lines), 4-line clear (its own sound), level up, game over, menu select.
- **Music:** **one** short looping background tune.
- **All audio is generated in code** with the Web Audio API: no audio files, so no licences are needed.
- Following browser autoplay rules, audio starts only after the player's first interaction (for example, the first key press on the menu).

### 4.8 Visual style
- Clean, **flat blocks** with a subtle bevel, standard piece colors, and a dark background.
- The ghost piece is drawn as a faint outline in the piece's color.
- A simple **flash** on cleared lines (about 150–250 ms) before they collapse.
- **HUD:** score, level, lines, best score, hold box (dimmed when hold is used up), next-3 queue.

### 4.9 Persistence (localStorage)
- Settings (volumes).
- Key bindings.
- The best record (§7).
- If saved data is missing or corrupt, the game quietly falls back to defaults and does not crash.

## 5. Controls

### 5.1 In-game defaults (all remappable)
| Action | Default key |
|---|---|
| Move left | **A** |
| Move right | **D** |
| Soft drop | **S** |
| Hard drop | **W** |
| Rotate counter-clockwise | **J** |
| Rotate clockwise | **K** |
| Hold | **L** |
| Pause / resume | **Esc** |

- **Auto-repeat:** holding A/D waits a fixed **170 ms** (DAS), then repeats every **50 ms** (ARR). These are fixed in v1.0 and can't be changed in Settings.
- Esc always opens the pause menu, even if the pause action is rebound to another key, so the player can never get stuck.

### 5.2 Menus
- W / S or ↑ / ↓: move the selection.
- Enter: choose.
- Esc: go back or close.

## 6. Scoring and levels

### 6.1 Points
| Event | Points |
|---|---|
| Single (1 line) | 100 × level |
| Double (2 lines) | 300 × level |
| Triple (3 lines) | 500 × level |
| 4-line clear | 800 × level |
| Soft drop | 1 per cell dropped |
| Hard drop | 2 per cell dropped |

No back-to-back, combo or T-spin bonuses in v1.0. Line-clear points use the level **before** any level-up that the clear causes.

**Examples:** a 4-line clear at level 3 earns 2,400 points. A hard drop of 15 cells earns 30 points.

### 6.2 Levels and speed
- Start at **level 1**. **+1 level for every 10 lines** cleared (level = 1 + floor(lines / 10)).
- Gravity (time for the piece to fall one row) comes from a fixed table. The proposed starting point is the common guideline formula `seconds per row = (0.8 − (level − 1) × 0.007) ^ (level − 1)`. Final values are an open question.
- Speed **stops increasing after level 15**, but the level counter and the game keep going (endless).

## 7. High score (single best record)
- The game saves **one** record: the **best score ever**, with the **lines** and **level** of that game.
- It is replaced only when a new game's final score is **higher**.
- No player names and no top-10 table.
- **High Score screen** (from the main menu) shows Score / Lines / Level, or "No score yet". It has a **Reset** button, which asks for confirmation first.
- The HUD shows the current best during play.

## 8. Technical requirements
| Area | Decision |
|---|---|
| Language | TypeScript |
| Rendering | HTML5 Canvas 2D (menus may be HTML/CSS over the canvas) |
| Build / dev server | Vite |
| Unit tests | Vitest |
| Frameworks | None (no React, no game engine) |
| Target browser | **Latest Microsoft Edge, desktop only** |
| Performance | Steady **60 FPS**; frame-rate-independent game timing (based on time between frames) |
| Storage | `localStorage` only; no backend |

**Architecture guidelines**
- **Game logic is "pure":** board, pieces, rotation, collision, line clears, scoring, levels and the randomizer have no DOM or canvas code, so they can be unit-tested.
- **Separate layers:** input (keys → actions) → game state update → renderer. Audio reacts to game events.
- The randomizer takes an injectable random source so tests can be deterministic.

**Must have unit tests:** collision, rotation and each kick case, line detection and removal, scoring table, level calculation, 7-bag (each 7 pieces dealt contain every piece exactly once), hold rules, top-out detection, best-record update rule.

## 9. Out of scope for v1.0
- Touch / mobile layout, gamepad support.
- Browsers other than Edge (they may work, but are not tested or supported).
- Online leaderboards, accounts, any backend.
- Game modes other than Marathon (no Sprint or Ultra).
- Full SRS kick tables, T-spin detection, back-to-back and combo bonuses.
- Ghost-piece toggle, DAS/ARR tuning, start-level select.
- Player names, top-10 tables, game history.
- Multiplayer of any kind.
- More than one music track; neon, particle or other visual themes.

## 10. Later list (post-v1.0 ideas, not committed)
1. **Sprint** (clear 40 lines, against the clock) and **Ultra** (2-minute score attack) modes.
2. Official support for Chrome, Firefox and Safari.
3. Touch controls and a responsive mobile layout.
4. Gamepad support (Gamepad API).
5. Full SRS rotation, T-spins, back-to-back and combo scoring.
6. Settings for DAS/ARR, a ghost-piece toggle, and start-level select.
7. Top-10 local scores with names, plus last-game stats.
8. More music tracks and visual themes (for example neon or pixel).
9. Accessibility: colorblind-friendly palette or patterns, reduced-motion option, screen-reader-friendly menus.
10. PWA / offline install.

## 11. Acceptance criteria (v1.0 "done" checklist)
- [ ] Loading the page shows the main menu with Play, High Score, Controls / How to play, Settings.
- [ ] Play shows a 3-2-1 countdown, then a Marathon game starts at level 1, score 0.
- [ ] Every default key in §5.1 performs its action.
- [ ] Holding A or D auto-repeats after about 170 ms at about 50 ms intervals.
- [ ] Over each group of 7 pieces dealt from the bag, every piece type appears exactly once.
- [ ] The next 3 pieces and the hold piece are shown; hold works only once per piece.
- [ ] The ghost piece always matches the hard-drop landing spot.
- [ ] A blocked rotation next to a wall succeeds when a simple kick fits, and fails otherwise.
- [ ] Clearing 4 lines at level 3 adds 2,400 points; hard-dropping 15 cells adds 30.
- [ ] Clearing 10 lines raises the level to 2 and the pieces fall faster.
- [ ] Esc pauses the game and **hides the board**; Resume shows a countdown before play continues.
- [ ] Switching browser tabs during play pauses the game automatically.
- [ ] Topping out shows the game over screen with score, lines and level.
- [ ] Beating the best score shows "New best!", and the record survives a page reload.
- [ ] A lower score does **not** replace the saved best.
- [ ] Volume sliders change music and SFX volume separately, and survive a reload.
- [ ] Remapping a key works in game, refuses duplicate bindings, and "Reset to defaults" restores §5.1.
- [ ] Corrupt or missing localStorage data falls back to defaults without errors.
- [ ] Runs at a steady 60 FPS in the latest desktop Edge.
- [ ] All core-logic unit tests in §8 pass.

## 12. Open questions
1. **Final game name and logo** (must not use the "Tetris" trademark if published).
2. **Gravity table:** confirm the proposed formula or set hand-tuned values per level.
3. ~~**Music source:** compose an original track or pick a royalty-free one; record its license.~~ **Answered:** generated in code (see §4.7).
4. ~~**Sound effect source:** make our own or use a CC0 pack.~~ **Answered:** generated in code (see §4.7).
