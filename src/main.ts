// Entry point: wires input -> game state -> renderer. Game loop not implemented yet.
import { BOARD_COLS, VISIBLE_ROWS } from './game';
import { createRenderer } from './render';
import { createInput } from './input';

const canvas = document.querySelector<HTMLCanvasElement>('#game');
if (!canvas) throw new Error('Missing #game canvas');

const renderer = createRenderer(canvas);
createInput(window);
renderer.drawPlaceholder(`${BOARD_COLS} × ${VISIBLE_ROWS} — not implemented yet`);
