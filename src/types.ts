export interface Pixel {
  x: number;
  y: number;
  type: "editor" | "player";
}

export interface Player {
  x: number;
  y: number;
  velocityX: number;
  velocityY: number;
  width: number;
  height: number;
  isGrounded: boolean;
}

export interface Level {
  id: string;
  name: string;
  editorPixels: Pixel[];
  spawnPoint: { x: number; y: number };
  goalArea: { x: number; y: number; width: number; height: number };
}

export type GameMode = "edit" | "play";

export interface GameState {
  mode: GameMode;
  level: Level;
  player: Player;
  playerPixels: Pixel[];
  camera: { x: number; y: number };
  keys: Set<string>;
}
