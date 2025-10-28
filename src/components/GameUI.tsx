import type { GameMode } from "../types";
import { COLORS, CANVAS_WIDTH } from "../constants";

interface GameUIProps {
  mode: GameMode;
  levelName: string;
  isEditorMode: boolean;
  onClearLevel?: () => void;
  onSaveLevel?: () => void;
  onLoadLevel?: () => void;
  onExportLevel?: () => void;
  onResetPlayMode: () => void;
  onSwitchToEdit?: () => void;
  onSwitchToPlay?: () => void;
  onBackToMenu: () => void;
  children: React.ReactNode;
}

const GameUI = ({
  mode,
  levelName,
  isEditorMode,
  onClearLevel,
  onSaveLevel,
  onLoadLevel,
  onExportLevel,
  onResetPlayMode,
  onSwitchToEdit,
  onSwitchToPlay,
  onBackToMenu,
  children,
}: GameUIProps) => {
  const buttonStyle: React.CSSProperties = {
    padding: "10px 20px",
    margin: "0 5px",
    fontSize: "14px",
    cursor: "pointer",
    backgroundColor: COLORS.buttonBg,
    color: COLORS.buttonText,
    border: `2px solid ${COLORS.text}`,
    fontFamily: "Courier New, monospace",
    textTransform: "uppercase",
  };

  const activeButtonStyle: React.CSSProperties = {
    ...buttonStyle,
    backgroundColor: COLORS.buttonBgActive,
    color: COLORS.buttonTextActive,
  };

  return (
    <div
      style={{
        fontFamily: "Courier New, monospace",
        padding: "20px",
        backgroundColor: COLORS.background,
        minHeight: "100vh",
        color: COLORS.text,
      }}
    >
      {/* Canvas Container */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Header bar above canvas - Level name and Back button */}
        <div
          style={{
            width: `${CANVAS_WIDTH}px`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "10px",
            marginTop: "50px",
          }}
        >
          {/* Level Name - Left */}
          <div
            style={{
              fontSize: "24px",
              fontWeight: "bold",
              letterSpacing: "3px",
              textTransform: "uppercase",
            }}
          >
            {levelName}
          </div>

          {/* Back Button - Right */}
          <button
            onClick={onBackToMenu}
            style={{
              ...buttonStyle,
              margin: 0,
            }}
          >
            BACK
          </button>
        </div>

        {/* Canvas - rendered from children */}
        <div style={{ marginBottom: "20px" }}>{children}</div>

        {/* Mode Toggle - Only show in editor mode */}
        {isEditorMode && (
          <div style={{ textAlign: "center", marginBottom: "15px" }}>
            <button
              onClick={onSwitchToEdit}
              disabled={mode === "edit"}
              style={mode === "edit" ? activeButtonStyle : buttonStyle}
            >
              EDIT MODE
            </button>
            <button
              onClick={onSwitchToPlay}
              disabled={mode === "play"}
              style={mode === "play" ? activeButtonStyle : buttonStyle}
            >
              PLAY MODE
            </button>
          </div>
        )}

        {/* Controls */}
        <div style={{ textAlign: "center" }}>
          {isEditorMode && mode === "edit" ? (
            <div>
              <button onClick={onClearLevel} style={buttonStyle}>
                CLEAR
              </button>
              <button onClick={onSaveLevel} style={buttonStyle}>
                SAVE
              </button>
              <button onClick={onLoadLevel} style={buttonStyle}>
                LOAD
              </button>
              <button onClick={onExportLevel} style={buttonStyle}>
                EXPORT
              </button>
              <div style={{ marginTop: "15px", fontSize: "12px" }}>
                CLICK: PLACE/REMOVE | DRAG: PAINT | SCROLL: MOVE CAMERA
              </div>
            </div>
          ) : (
            <div>
              <button onClick={onResetPlayMode} style={buttonStyle}>
                RESTART
              </button>
              <div style={{ marginTop: "15px", fontSize: "12px" }}>
                WASD/ARROWS: MOVE | SPACE/UP: JUMP
              </div>
            </div>
          )}
        </div>

        {/* Legend */}
        <div
          style={{ textAlign: "center", marginTop: "20px", fontSize: "12px" }}
        >
          <div style={{ display: "inline-block", margin: "0 15px" }}>
            <span
              style={{
                display: "inline-block",
                width: "20px",
                height: "20px",
                backgroundColor: COLORS.editorPixel,
                border: "1px solid #666",
                verticalAlign: "middle",
                marginRight: "8px",
              }}
            ></span>
            PLATFORM
          </div>
          {isEditorMode && (
            <div style={{ display: "inline-block", margin: "0 15px" }}>
              <span
                style={{
                  display: "inline-block",
                  width: "20px",
                  height: "20px",
                  backgroundColor: COLORS.spawn,
                  border: "1px solid #666",
                  verticalAlign: "middle",
                  marginRight: "8px",
                }}
              ></span>
              SPAWN
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GameUI;
