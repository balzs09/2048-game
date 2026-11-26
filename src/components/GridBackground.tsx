import type { BoardSize } from "../types/game";
import './GridBackground.css';

interface GridBackgroundProps{
    size: BoardSize;
}


export function GridBackground({size}: GridBackgroundProps){
    const cellCount = size * size;
    
    /**
     * A játéktábla statikus, üres háttércelláit kirajzoló rács.
     */
    return (
        <div className="grid-background" aria-hidden="true">
          {Array.from({ length: cellCount}, (_, index) => (
              <div key={index} className="grid-cell" />
          ))}
        </div>
    );
}