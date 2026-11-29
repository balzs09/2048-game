import { ControlBar } from "./ControlBar";
import { ScoreBox } from "./ScoreBox";
import "./GameScreen.css";

interface GameHeaderProps {
    boardSize: 4 | 8;
    score: number;
    bestScore: number;
    onBoardSizeChange: (size: 4 | 8) => void;
    onNewGame: () => void;
    onBackToMenu: () => void;
}

/**
 * A játékképernyő fejléce: cím, aktuális játékmód badge, pontszámok és vezérlősáv.
 */
export function GameHeader({
    boardSize,
    score,
    bestScore,
    onBoardSizeChange,
    onNewGame,
    onBackToMenu,
}: GameHeaderProps) {
    return (
        <header className="game-header">
            <div className="game-header-top">
                <div className="game-title-group">
                    <h1 className="game-title">2048</h1>
                    <span className="game-mode-badge">
                        {boardSize}x{boardSize}
                    </span>
                </div>
                <div className="scores-container">
                    <ScoreBox key={`score-${boardSize}`} label="Pontszám" value={score} />
                    <ScoreBox key={`best-${boardSize}`} label="Rekord" value={bestScore} />
                </div>
            </div>    
            <div className="game-header-bottom">
                <ControlBar
                    boardSize={boardSize}
                    onBoardSizeChange={onBoardSizeChange}
                    onNewGame={onNewGame}
                    onBackToMenu={onBackToMenu} 
                />
            </div>
        </header>
    )
}