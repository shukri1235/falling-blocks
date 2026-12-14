import { describe, expect, it } from 'vitest';
import { createBoard, getCell, isInside, setCell } from './board';
import type { Board, PieceType } from './board';

const PIECES: PieceType[] = ['I', 'O', 'T', 'S', 'Z', 'J', 'L'];

// Freeze the board and every row, so any attempt to change them throws.
function deepFreeze(board: Board): Board {
  board.forEach((row) => Object.freeze(row));
  return Object.freeze(board);
}

function copy(board: Board): (string | null)[][] {
  return board.map((row) => [...row]);
}

describe('createBoard', () => {
  it('has 22 rows of 10 empty cells', () => {
    const board = createBoard();
    expect(board).toHaveLength(22);
    for (const row of board) {
      expect(row).toHaveLength(10);
      expect(row.every((cell) => cell === null)).toBe(true);
    }
  });
});

describe('isInside', () => {
  it.each([
    [0, 0],
    [21, 9],
    [1, 4], // hidden spawn row
    [2, 0], // first visible row
  ])('(%d, %d) is inside', (row, col) => {
    expect(isInside(row, col)).toBe(true);
  });

  it.each([
    [-1, 0],
    [0, -1],
    [22, 0],
    [0, 10],
    [0.5, 0],
    [0, 0.5],
    [NaN, 0],
    [0, NaN],
  ])('(%d, %d) is outside', (row, col) => {
    expect(isInside(row, col)).toBe(false);
  });
});

describe('getCell', () => {
  it('returns null on an empty board', () => {
    const board = createBoard();
    expect(getCell(board, 0, 0)).toBeNull();
    expect(getCell(board, 21, 9)).toBeNull();
  });

  it('reads back a piece that was set', () => {
    const board = setCell(createBoard(), 5, 3, 'T');
    expect(getCell(board, 5, 3)).toBe('T');
  });

  it.each([
    [-1, 0],
    [22, 0],
    [0, -1],
    [0, 10],
    [0.5, 0],
    [NaN, 0],
  ])('throws for (%d, %d)', (row, col) => {
    expect(() => getCell(createBoard(), row, col)).toThrow(RangeError);
  });
});

describe('setCell', () => {
  it('puts the piece at that spot and leaves every other cell empty', () => {
    const board = setCell(createBoard(), 10, 4, 'Z');
    board.forEach((row, r) =>
      row.forEach((cell, c) => {
        expect(cell).toBe(r === 10 && c === 4 ? 'Z' : null);
      }),
    );
  });

  it('can empty a cell again', () => {
    const filled = setCell(createBoard(), 3, 3, 'O');
    expect(getCell(setCell(filled, 3, 3, null), 3, 3)).toBeNull();
  });

  it.each(PIECES)('stores piece %s', (piece) => {
    expect(getCell(setCell(createBoard(), 0, 0, piece), 0, 0)).toBe(piece);
  });

  it('keeps both cells when setting twice in the same row', () => {
    const once = setCell(createBoard(), 7, 1, 'J');
    const twice = setCell(once, 7, 8, 'L');
    expect(getCell(twice, 7, 1)).toBe('J');
    expect(getCell(twice, 7, 8)).toBe('L');
  });

  it('never changes the board it was given', () => {
    const original = deepFreeze(setCell(createBoard(), 4, 4, 'S'));
    const before = copy(original);
    const next = setCell(original, 4, 5, 'I');
    expect(copy(original)).toEqual(before);
    expect(next).not.toBe(original);
    expect(getCell(original, 4, 5)).toBeNull();
  });

  it.each([
    [-1, 0],
    [22, 0],
    [0, -1],
    [0, 10],
    [0, 0.5],
  ])('throws for (%d, %d)', (row, col) => {
    expect(() => setCell(createBoard(), row, col, 'T')).toThrow(RangeError);
  });
});
