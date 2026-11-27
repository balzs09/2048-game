import type { CSSProperties } from "react";
import type { BoardSize, TileData } from "../types/game";
import { GridBackground } from "./GridBackground";
import { Tile } from "./Tile";
import "./GameBoard.css";

interface GameBoardProps {
  tiles: TileData[];
  size: BoardSize;
}

/**
 * A teljes játéktábla konténere: összefogja az üres rácsot és mozgó lapkát.
 */
export function GameBoard({ tiles, size }: GameBoardProps) {
  const boardStyle = {
    "--size": size,
  } as CSSProperties;

  const sortedTiles = [...tiles].sort((a, b) =>
    a.id < b.id ? -1 : a.id > b.id ? 1 : 0,
  );
  return (
    <div className="game-board" data-size={size} style={boardStyle}>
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
