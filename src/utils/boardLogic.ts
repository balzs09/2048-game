import {type BoardSize, type MoveDirection, type TileData, type GameState, WINNING_SCORE} from '../types/game';

/**
 * A lépés végrehajtása után visszaadott eredményobjektum
 */
export interface MoveResult {
    /** A frissített lapkalista az új koordinátákkal és az esetleges új lapkákkal. */
    tiles: TileData[];
    /** Az adott lépés során megszerzett pontszám. */
    scoreGained: number;
    /** Igaz, ha legalább egy lapka elmozdult. */
    moved: boolean;
    /** Igaz, ha egy táblán található lapka elérte vagy meghaladta a célértéket. */
    hasWon: boolean;
    /** Igaz, ha nincs több érvényes lépés a táblán. */
    isGameOver: boolean;
}

/**
 * Belső számláló az újonnan generált lapkák egyedi azonosítójának kiosztásához.
 */
let idCounter = 1;

/**
 * Ütközésmentes egyedi azonosítót generál egy új lapkához.
 * @param existingTiles - A táblán már meglévő lapkák listája.
 * @returns Egy garantáltan egyedi pozitív egész szám
 */
function generateNextId(existingTiles: TileData[]): number {
    const maxId = existingTiles.reduce((max, tile) => Math.max(max, tile.id), 0);
    idCounter = Math.max(idCounter, maxId)+1;
    return idCounter;   
}

/**
 * Véletlenszerű üres mezőre elhelyez egy új lapkát (90% eséllyel 2-est, 10% eséllyel 4-est)
 * @param tiles - A táblán lévő aktuális lapkák listája
 * @param size - A játéktábla mérete
 * @returns Az új lapkával kiegészített lista
 */
export function spawnRandomTile(tiles: TileData[], size: BoardSize): TileData[] {
    const occupied = new Set(tiles.map((t) => `${t.row}-${t.col}`))
    const emptyCells: Array<{row: number; col: number}> = [];

    for(let row = 0; row<size; row++){
        for (let col = 0; col<size; col++){
            if (!occupied.has(`${row}-${col}`)){
                emptyCells.push({row, col})
            }
        }
    }

    if (emptyCells.length === 0) {
        return tiles;
    }

    const randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    const newTile : TileData = {
        id : generateNextId(tiles),
        value: Math.random() < 0.9 ? 2 : 4,
        row: randomCell.row,
        col: randomCell.col,
        isNew : true,
        isMerged : false,
    };

    return [...tiles, newTile]
}

/**
 * Létrehoz két véletlenszerű lapkát egy új játék indításakor.
 * @param size - A játéktábla mérete
 * @returns A két kezdő lapkát tartalmazó lista.
 */
export function createInitialTiles(size: BoardSize): TileData[] {
    const first = spawnRandomTile([], size);
    return spawnRandomTile(first,size);
}

/**
 * Ellenőrzi, hogy a táblán lévő bármelyik lapka elérte-e a pályamérethez tartozó győzelmi értéket.
 * @param tiles - A táblán lévő lapkák listája.
 * @param size - A játéktábla mérete.
 * @returns Igaz, ha van legalább egy győzelmi értéket elérő lapka.
 */
export function hasReachedWinningScore(tiles: TileData[], size: BoardSize): boolean {
    const target = WINNING_SCORE[size];
    return tiles.some((tile) => tile.value >= target);
}

/**
 * Megvizsgálja, hogy van-e még legalább egy érvényes lépés.
 * @param tiles - A táblán lévő lapkák listája.
 * @param size - A játéktábla mérete.
 * @returns Igaz, ha a játék folytatható.
 */
export function canMove(tiles: TileData[], size: BoardSize): boolean {
    if(tiles.length < size*size){
        return true;
    }

    const grid: number[][] = Array.from({ length: size}, () => Array(size).fill(0));
    for(const tile of tiles) {
        grid[tile.row][tile.col] = tile.value;
    } 

    for (let row =0; row<size;row++){
        for (let col=0; col<size;col++){
            const current = grid[row][col];
            if (col + 1 < size && grid[row][col+1] === current){
                return true;
            }
            if(row + 1 < size && grid[row+1][col] === current) {
                return true;
            }
        }
    }
    return false;
}

/**
 * Elmozdítja a lapkákat a megadott irányban, összevonja az azonos szomszédokat és ha történt elmozdulás , új lapkát generál a táblára.
 * @param tiles - A táblán lévő aktuális lapkák listája.
 * @param size  - A játéktábla mérete.
 * @param direction - Az elmozdulás iránya.
 * @returns A lépés utáni új állapot adatai
 */
export function moveTiles(tiles: TileData[], size: BoardSize, direction: MoveDirection): MoveResult {
    const isHorizontal = direction === 'left' ||  direction === 'right';
    const toHighIndex = direction === 'right' || direction === 'down';
    const nextTiles: TileData[] = [];
    let scoreGained = 0;
    let moved = false;
    // A tábla feldolgozása soronként vagy oszloponként
    for (let lineIndex =0; lineIndex < size; lineIndex++){
        const lineTiles = tiles.filter( (tile) => isHorizontal ? tile.row === lineIndex : tile.col === lineIndex);

        //A sor/oszlop lapkái a mozgás irányának megfelelő sorrendbe rendezése.
        lineTiles.sort( (a,b) => {
            const posA = isHorizontal ? a.col : a.row;
            const posB = isHorizontal ? b.col : b.row;
            return toHighIndex? posB - posA : posA - posB;
        });
        const processedLine: TileData[] = [];
        let targetCoord = toHighIndex ? size-1 : 0;
        const step = toHighIndex? -1 : 1;
        for(const tile of lineTiles){
            const lastPlaced = processedLine[processedLine.length-1]
            //Ha az előző lapka értéke megegyező, és ebben a körben még nem olvadt össze a két lapka összeolvad.
            if(lastPlaced && !lastPlaced.isMerged && tile.value === lastPlaced.value){
                const mergedValue = lastPlaced.value *2;
                lastPlaced.value = mergedValue
                lastPlaced.isMerged = true;
                scoreGained += mergedValue;
                moved = true;
            }
            else{
                const newRow = isHorizontal? lineIndex : targetCoord;
                const newCol = isHorizontal? targetCoord : lineIndex;

                if(newRow !== tile.row || newCol !== tile.col){
                    moved = true;
                }            
                processedLine.push({
                ...tile,
                row: newRow,
                col: newCol,
                isNew: false,
                isMerged: false,
                });
                targetCoord += step;
            }
        }
        nextTiles.push(...processedLine);
    }
    //Csak akkor jelenik meg új lapka, ha elmozdult valami
    const finalTiles = moved ? spawnRandomTile(nextTiles, size) : tiles;
    return{
        tiles: finalTiles,
        scoreGained,
        moved,
        hasWon: hasReachedWinningScore(finalTiles, size),
        isGameOver: !canMove(finalTiles, size),
    };
}

/**
 * Létrehoz egy tiszta kezdő játékállást a megadott táblamérethez.
 * @param size - A játéktábla mérete.
 * @returns Az inicializált játékállás.
 */
export function createFreshGameState(size: BoardSize): GameState {
    return {
        size,
        tiles: createInitialTiles(size),
        score: 0,
        isGameOver: false,
        hasWon: false,
    };
}