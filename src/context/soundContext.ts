import { createContext } from "react";

/**
 * A hangeffekt-kontextus által biztosított állapot és lejátszó függvények típusa.
 */
export interface SoundContextValue {
  isMuted: boolean;
  toggleMute: () => void;
  playMove: () => void;
  playMerge: (value?: number) => void;
  playWin: () => void;
  playGameOver: () => void;
}

/**
 * A hangeffekteket megosztó React kontextus.
 */
export const soundContext = createContext<SoundContextValue | null>(null);