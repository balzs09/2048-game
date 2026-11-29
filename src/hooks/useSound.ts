import { useContext } from "react";
import {soundContext,  type SoundContextValue} from "../context/soundContext";

/**
 * A hangeffekt kontextus felhasználása.
 */
export function useSound(): SoundContextValue {
  const ctx = useContext(soundContext);
  if (!ctx) {
    throw new Error("A useSound csak SoundProvider-en belül használható!");
  }
  return ctx;
}