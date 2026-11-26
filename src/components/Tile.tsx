import type { CSSProperties } from "react";
import type { TileData } from "../types/game";
import './Tile.css'

interface TileProps {
    tile: TileData;
}

/**
 * Egyetlen mozgó lapkát jelenít meg a játéktáblán.
 */
export function Tile({ tile }: TileProps) {
    const positionStyle = {
        '--row': tile.row,
        '--col': tile.col,
    } as CSSProperties;

    const valueClass = tile.value <= 16384 ? `tile-${tile.value}` : 'tile-super';
    const animationClass = tile.isNew
      ? 'tile-new'
      : tile.isMerged
        ? 'tile-merged'
        : '';

    return (
        <div className='tile' style ={positionStyle}>
            <div className={`tile-inner ${valueClass} ${animationClass}`.trim()}>
                {tile.value}
            </div>
        </div>
    )
}