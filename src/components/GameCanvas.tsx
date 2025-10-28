import { useEffect, useRef } from "react";
import type { GameState } from "../types";
import {
  PIXEL_SIZE,
  CANVAS_WIDTH,
  CANVAS_HEIGHT,
  VIEWPORT_HEIGHT,
  COLORS,
} from "../constants";

interface GameCanvasProps {
  gameState: GameState;
  onMouseDown: (e: React.MouseEvent<HTMLCanvasElement>) => void;
  onMouseUp: () => void;
  onMouseMove: (e: React.MouseEvent<HTMLCanvasElement>) => void;
}

const GameCanvas = ({
  gameState,
  onMouseDown,
  onMouseUp,
  onMouseMove,
}: GameCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Clear canvas
    ctx.fillStyle = COLORS.background;
    ctx.fillRect(0, 0, CANVAS_WIDTH, VIEWPORT_HEIGHT);

    // Save context and apply camera offset
    ctx.save();
    ctx.translate(0, -gameState.camera.y);

    // Draw grid in edit mode
    if (gameState.mode === "edit") {
      ctx.strokeStyle = COLORS.grid;
      ctx.lineWidth = 0.5;

      // Only draw grid in visible area
      const startY = Math.floor(gameState.camera.y / PIXEL_SIZE) * PIXEL_SIZE;
      const endY = Math.min(
        startY + VIEWPORT_HEIGHT + PIXEL_SIZE,
        CANVAS_HEIGHT
      );

      for (let x = 0; x <= CANVAS_WIDTH; x += PIXEL_SIZE) {
        ctx.beginPath();
        ctx.moveTo(x, startY);
        ctx.lineTo(x, endY);
        ctx.stroke();
      }
      for (let y = startY; y <= endY; y += PIXEL_SIZE) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(CANVAS_WIDTH, y);
        ctx.stroke();
      }
    }

    // Draw goal area
    ctx.strokeStyle = COLORS.goalBorder;
    ctx.lineWidth = 3;
    ctx.setLineDash([5, 5]);
    ctx.strokeRect(
      gameState.level.goalArea.x,
      gameState.level.goalArea.y,
      gameState.level.goalArea.width,
      gameState.level.goalArea.height
    );
    ctx.setLineDash([]);

    // Draw spawn point in edit mode
    if (gameState.mode === "edit") {
      ctx.fillStyle = COLORS.spawn;
      ctx.globalAlpha = 0.5;
      ctx.fillRect(
        gameState.level.spawnPoint.x - PIXEL_SIZE / 2,
        gameState.level.spawnPoint.y - PIXEL_SIZE / 2,
        PIXEL_SIZE,
        PIXEL_SIZE
      );
      ctx.globalAlpha = 1;
    }

    // Draw editor pixels (only in visible area for performance)
    ctx.fillStyle = COLORS.editorPixel;
    const visibleStartY = Math.floor(gameState.camera.y / PIXEL_SIZE) - 1;
    const visibleEndY =
      Math.ceil((gameState.camera.y + VIEWPORT_HEIGHT) / PIXEL_SIZE) + 1;

    gameState.level.editorPixels.forEach((pixel) => {
      if (pixel.y >= visibleStartY && pixel.y <= visibleEndY) {
        ctx.fillRect(
          pixel.x * PIXEL_SIZE,
          pixel.y * PIXEL_SIZE,
          PIXEL_SIZE,
          PIXEL_SIZE
        );
      }
    });

    // Draw player-placed pixels (shouldn't exist in play-only mode, but kept for editor)
    ctx.fillStyle = COLORS.playerPixel;
    gameState.playerPixels.forEach((pixel) => {
      if (pixel.y >= visibleStartY && pixel.y <= visibleEndY) {
        ctx.fillRect(
          pixel.x * PIXEL_SIZE,
          pixel.y * PIXEL_SIZE,
          PIXEL_SIZE,
          PIXEL_SIZE
        );
      }
    });

    // Draw player
    if (gameState.mode === "play") {
      ctx.fillStyle = COLORS.player;
      ctx.fillRect(
        gameState.player.x,
        gameState.player.y,
        gameState.player.width,
        gameState.player.height
      );
    }

    // Restore context
    ctx.restore();
  }, [gameState]);

  return (
    <canvas
      ref={canvasRef}
      width={CANVAS_WIDTH}
      height={VIEWPORT_HEIGHT}
      style={{
        border: `3px solid ${COLORS.text}`,
        cursor: gameState.mode === "edit" ? "crosshair" : "default",
        backgroundColor: COLORS.background,
        imageRendering: "pixelated",
      }}
      onMouseDown={onMouseDown}
      onMouseUp={onMouseUp}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseUp}
    />
  );
};

export default GameCanvas;
