import { COLORS } from "../constants";

interface LevelCompleteProps {
  levelName: string;
  onNextLevel?: () => void;
  onRetry: () => void;
  onMenu: () => void;
  hasNextLevel: boolean;
}

const LevelComplete = ({
  levelName,
  onNextLevel,
  onRetry,
  onMenu,
  hasNextLevel,
}: LevelCompleteProps) => {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0, 0, 0, 0.9)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        fontFamily: "Courier New, monospace",
        color: COLORS.text,
      }}
    >
      {/* Victory Message */}
      <div
        style={{
          fontSize: "72px",
          fontWeight: "bold",
          marginBottom: "20px",
          textTransform: "uppercase",
          letterSpacing: "12px",
          //textShadow: "6px 6px 0px #333",
          animation: "pulse 1.5s ease-in-out infinite",
        }}
      >
        COMPLETE!
      </div>

      {/* Level Name */}
      <div
        style={{
          fontSize: "24px",
          marginBottom: "60px",
          padding: "10px 30px",
          //border: `2px solid ${COLORS.text}`,
        }}
      >
        Level: {levelName}
      </div>

      {/* Buttons */}
      <div style={{ display: "flex", gap: "20px", flexDirection: "column" }}>
        {/* {hasNextLevel && onNextLevel && (
          <button
            onClick={onNextLevel}
            style={{
              fontSize: "20px",
              fontWeight: "bold",
              padding: "20px 60px",
              backgroundColor: COLORS.buttonBg,
              color: COLORS.buttonText,
              border: `4px solid ${COLORS.text}`,
              cursor: "pointer",
              fontFamily: "Courier New, monospace",
              textTransform: "uppercase",
              letterSpacing: "4px",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = COLORS.buttonBgActive;
              e.currentTarget.style.color = COLORS.buttonTextActive;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = COLORS.buttonBg;
              e.currentTarget.style.color = COLORS.buttonText;
            }}
          >
            NEXT LEVEL
          </button>
        )} */}

        <button
          onClick={onRetry}
          style={{
            fontSize: "18px",
            fontWeight: "bold",
            padding: "15px 50px",
            backgroundColor: COLORS.background,
            color: COLORS.text,
            border: `3px solid ${COLORS.text}`,
            cursor: "pointer",
            fontFamily: "Courier New, monospace",
            textTransform: "uppercase",
            letterSpacing: "3px",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = COLORS.buttonBgActive;
            e.currentTarget.style.color = COLORS.buttonTextActive;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = COLORS.background;
            e.currentTarget.style.color = COLORS.text;
          }}
        >
          RETRY
        </button>

        <button
          onClick={onMenu}
          style={{
            fontSize: "18px",
            fontWeight: "bold",
            padding: "15px 50px",
            backgroundColor: COLORS.background,
            color: COLORS.text,
            border: `3px solid ${COLORS.text}`,
            cursor: "pointer",
            fontFamily: "Courier New, monospace",
            textTransform: "uppercase",
            letterSpacing: "3px",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = COLORS.buttonBgActive;
            e.currentTarget.style.color = COLORS.buttonTextActive;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = COLORS.background;
            e.currentTarget.style.color = COLORS.text;
          }}
        >
          MENU
        </button>
      </div>

      {/* CSS Animation */}
      <style>{`
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }
      `}</style>
    </div>
  );
};

export default LevelComplete;
