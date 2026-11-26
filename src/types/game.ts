/**
 * A választható játéktábla méretek (4x4 normál, 8x8 nagy pálya).
 */
export type BoardSize = 4 | 8;

/**
 * A lehetséges elmozdulási irányok a billentyűzettel vagy swipe-pal.
 */
export type MoveDirection = 'up' | 'down' | 'left' | 'right';
/**
 * Egyetlen számozott lapka adatai a játéktáblán.
 */
export interface TileData {
    /**Egyedi azonosító a React key-hez és a sima csúszási animációkhoz. */
    id: number;
    /**A lapka aktuális értéke. */
    value: number;
    /** Sorindex. */
    row: number;
    /** Oszlopindex. */
    col: number;
    /** A lapka újonnan generált-e a táblán (megjelenési animációhoz). */
    isNew?: boolean;
    /** A lapka összeolvadt-e egy másik lapkával (összeolvadási animációhoz). */
    isMerged?: boolean;
}

/**
 * Egy futó vagy félbehagyott játék állapota.
 */
export interface GameState {
    /** A játéktábla mérete. */
    size: BoardSize;
    /** A táblán lévő aktív lapkák listája. */
    tiles: TileData[];
    /** Az aktuális menetben elért pontszám. */
    score: number;
    /** Igaz, ha a játékos elérte a pályamérethez tartozó célértéket. */
    hasWon: boolean;
    /** Igaz, ha a játékos győzelem után a folytatást választotta */
    keepPlaying?: boolean;
    /** Igaz, ha nincs több érvényes lépés a táblán. */
    isGameOver: boolean;
}

/**
 * A mindenkori legmagasabb pontszámok pályaméretkek szerint tárolva.
 */
export type HighScores = Record<BoardSize, number>;

/**
 * A pályamérethez tartozó célértékek, amelyet elérve a játékos győzelmet arat.
 */
export const WINNING_SCORE: Record<BoardSize, number> = {
    4: 2048,
    8: 16384,
};