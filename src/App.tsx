import { useCallback, useState } from "react";
import type { BoardSize } from "./types/game";
import { GameScreen } from "./components/GameScreen";
import { StartScreen } from "./components/StartScreen";
import { SoundProvider } from "./context/SoundProvider";
import { clearActiveMode, loadActiveMode, saveActiveMode, loadGameState, loadHighScores } from "./utils/storage";

/**
 * Lekérdezi, hogy az egyes pályamérethez tartozik-e félbehagyott, folytatható játékállás.
 * @returns Pályaméretre bontott logikai térkép a mentett játék meglétéről.
 */
function getSavedGamesMap(): Record<BoardSize, boolean> {
  return {
    4: loadGameState(4) !== null,
    8: loadGameState(8) !== null,
  };
}

/** 
 * Az alkalmazás gyökérkomponense: kezeli a kezdőképernyő és a játéktér közötti váltást, 
 * valamint betölti a perzisztált rekordokat és az aktív játékmódot. 
 */
export function App() {
  const [selectedSize, setSelectedSize] = useState<BoardSize | null>(loadActiveMode);
  const [bestScores, setBestScores] = useState(loadHighScores);
  const [savedGames, setSavedGames] = useState(getSavedGamesMap);
  
  const handleSelectMode = useCallback((size: BoardSize) => {
    saveActiveMode(size);
    setSelectedSize(size);
  }, []);
  const handleBackToMenu = useCallback(() => {
    clearActiveMode();
    setBestScores(loadHighScores());
    setSavedGames(getSavedGamesMap());
    setSelectedSize(null);
  }, []);

  return (
    <SoundProvider>
      {selectedSize === null ? (
        <StartScreen
          bestScores={bestScores}
          savedGames={savedGames}
          onSelectMode={handleSelectMode}
        />
      ) : (
        <GameScreen
          boardSize={selectedSize}
          onBackToMenu={handleBackToMenu}
        />
      )}
    </SoundProvider>
  );
}

export default App;