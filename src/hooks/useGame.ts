import { useCallback, useEffect, useState } from "react";
import type { BoardSize, GameState, HighScores, MoveDirection } from "../types/game";
import { createFreshGameState, moveTiles, type MoveResult } from "../utils/boardLogic";
import { clearGameState,loadGameState, saveGameState, loadHighScores, saveHighScores } from "../utils/storage";


/**
 * A 2048 játék fő állapotkezelő hookja.
 * Kezeli a táblát, a pontszámokat, a győzelmi/vereség állapotokat és az automatikus mentést.
 * @param initialSize - Kezdeti táblaméret 
 */
export function useGame(initialSize: BoardSize=4){
    const [highScores, setHighScores] = useState<HighScores>(loadHighScores);
    const [gameState, setGameState] = useState<GameState>(
        () => loadGameState(initialSize) ?? createFreshGameState(initialSize)
    );

    useEffect(() =>{
        saveGameState(gameState.size, gameState);
    }, [gameState]);
    useEffect(() => {
        saveHighScores(highScores);
    }, [highScores]);

    const move = useCallback(
        (direction: MoveDirection): MoveResult | null => {
            if(gameState.isGameOver || (gameState.hasWon && !gameState.keepPlaying)){
                return null;
            }
            const result = moveTiles(gameState.tiles,gameState.size, direction);
            if(!result.moved){
                return result;
            }
            const newScore = gameState.score+ result.scoreGained;
            const currentSize = gameState.size;
            
            setGameState((prev) =>({
                ...prev,
                tiles: result.tiles,
                score: newScore,
                hasWon: result.hasWon,
                isGameOver: result.isGameOver,
            }));
            setHighScores((prev) => {
                if(newScore <= prev[currentSize]) return prev;
                return {...prev, [currentSize]: newScore};
            });
            return result;
        },
        [gameState]
    );

    const newGame = useCallback(
        (targetSize:BoardSize = gameState.size) => {
            clearGameState(targetSize);
            setGameState(createFreshGameState(targetSize));
        },
        [gameState.size]
    );

    const changeSize = useCallback(
        (newSize: BoardSize) => {
            if (newSize === gameState.size) return;
            setGameState(loadGameState(newSize) ?? createFreshGameState(newSize));
        },
        [gameState.size]
    );

    const continueGame = useCallback(() => {
      setGameState((prev) => ({...prev, keepPlaying:true}));
    }, []);

    return {
        gameState,
        bestScore: highScores[gameState.size],
        highScores,
        showWinOverlay: gameState.hasWon && !gameState.keepPlaying,
        move,
        newGame,
        changeSize,
        continueGame,
    };
}