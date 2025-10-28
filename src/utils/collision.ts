import type { Player, Pixel } from "../types";
import { PIXEL_SIZE } from "../constants";

export const checkCollision = (player: Player, pixel: Pixel): boolean => {
  const px = pixel.x * PIXEL_SIZE;
  const py = pixel.y * PIXEL_SIZE;
  return (
    player.x < px + PIXEL_SIZE &&
    player.x + player.width > px &&
    player.y < py + PIXEL_SIZE &&
    player.y + player.height > py
  );
};

export const checkGoal = (
  player: Player,
  goalArea: { x: number; y: number; width: number; height: number }
): boolean => {
  return (
    player.x + player.width > goalArea.x &&
    player.x < goalArea.x + goalArea.width &&
    player.y + player.height > goalArea.y &&
    player.y < goalArea.y + goalArea.height
  );
};
