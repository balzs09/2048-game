import type { CSSProperties } from "react";
import type { BoardSize, MoveDirection, TileData } from "../types/game";
import { GridBackground } from "./GridBackground";
import { Tile } from "./Tile";
import { useKeyboard } from "../hooks/useKeyboard";
import { useSwipe } from "../hooks/useSwipe";
import "./GameBoard.css";

interface GameBoardProps {
  tiles: TileData[];
  size: BoardSize;
  onMove: (direction: MoveDirection) => void;
  disabled?: boolean;
}

/**
 * A teljes játéktábla konténere: összefogja az üres rácsot és a mozgó lapkákat.
 */
export function GameBoard({ tiles, size, onMove, disabled = false }: GameBoardProps) {
  useKeyboard(onMove, !disabled);
  const swipeHandlers = useSwipe(onMove, !disabled);
  const boardStyle = {
    "--size": size,
  } as CSSProperties;

  const sortedTiles = [...tiles].sort((a, b) =>
    a.id < b.id ? -1 : a.id > b.id ? 1 : 0,
  );
  return (
    <div className="game-board" data-size={size} style={boardStyle} {...swipeHandlers}>
      <div className="game-board-inner">
        <GridBackground size={size} />
        <div className="tile-layer">
          {sortedTiles.map((tile) => (
            <Tile key={tile.id} tile={tile} />
          ))}
        </div>
      </div>
    </div>
  );
}
