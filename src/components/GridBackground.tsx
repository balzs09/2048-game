import type { BoardSize } from "../types/game";
import "./GridBackground.css";

interface GridBackgroundProps {
  size: BoardSize;
}

/**
 * A játéktábla statikus, üres háttércelláit kirajzoló rács.
 */
export function GridBackground({ size }: GridBackgroundProps) {
  const cellCount = size * size;
  return (
    <div className="grid-background" aria-hidden="true">
      {Array.from({ length: cellCount }, (_, index) => (
        <div key={index} className="grid-cell" />
      ))}
    </div>
  );
}
