import type { BoardSize, GameState, HighScores, TileData } from "../types/game";

const HIGH_SCORES_KEY = '2048-high-scores';
const GAME_STATE_PREFIX = '2048-game-state-';
const ACTIVE_MODE_KEY = '2048-active-mode';

/**
 * Ellenőrzi, hogy egy kiolvasott objektum érvényes lapka-e.
 * @param item - Az ellenőrizendő ismeretlen adat.
 * @returns Igaz, h az objektum rendelkezik a szükséges mezőkkel.
 */
function isValidTile(item: unknown): item is TileData {
    if (typeof item !== 'object' || item === null) return false;
    const candidate = item as Record<string, unknown>
    return (
        typeof candidate.id === 'number' &&
        typeof candidate.value === 'number' &&
        typeof candidate.row === 'number' &&
        typeof candidate.col === 'number'
    );
}

/**
 * Betölti a 4x4-es és 8x8-as módok rekord pontszámait a localStorage-ból.
 * @returns A pályamérethez tartozó rekord pontszámok objektuma.
 */
export function loadHighScores(): HighScores {
    try{
        const raw = localStorage.getItem(HIGH_SCORES_KEY);
        if(!raw) return {4: 0, 8:0};

        const parsed = JSON.parse(raw) as Record<string, unknown>
        return{
            4: typeof parsed[4] === 'number' && parsed[4] >= 0 ? parsed[4] : 0,
            8: typeof parsed[8] === 'number' && parsed[8] >= 0 ? parsed[8] : 0,
        };
    } catch{
        return {4: 0, 8:0};
    }
}

/**
 * Elmenti a rekord pontszámokat a localStorage-ban
 * @param scores - A mentendő rekord pontszámok objketuma
 */
export function saveHighScores(scores: HighScores): void {
    try{
        localStorage.setItem(HIGH_SCORES_KEY, JSON.stringify(scores));
    } catch(error){
        console.warn('Nem sikerült menteni a rekord pontszámokat:', error);
    }
}

/**
 * Betölti az adott pályamérethez tartozó félbehagyott játékállást.
 * @param size - A játéktábla mérete (4 vagy 8).
 * @returns A mentett játékállás, vagy null, ha nincs érvényes mentés.
 */
export function loadGameState(size: BoardSize): GameState | null {
    try{
        const raw = localStorage.getItem(`${GAME_STATE_PREFIX}${size}`);
        if (!raw) return null;
        const parsed = JSON.parse(raw) as Record<string, unknown>
        if(!Array.isArray(parsed.tiles) || parsed.tiles.length === 0) return null;
        if(!parsed.tiles.every(isValidTile)) return null;
        
        //Betöltéskor animációs jelzők törlésre kerülnek, hogy ne ismétlődjön meg az animáció.
        const cleanTiles: TileData[] = parsed.tiles.map((tile) => ({
            ...tile,
            isMerged: false,
            isNew: false,
        }));
        return {
            size,
            tiles: cleanTiles,
            score: typeof parsed.score === 'number' ? parsed.score : 0,
            hasWon: Boolean(parsed.hasWon),
            keepPlaying: Boolean(parsed.keepPlaying),
            isGameOver: Boolean(parsed.isGameOver),
        };
    } catch {
        return null;
    }
}

/**
 * Elmenti az aktuális játékállást a pályamérethez tartozó kulcs alá.
 * @param size - A játéktábla mérete.
 * @param state - A mentendő játékállás.
 */
export function saveGameState(size: BoardSize, state: GameState): void {
    try{
        localStorage.setItem(`${GAME_STATE_PREFIX}${size}`, JSON.stringify(state))
    } catch(error){
        console.warn('Nem sikerült menteni az aktuális játékállást.', error)    
    }
}

/**
 * Törli az adott pályamérethez tartozó mentett játékállást.
 * @param size -A játéktábla mérete.
 */
export function clearGameState(size: BoardSize): void {
    try{
        localStorage.removeItem(`${GAME_STATE_PREFIX}${size}`);
    } catch(error){
        console.warn('Nem sikerült törölni az aktuális játékállást.',error);
    }
}

/**
 * Betölti az utoljára aktív játékmódot, ha van hozzá érvényes mentett játéktállás.
 * @returns Az aktív pályaméret (4 vagy 8), vagy null, főmenűben tartózkodáskor.
 */
export function loadActiveMode(): BoardSize | null {
    try {
        const raw = localStorage.getItem(ACTIVE_MODE_KEY);
        const parsed: BoardSize | null = raw === '4' ? 4 : raw === '8' ? 8 : null;
        if (parsed && loadGameState(parsed) !== null) {
            return parsed;
        }
    } catch{
        return null;
    }
    return null;
}

/**
 * Elmenti az aktuálisan megnyitott játékmódot a localStorage-ba.
 * @param size - A játéktábla mérete.
 */
export function saveActiveMode(size: BoardSize): void {
    try{
        localStorage.setItem(ACTIVE_MODE_KEY, String(size));
    } catch (error){
        console.warn('Nem sikerült menteni az aktív játékmódot:', error);
    }
}

/**
 * Törli az aktív játékmód jelzését (főmenübe lépéskor).
 */
export function clearActiveMode(): void {
    try {
        localStorage.removeItem(ACTIVE_MODE_KEY);
    } catch (error) {
        console.warn('Nem sikerült törölni az aktív játékmódot:', error);
    }
}