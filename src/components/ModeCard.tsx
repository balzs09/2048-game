import type { BoardSize } from "../types/game";
import "./StartScreen.css";

interface ModeCardProps {
    size: BoardSize;
    bestScore: number;
    hasSavedGame?: boolean;
    onSelect: (size: BoardSize) => void;
}

/**
 * Választható játékmód-kártya a kezdőképernyőre.
 */
export function ModeCard({
    size,
    bestScore,
    hasSavedGame = false,
    onSelect,
}: ModeCardProps) {
    const title = size === 4 ? "Klasszikus" : "Óriás tábla";
    const target = size === 4 ? "2048" : "16384";

    return(
        <button
          type="button"
          className="mode-card"
          onClick={() => onSelect(size)}
        >
            {hasSavedGame && (
                <span className="mode-badge">Folytatható játék</span>
            )}
            <div className="mode-size">
                {size} x {size}
            </div>
            <h2 className="mode-title">{title}</h2>
            <p className="mode-target">Cél: {target}</p>
            <div className="mode-best">
                <span>Rekord</span>
                <strong>{bestScore}</strong>
            </div>

        </button>
    )
}