// Canvas 2D drawing. Reads game state; never changes it.
export interface Renderer {
  drawPlaceholder(text: string): void;
}

export function createRenderer(canvas: HTMLCanvasElement): Renderer {
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D not supported');

  return {
    drawPlaceholder(text) {
      canvas.width = 400;
      canvas.height = 200;
      ctx.fillStyle = '#111';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#eee';
      ctx.font = '16px sans-serif';
      ctx.fillText(text, 20, 100);
    },
  };
}
