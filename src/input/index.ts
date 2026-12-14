// Keyboard input: maps keys to game actions (SPEC §5). Not implemented yet.
export interface Input {
  dispose(): void;
}

export function createInput(target: Window): Input {
  const onKeyDown = (_e: KeyboardEvent): void => {
    // TODO: translate key presses into game actions.
  };
  target.addEventListener('keydown', onKeyDown);
  return {
    dispose() {
      target.removeEventListener('keydown', onKeyDown);
    },
  };
}
