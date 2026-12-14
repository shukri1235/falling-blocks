// The board (SPEC §4.3): BOARD_COLS columns × totalRows() rows.
// Positions are (row, col). Row 0 is the top hidden row: rows 0–1 are the hidden spawn rows,
// rows 2–21 are visible. Col 0 is the left edge. A falling piece's row number goes up.
import { BOARD_COLS, totalRows } from './constants';

export type PieceType = 'I' | 'O' | 'T' | 'S' | 'Z' | 'J' | 'L';

/** null means the cell is empty. */
export type Cell = PieceType | null;

/** board[row][col]. Readonly: change it only through setCell, which returns a new board. */
export type Board = readonly (readonly Cell[])[];

export function createBoard(): Board {
  return Array.from({ length: totalRows() }, () => Array<Cell>(BOARD_COLS).fill(null));
}

export function isInside(row: number, col: number): boolean {
  return (
    Number.isInteger(row) &&
    Number.isInteger(col) &&
    row >= 0 &&
    row < totalRows() &&
    col >= 0 &&
    col < BOARD_COLS
  );
}

function assertInside(row: number, col: number): void {
  if (!isInside(row, col)) {
    throw new RangeError(`Position (${row}, ${col}) is outside the board`);
  }
}

export function getCell(board: Board, row: number, col: number): Cell {
  assertInside(row, col);
  // isInside guarantees these indexes exist.
  return board[row]![col]!;
}

/** Returns a new board with one cell changed. The given board is not modified. */
export function setCell(board: Board, row: number, col: number, cell: Cell): Board {
  assertInside(row, col);
  return board.map((r, i) => {
    if (i !== row) return r;
    const copy = [...r];
    copy[col] = cell;
    return copy;
  });
}
