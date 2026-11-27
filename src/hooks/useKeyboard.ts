import { useEffect } from "react";
import type { MoveDirection } from "../types/game";

const KEY_TO_DIRECTION: Record<string, MoveDirection> = {
    arrowup: "up",
    arrowdown: "down",
    arrowleft: "left",
    arrowright: "right",
    w: "up",
    a: "left",
    s: "down",
    d: "right",
};

/**
 * A nyílbillentyűk és WASD leütéseit alakítja át játékbeli lépésekké.
 * @param onMove - Lépést végrehajtó függvény.
 * @param enabled - Aktív-e a billentyűfigyelés.
 */
export function useKeyboard(
    onMove: (direction: MoveDirection) => void,
    enabled: boolean = true
) {
    useEffect(() => {
        if(!enabled) return;
        const handleKeyDown = (event: KeyboardEvent) => {
            if(event.repeat) return;
            const direction = KEY_TO_DIRECTION[event.key.toLowerCase()];
            if(!direction) return;
            event.preventDefault();
            onMove(direction);
        };
        
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [onMove, enabled]);
}