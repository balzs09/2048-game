import type { BoardSize } from "../types/game";
import {ModeCard}  from "./ModeCard";
import "./StartScreen.css"

interface StartScreenProps {
    bestScores: Record<BoardSize, number>;
    savedGames: Record<BoardSize, boolean>;
    onSelectMode: (size: BoardSize) => void;
}

/**
 * Kezdőképernyő a játékmód választásával.
 */
export function StartScreen({
    bestScores,
    savedGames,
    onSelectMode,
}: StartScreenProps) {
    return (
        <main className="start-screen">
            <header className="start-header">
                <h1 className="start-title">2048</h1>
                <p className="start-subtitle">
                    Csúsztasd össze az azonos számokat, és érd el a cél-lapkát!
                </p>
            </header>
            <section className="mode-grid" aria-label="Játékmód választása">
                <ModeCard
                  size={4}
                  bestScore={bestScores[4]}
                  hasSavedGame={savedGames[4]}
                  onSelect={onSelectMode}
                />
                <ModeCard
                  size={8}
                  bestScore={bestScores[8]}
                  hasSavedGame={savedGames[8]}
                  onSelect={onSelectMode}
                />
            </section>
        </main>
    )
}