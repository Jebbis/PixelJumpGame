import type { Level } from "../types";
import { COLORS } from "../constants";

interface LevelSelectorProps {
  levels: Level[];
  selectedIndex: number;
  onSelect: (index: number) => void;
  onStart: () => void;
  onBack: () => void;
}

const LevelSelector = ({
  levels,
  selectedIndex,
  onSelect,
  onStart,
  onBack,
}: LevelSelectorProps) => {
  const currentLevel = levels[selectedIndex];

  // TODO: Replace with actual high score from storage/state
  const levelHighScore = 0;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        backgroundColor: COLORS.background,
        color: COLORS.text,
        fontFamily: "Courier New, monospace",
      }}
    >
      <h1
        style={{
          fontSize: "48px",
          marginBottom: "40px",
          textTransform: "uppercase",
          letterSpacing: "6px",
        }}
      >
        SELECT LEVEL
      </h1>

      {/* Carousel */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "30px",
          marginBottom: "40px",
        }}
      >
        {/* Left Arrow */}
        <button
          onClick={() =>
            onSelect(
              selectedIndex === 0 ? levels.length - 1 : selectedIndex - 1
            )
          }
          style={{
            fontSize: "48px",
            background: "none",
            border: "none",
            color: COLORS.text,
            cursor: "pointer",
            padding: "10px",
          }}
        >
          ◄
        </button>

        {/* Level Display */}
        <div
          style={{
            width: "400px",
            height: "300px",
            border: `4px solid ${COLORS.text}`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "40px",
          }}
        >
          <div
            style={{
              fontSize: "36px",
              fontWeight: "bold",
              marginBottom: "20px",
              textTransform: "uppercase",
            }}
          >
            {currentLevel.name}
          </div>
          <div style={{ fontSize: "16px", marginBottom: "30px" }}>
            LEVEL {selectedIndex + 1} / {levels.length}
          </div>

          {/* High Score */}
          <div
            style={{
              fontSize: "18px",
              padding: "15px 30px",
              border: `2px solid ${COLORS.text}`,
              marginTop: "10px",
            }}
          >
            HIGH SCORE: {levelHighScore}
          </div>
        </div>

        {/* Right Arrow */}
        <button
          onClick={() =>
            onSelect(
              selectedIndex === levels.length - 1 ? 0 : selectedIndex + 1
            )
          }
          style={{
            fontSize: "48px",
            background: "none",
            border: "none",
            color: COLORS.text,
            cursor: "pointer",
            padding: "10px",
          }}
        >
          ►
        </button>
      </div>

      {/* Buttons */}
      <div style={{ display: "flex", gap: "20px" }}>
        <button
          onClick={onBack}
          style={{
            fontSize: "18px",
            fontWeight: "bold",
            padding: "15px 40px",
            backgroundColor: COLORS.background,
            color: COLORS.text,
            border: `3px solid ${COLORS.text}`,
            cursor: "pointer",
            fontFamily: "Courier New, monospace",
            textTransform: "uppercase",
          }}
        >
          BACK
        </button>
        <button
          onClick={onStart}
          style={{
            fontSize: "18px",
            fontWeight: "bold",
            padding: "15px 40px",
            backgroundColor: COLORS.buttonBg,
            color: COLORS.buttonText,
            border: `3px solid ${COLORS.text}`,
            cursor: "pointer",
            fontFamily: "Courier New, monospace",
            textTransform: "uppercase",
          }}
        >
          START
        </button>
      </div>
    </div>
  );
};

export default LevelSelector;
