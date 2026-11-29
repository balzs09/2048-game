import { createContext } from "react";

export interface SoundContextValue {
  isMuted: boolean;
  toggleMute: () => void;
  playMove: () => void;
  playMerge: (value?: number) => void;
  playWin: () => void;
  playGameOver: () => void;
}
export const soundContext = createContext<SoundContextValue | null>(null);