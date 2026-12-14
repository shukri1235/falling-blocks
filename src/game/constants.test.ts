import { describe, expect, it } from 'vitest';
import { BOARD_COLS, totalRows } from './constants';

describe('board constants', () => {
  it('is 10 wide with 20 visible + 2 hidden rows', () => {
    expect(BOARD_COLS).toBe(10);
    expect(totalRows()).toBe(22);
  });
});
