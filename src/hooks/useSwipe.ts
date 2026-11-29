import { useCallback, useRef, type TouchEvent } from "react";
import type { MoveDirection } from "../types/game"; 

/**
 * Érintőképernyős húzások felismerése a játéktáblán.
 */
export function useSwipe (
    onSwipe: (direction: MoveDirection) => void,
    enabled = true,
    treshold = 30
) {
    const startPosRef = useRef<{ x: number; y: number} | null>(null);
    const onTouchStart = useCallback( 
        (e: TouchEvent) => {
            if (!enabled || e.touches.length !== 1) return ;
            const touch = e.touches[0];
            startPosRef.current = {x: touch.clientX, y: touch.clientY}
        },
        [enabled]
    );
    const onTouchEnd = useCallback(
        (e:TouchEvent) => {
            if(!enabled || !startPosRef.current || e.changedTouches.length === 0){
                return;
            }
            const touch = e.changedTouches[0];
            const dx = touch.clientX - startPosRef.current.x;
            const dy = touch.clientY - startPosRef.current.y;
            startPosRef.current = null;
            if(Math.max(Math.abs(dx), Math.abs(dy)) < treshold) return;
            if(Math.abs(dx) > Math.abs(dy)){
                onSwipe(dx > 0 ? "right" : "left" )
            } else {
                onSwipe(dy > 0 ? "down" : "up")
            }
        },
        [enabled, onSwipe, treshold]
    );

    return { onTouchStart, onTouchEnd}
}