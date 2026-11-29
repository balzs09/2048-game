import { useCallback,  useState } from "react";
import type { BoardSize, MoveDirection } from "../types/game";
import { GameBoard } from "./GameBoard";
import { GameHeader } from "./GameHeader";
import { InstructionsFooter } from "./InstructionsFooter";
import { useGame } from "../hooks/useGame";
import { useSound } from "../hooks/useSound";
import "./GameScreen.css";
import { WinModal } from "./WinModal";
import { GameOverModal } from "./GameOverModal";
import { NewGameModal } from "./NewGameModal";
import { saveActiveMode } from "../utils/storage";

interface GameScreenProps {
  boardSize: BoardSize;
  onBackToMenu: () => void;
}

/**
 * A teljes játékképernyő: összeköti a játéklogikát, a hangeffekteket és a felületi komponenseket.
 */
export function GameScreen({
  boardSize,
  onBackToMenu,
}: GameScreenProps) {
  const {
    gameState,
    bestScore,
    showWinOverlay,
    move,
    newGame,
    changeSize,
    continueGame,
  } = useGame(boardSize);
  const {playMove, playMerge, playWin, playGameOver} = useSound();
  const [isNewGameModalOpen,setIsNewGameModalOpen] = useState(false);

  // Lépés végrehajtása és a hozzá tartozó hangeffektek lejátszása
  const handleMove = useCallback(
    (direction: MoveDirection) => {
        const result = move(direction);
        if (!result || !result.moved) return;
        if (result.scoreGained > 0){
            playMerge(result.scoreGained);
        } else {
            playMove();
        }
        if (result.hasWon && !gameState.hasWon){
            playWin();
        } else if (result.isGameOver) {
            playGameOver();
        }
    },
    [move, gameState.hasWon, playMove, playMerge, playWin, playGameOver]
  );

  const handleConfirmNewGame = useCallback(() => {
    setIsNewGameModalOpen(false);
    newGame();
  }, [newGame])
  const handleBoardSizeChange = useCallback(
    (newSize: BoardSize) => {
        saveActiveMode(newSize);
        changeSize(newSize);
    },
    [changeSize],
  );

  const isModalOpen = gameState.isGameOver || showWinOverlay || isNewGameModalOpen;
  return (
    <main className="game-screen">
        <div className="game-container">
            <GameHeader
              boardSize={gameState.size}
              score={gameState.score}
              bestScore={bestScore}
              onBoardSizeChange={handleBoardSizeChange}
              onNewGame={() => setIsNewGameModalOpen(true)}
              onBackToMenu={onBackToMenu}
            />
            <GameBoard 
              tiles={gameState.tiles}
              size={gameState.size}
              onMove={handleMove}
              disabled={isModalOpen}
            />
            <InstructionsFooter />
        </div>
        <WinModal 
          isOpen={showWinOverlay}
          size={gameState.size}
          score={gameState.score}
          bestScore={bestScore}
          onContinue={continueGame}
          onNewGame={handleConfirmNewGame}
        />
        <GameOverModal
          isOpen={gameState.isGameOver && !showWinOverlay}
          score={gameState.score}
          bestScore={bestScore}
          onRetry={handleConfirmNewGame}
          onMenu={onBackToMenu}
        />
        <NewGameModal
          isOpen={isNewGameModalOpen}
          onConfirm={handleConfirmNewGame}
          onCancel={() => setIsNewGameModalOpen(false)}
        />
    </main>
  );
}
