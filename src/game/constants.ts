// Board dimensions from SPEC §4.3.
export const BOARD_COLS = 10;
export const VISIBLE_ROWS = 20;
export const HIDDEN_ROWS = 2;

export function totalRows(): number {
  return VISIBLE_ROWS + HIDDEN_ROWS;
}
