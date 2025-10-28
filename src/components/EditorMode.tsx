import { useEffect, useRef, useState, useCallback } from "react";
import type { GameState, Level, Pixel } from "../types";
import { updatePhysics } from "../utils/physics";
import { checkGoal } from "../utils/collision";
import {
  PLAYER_SIZE,
  PIXEL_SIZE,
  VIEWPORT_HEIGHT,
  CANVAS_HEIGHT,
  CAMERA_LERP,
} from "../constants";
import GameCanvas from "./GameCanvas";
import GameUI from "./GameUI";

interface EditorModeProps {
  initialLevel: Level;
  onBackToMenu: () => void;
}

const EditorMode = ({ initialLevel, onBackToMenu }: EditorModeProps) => {
  const animationFrameRef = useRef<number | undefined>(undefined);
  const keysRef = useRef<Set<string>>(new Set());

  const [gameState, setGameState] = useState<GameState>(() => ({
    mode: "edit",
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

  const [isMouseDown, setIsMouseDown] = useState(false);
  const [lastMousePos, setLastMousePos] = useState<{
    x: number;
    y: number;
  } | null>(null);

  const getAllPixels = useCallback((): Pixel[] => {
    return [...gameState.level.editorPixels, ...gameState.playerPixels];
  }, [gameState.level.editorPixels, gameState.playerPixels]);

  // Game loop (for play mode testing within editor)
  useEffect(() => {
    const gameLoop = () => {
      if (gameState.mode === "play") {
        setGameState((prev) => {
          const pixels = getAllPixels();
          const newPlayer = updatePhysics(
            prev.player,
            pixels,
            keysRef.current,
            prev.level.spawnPoint
          );

          if (checkGoal(newPlayer, prev.level.goalArea)) {
            alert("Level Complete! Returning to edit mode.");
            return {
              ...prev,
              mode: "edit",
            };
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
  }, [gameState.mode, getAllPixels]);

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

  // Scroll camera with mouse wheel in edit mode
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (gameState.mode === "edit") {
        e.preventDefault();
        setGameState((prev) => {
          const newCameraY = Math.max(
            0,
            Math.min(prev.camera.y + e.deltaY, CANVAS_HEIGHT - VIEWPORT_HEIGHT)
          );
          return {
            ...prev,
            camera: { ...prev.camera, y: newCameraY },
          };
        });
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [gameState.mode]);

  // Helper function to toggle pixel in edit mode
  const togglePixelAtPosition = (x: number, y: number) => {
    setGameState((prev) => {
      const existingIndex = prev.level.editorPixels.findIndex(
        (p) => p.x === x && p.y === y
      );

      if (existingIndex >= 0) {
        return {
          ...prev,
          level: {
            ...prev.level,
            editorPixels: prev.level.editorPixels.filter(
              (_, i) => i !== existingIndex
            ),
          },
        };
      } else {
        return {
          ...prev,
          level: {
            ...prev.level,
            editorPixels: [
              ...prev.level.editorPixels,
              { x, y, type: "editor" },
            ],
          },
        };
      }
    });
  };

  // Helper function to add pixel in edit mode (for dragging)
  const addPixelAtPosition = (x: number, y: number) => {
    setGameState((prev) => {
      const exists = prev.level.editorPixels.some(
        (p) => p.x === x && p.y === y
      );
      if (!exists) {
        return {
          ...prev,
          level: {
            ...prev.level,
            editorPixels: [
              ...prev.level.editorPixels,
              { x, y, type: "editor" },
            ],
          },
        };
      }
      return prev;
    });
  };

  const handleCanvasMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (gameState.mode !== "edit") return;

    const canvas = e.currentTarget;
    const rect = canvas.getBoundingClientRect();
    const canvasX = e.clientX - rect.left;
    const canvasY = e.clientY - rect.top;
    const worldY = canvasY + gameState.camera.y;
    const x = Math.floor(canvasX / PIXEL_SIZE);
    const y = Math.floor(worldY / PIXEL_SIZE);

    setIsMouseDown(true);
    setLastMousePos({ x, y });
    togglePixelAtPosition(x, y);
  };

  const handleCanvasMouseUp = () => {
    setIsMouseDown(false);
    setLastMousePos(null);
  };

  const handleCanvasMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (gameState.mode !== "edit" || !isMouseDown) return;

    const canvas = e.currentTarget;
    const rect = canvas.getBoundingClientRect();
    const canvasX = e.clientX - rect.left;
    const canvasY = e.clientY - rect.top;
    const worldY = canvasY + gameState.camera.y;
    const x = Math.floor(canvasX / PIXEL_SIZE);
    const y = Math.floor(worldY / PIXEL_SIZE);

    if (!lastMousePos || lastMousePos.x !== x || lastMousePos.y !== y) {
      setLastMousePos({ x, y });
      addPixelAtPosition(x, y);
    }
  };

  const switchToPlayMode = () => {
    setGameState((prev) => ({
      ...prev,
      mode: "play",
      player: {
        x: prev.level.spawnPoint.x,
        y: prev.level.spawnPoint.y,
        velocityX: 0,
        velocityY: 0,
        width: PLAYER_SIZE,
        height: PLAYER_SIZE,
        isGrounded: false,
      },
      playerPixels: [],
      camera: {
        ...prev.camera,
        y: Math.max(0, prev.level.spawnPoint.y - VIEWPORT_HEIGHT / 2),
      },
    }));
  };

  const switchToEditMode = () => {
    setGameState((prev) => ({
      ...prev,
      mode: "edit",
      playerPixels: [],
    }));
  };

  const clearLevel = () => {
    if (confirm("Clear all editor pixels?")) {
      setGameState((prev) => ({
        ...prev,
        level: {
          ...prev.level,
          editorPixels: [],
        },
      }));
    }
  };

  const resetPlayMode = () => {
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
      playerPixels: [],
      camera: {
        ...prev.camera,
        y: Math.max(0, prev.level.spawnPoint.y - VIEWPORT_HEIGHT / 2),
      },
    }));
  };

  const saveLevel = () => {
    const json = JSON.stringify(gameState.level, null, 2);
    localStorage.setItem("pixelClimbLevel", json);
    alert("Level saved!");
  };

  const loadLevel = () => {
    const json = localStorage.getItem("pixelClimbLevel");
    if (json) {
      try {
        const level = JSON.parse(json);
        setGameState((prev) => ({
          ...prev,
          level,
          playerPixels: [],
        }));
        alert("Level loaded!");
      } catch (e) {
        alert("Failed to load level");
      }
    } else {
      alert("No saved level found");
    }
  };

  const exportLevel = () => {
    const json = JSON.stringify(gameState.level, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "level.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <GameUI
      mode={gameState.mode}
      levelName={gameState.level.name}
      isEditorMode={true}
      onClearLevel={clearLevel}
      onSaveLevel={saveLevel}
      onLoadLevel={loadLevel}
      onExportLevel={exportLevel}
      onResetPlayMode={resetPlayMode}
      onSwitchToEdit={switchToEditMode}
      onSwitchToPlay={switchToPlayMode}
      onBackToMenu={onBackToMenu}
    >
      <GameCanvas
        gameState={gameState}
        onMouseDown={handleCanvasMouseDown}
        onMouseUp={handleCanvasMouseUp}
        onMouseMove={handleCanvasMouseMove}
      />
    </GameUI>
  );
};

export default EditorMode;
