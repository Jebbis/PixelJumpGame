import { useState } from "react";
import MainMenu from "./components/MainMenu";
import LevelSelector from "./components/LevelSelector";
import Game from "./components/Game";
import EditorMode from "./components/EditorMode";
import { DEFAULT_LEVELS } from "./levels";
import type { Level } from "./types";

type Screen = "menu" | "levelSelect" | "game" | "editor";

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("menu");
  const [selectedLevelIndex, setSelectedLevelIndex] = useState(0);
  const [highScore, setHighScore] = useState(0);

  // Create an empty level for the editor
  const emptyLevel: Level = {
    id: "custom level",
    name: "Custom Level",
    editorPixels: [],
    spawnPoint: { x: 400, y: 1900 },
    goalArea: { x: 350, y: 50, width: 100, height: 30 },
  };

  const handleNextLevel = () => {
    const nextIndex = selectedLevelIndex + 1;
    if (nextIndex < DEFAULT_LEVELS.length) {
      setSelectedLevelIndex(nextIndex);
    } else {
      // All levels completed - go back to menu
      setCurrentScreen("menu");
    }
  };

  const hasNextLevel = selectedLevelIndex < DEFAULT_LEVELS.length - 1;

  return (
    <>
      {currentScreen === "menu" && (
        <MainMenu
          onPlayClick={() => setCurrentScreen("levelSelect")}
          onEditorClick={() => setCurrentScreen("editor")}
          highScore={highScore}
        />
      )}

      {currentScreen === "levelSelect" && (
        <LevelSelector
          levels={DEFAULT_LEVELS}
          selectedIndex={selectedLevelIndex}
          onSelect={setSelectedLevelIndex}
          onStart={() => setCurrentScreen("game")}
          onBack={() => setCurrentScreen("menu")}
        />
      )}

      {currentScreen === "game" && (
        <Game
          key={selectedLevelIndex}
          initialLevel={DEFAULT_LEVELS[selectedLevelIndex]}
          onBackToMenu={() => setCurrentScreen("menu")}
          onNextLevel={handleNextLevel}
          hasNextLevel={hasNextLevel}
        />
      )}

      {currentScreen === "editor" && (
        <EditorMode
          initialLevel={emptyLevel}
          onBackToMenu={() => setCurrentScreen("menu")}
        />
      )}
    </>
  );
}

export default App;
