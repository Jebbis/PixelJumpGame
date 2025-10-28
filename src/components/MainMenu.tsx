import { COLORS } from "../constants";

interface MainMenuProps {
  onPlayClick: () => void;
  onEditorClick: () => void;
  highScore: number;
}

const MainMenu = ({ onPlayClick, onEditorClick, highScore }: MainMenuProps) => {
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
      {/* Pixel Art Title */}
      <div
        style={{
          fontSize: "64px",
          fontWeight: "bold",
          marginBottom: "20px",
          textTransform: "uppercase",
          letterSpacing: "8px",
          textShadow: "4px 4px 0px #333",
        }}
      >
        PIXEL
      </div>
      <div
        style={{
          fontSize: "64px",
          fontWeight: "bold",
          marginBottom: "60px",
          textTransform: "uppercase",
          letterSpacing: "8px",
          textShadow: "4px 4px 0px #333",
        }}
      >
        CLIMB
      </div>

      {/* High Score (placeholder for now) */}
      <div
        style={{
          fontSize: "20px",
          marginBottom: "40px",
          padding: "10px 20px",
          border: `2px solid ${COLORS.text}`,
        }}
      >
        HIGH SCORE: {highScore}
      </div>

      {/* Play Button */}
      <button
        onClick={onPlayClick}
        style={{
          fontSize: "24px",
          fontWeight: "bold",
          padding: "20px 60px",
          backgroundColor: COLORS.buttonBg,
          color: COLORS.buttonText,
          border: `4px solid ${COLORS.text}`,
          cursor: "pointer",
          fontFamily: "Courier New, monospace",
          textTransform: "uppercase",
          letterSpacing: "4px",
          transition: "all 0.2s",
          marginBottom: "20px",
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
        PLAY
      </button>

      {/* Editor Button */}
      <button
        onClick={onEditorClick}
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
          letterSpacing: "3px",
          transition: "all 0.2s",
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
        LEVEL EDITOR
      </button>

      {/* Instructions */}
      <div
        style={{
          marginTop: "60px",
          fontSize: "14px",
          textAlign: "center",
          maxWidth: "500px",
          lineHeight: "1.8",
        }}
      >
        <div style={{ marginBottom: "10px" }}>CONTROLS:</div>
        <div>WASD / ARROW KEYS - MOVE</div>
        <div>SPACE / UP - JUMP</div>
      </div>
    </div>
  );
};

export default MainMenu;
