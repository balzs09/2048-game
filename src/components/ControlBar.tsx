import {SoundToggle} from "./SoundToggle";
import "./GameScreen.css";

interface ControlBarProps {
    boardSize: 4 | 8;
    onBoardSizeChange: (size: 4 | 8) => void;
    onNewGame: () => void;
    onBackToMenu: () => void;
}

/**
 * A játéktér feletti vezérlőgombok sávja.
 */
export function ControlBar({boardSize, onBoardSizeChange, onNewGame, onBackToMenu}: ControlBarProps) {
    const nextSize = boardSize === 4 ? 8 : 4;
    return (
        <div className="control-bar">
            <SoundToggle />
            <button
              type="button"
              className="control-btn control-btn-secondary"
              onClick={() => onBoardSizeChange(nextSize)}
              title={`Váltás ${nextSize}x${nextSize} táblára`}
            >
              {nextSize}x{nextSize} mód
            </button>
            <button
               type="button"
               className="control-btn"
               onClick={onNewGame}
            >
                Új játék
            </button>
            <button
               type="button"
               className="control-btn control-btn-secondary"
               onClick={onBackToMenu}
            >
               Menü
            </button>
        </div>
    );
}