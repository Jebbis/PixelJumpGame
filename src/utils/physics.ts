import type { Player, Pixel } from "../types";
import { checkCollision } from "./collision";
import {
  GRAVITY,
  JUMP_FORCE,
  MOVE_SPEED,
  PIXEL_SIZE,
  CANVAS_WIDTH,
  CANVAS_HEIGHT, // Use full canvas height
} from "../constants";

export const updatePhysics = (
  player: Player,
  pixels: Pixel[],
  keys: Set<string>,
  spawnPoint: { x: number; y: number }
): Player => {
  let newPlayer = { ...player };

  // Apply gravity
  newPlayer.velocityY += GRAVITY;

  // Horizontal movement
  if (keys.has("ArrowLeft") || keys.has("a")) {
    newPlayer.velocityX = -MOVE_SPEED;
  } else if (keys.has("ArrowRight") || keys.has("d")) {
    newPlayer.velocityX = MOVE_SPEED;
  } else {
    newPlayer.velocityX = 0;
  }

  // Apply velocity
  newPlayer.x += newPlayer.velocityX;
  newPlayer.y += newPlayer.velocityY;

  // Check collisions with all pixels
  newPlayer.isGrounded = false;

  pixels.forEach((pixel) => {
    if (checkCollision(newPlayer, pixel)) {
      const px = pixel.x * PIXEL_SIZE;
      const py = pixel.y * PIXEL_SIZE;

      // Determine collision side
      const overlapLeft = newPlayer.x + newPlayer.width - px;
      const overlapRight = px + PIXEL_SIZE - newPlayer.x;
      const overlapTop = newPlayer.y + newPlayer.height - py;
      const overlapBottom = py + PIXEL_SIZE - newPlayer.y;

      const minOverlap = Math.min(
        overlapLeft,
        overlapRight,
        overlapTop,
        overlapBottom
      );

      if (minOverlap === overlapTop && newPlayer.velocityY > 0) {
        // Landing on top
        newPlayer.y = py - newPlayer.height;
        newPlayer.velocityY = 0;
        newPlayer.isGrounded = true;
      } else if (minOverlap === overlapBottom && newPlayer.velocityY < 0) {
        // Hit from bottom
        newPlayer.y = py + PIXEL_SIZE;
        newPlayer.velocityY = 0;
      } else if (minOverlap === overlapLeft) {
        // Hit from left
        newPlayer.x = px - newPlayer.width;
        newPlayer.velocityX = 0;
      } else if (minOverlap === overlapRight) {
        // Hit from right
        newPlayer.x = px + PIXEL_SIZE;
        newPlayer.velocityX = 0;
      }
    }
  });

  // Jump
  if (
    (keys.has(" ") || keys.has("ArrowUp") || keys.has("w")) &&
    newPlayer.isGrounded
  ) {
    newPlayer.velocityY = JUMP_FORCE;
    newPlayer.isGrounded = false;
  }

  // Boundary check
  if (newPlayer.x < 0) newPlayer.x = 0;
  if (newPlayer.x + newPlayer.width > CANVAS_WIDTH)
    newPlayer.x = CANVAS_WIDTH - newPlayer.width;
  if (newPlayer.y > CANVAS_HEIGHT) {
    // Use full canvas height
    // Fell off the map - respawn
    newPlayer.x = spawnPoint.x;
    newPlayer.y = spawnPoint.y;
    newPlayer.velocityX = 0;
    newPlayer.velocityY = 0;
  }

  return newPlayer;
};
