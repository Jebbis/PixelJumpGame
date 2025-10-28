import { useEffect, useRef, useState, useCallback } from "react";
import type { GameState, Level, Pixel } from "../types";
import { updatePhysics } from "../utils/physics";
import { checkGoal } from "../utils/collision";
import {
  PLAYER_SIZE,
  VIEWPORT_HEIGHT,
  CANVAS_HEIGHT,
  CAMERA_LERP,
} from "../constants";
import GameCanvas from "./GameCanvas";
import GameUI from "./GameUI";
import LevelComplete from "./LevelComplete";

interface GameProps {
  initialLevel: Level;
  onBackToMenu: () => void;
  onNextLevel?: () => void;
  hasNextLevel?: boolean;
}

const Game = ({
  initialLevel,
  onBackToMenu,
  onNextLevel,
  hasNextLevel = false,
}: GameProps) => {
  const animationFrameRef = useRef<number | undefined>(undefined);
  const keysRef = useRef<Set<string>>(new Set());

  const [gameState, setGameState] = useState<GameState>(() => ({
    mode: "play",
    level: initialLevel,
    player: {
      x: initialLevel.spawnPoint.x,
      y: initialLevel.spawnPoint.y,
      velocityX: 0,
      velocityY: 0,
      width: PLAYER_SIZE,
      height: PLAYER_SIZE,
      isGrounded: false,
    },
    playerPixels: [],
    camera: {
      x: 0,
      y: Math.max(0, initialLevel.spawnPoint.y - VIEWPORT_HEIGHT / 2),
    },
    keys: new Set(),
  }));

  const [showLevelComplete, setShowLevelComplete] = useState(false);

  const getAllPixels = useCallback((): Pixel[] => {
    return gameState.level.editorPixels;
  }, [gameState.level.editorPixels]);

  // Game loop
  useEffect(() => {
    const gameLoop = () => {
      if (!showLevelComplete) {
        setGameState((prev) => {
          const pixels = getAllPixels();
          const newPlayer = updatePhysics(
            prev.player,
            pixels,
            keysRef.current,
            prev.level.spawnPoint
          );

          if (checkGoal(newPlayer, prev.level.goalArea)) {
            setShowLevelComplete(true);
            return prev;
          }

          const targetCameraY = newPlayer.y - VIEWPORT_HEIGHT / 2;
          const clampedCameraY = Math.max(
            0,
            Math.min(targetCameraY, CANVAS_HEIGHT - VIEWPORT_HEIGHT)
          );
          const newCameraY =
            prev.camera.y + (clampedCameraY - prev.camera.y) * CAMERA_LERP;

          return {
            ...prev,
            player: newPlayer,
            camera: { ...prev.camera, y: newCameraY },
          };
        });
      }

      animationFrameRef.current = requestAnimationFrame(gameLoop);
    };

    animationFrameRef.current = requestAnimationFrame(gameLoop);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [getAllPixels, showLevelComplete]);

  // Keyboard handlers
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      keysRef.current.add(e.key);
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysRef.current.delete(e.key);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  const resetPlayMode = () => {
    setShowLevelComplete(false);
    setGameState((prev) => ({
      ...prev,
      player: {
        x: prev.level.spawnPoint.x,
        y: prev.level.spawnPoint.y,
        velocityX: 0,
        velocityY: 0,
        width: PLAYER_SIZE,
        height: PLAYER_SIZE,
        isGrounded: false,
      },
      camera: {
        ...prev.camera,
        y: Math.max(0, prev.level.spawnPoint.y - VIEWPORT_HEIGHT / 2),
      },
    }));
  };

  const handleNextLevel = () => {
    setShowLevelComplete(false);
    if (onNextLevel) {
      onNextLevel();
    }
  };

  return (
    <GameUI
      mode="play"
      levelName={gameState.level.name}
      isEditorMode={false}
      onResetPlayMode={resetPlayMode}
      onBackToMenu={onBackToMenu}
    >
      <GameCanvas
        gameState={gameState}
        onMouseDown={() => {}}
        onMouseUp={() => {}}
        onMouseMove={() => {}}
      />

      {showLevelComplete && (
        <LevelComplete
          levelName={gameState.level.name}
          onNextLevel={hasNextLevel ? handleNextLevel : undefined}
          onRetry={resetPlayMode}
          onMenu={onBackToMenu}
          hasNextLevel={hasNextLevel}
        />
      )}
    </GameUI>
  );
};

export default Game;
