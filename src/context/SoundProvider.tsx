import {
  useCallback,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { soundContext} from "./soundContext"
const MUTE_STORAGE_KEY = "2048_muted";

/**
 * Web Audio API alapú hangeffekt-szolgáltató kontextus.
 */
export function SoundProvider({ children }: { children: ReactNode }) {
  const [isMuted, setIsMuted] = useState<boolean>(() => {
    try {
      return localStorage.getItem(MUTE_STORAGE_KEY) === "true";
    } catch {
      return false;
    }
  });
  const audioCtxRef = useRef<AudioContext | null>(null);
  const getAudioContext = useCallback((): AudioContext | null => {
    if (typeof window === "undefined") return null;
    if (!audioCtxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        audioCtxRef.current = new AudioCtx();
      }
    }
    if (audioCtxRef.current && audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  }, []);

  const playTone = useCallback(
    (
      frequency: number,
      duration: number,
      type: OscillatorType = "sine",
      volume = 0.12,
      delay = 0,
    ) => {
      if (isMuted) return;
      const ctx = getAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(frequency, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    },
    [isMuted, getAudioContext],
  );

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(MUTE_STORAGE_KEY, String(next));
      } catch {
        void 0;
      }
      return next;
    });
  }, []);

  const playMove = useCallback(() => {
    playTone(180, 0.07, "triangle", 0.08);
  }, [playTone]);
  const playMerge = useCallback(
    (value = 4) => {
      const step = Math.min(Math.log2(Math.max(value, 2)), 14);
      const baseFreq = 260 + step * 35;
      playTone(baseFreq, 0.12, "sine", 0.14);
      playTone(baseFreq * 1.25, 0.14, "triangle", 0.08, 0.04);
    },
    [playTone],
  );
  const playWin = useCallback(() => {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      playTone(freq, 0.22, "triangle", 0.14, idx * 0.09);
    });
  }, [playTone]);
  const playGameOver = useCallback(() => {
    const notes = [392.0, 349.23, 311.13, 261.63];
    notes.forEach((freq, idx) => {
      playTone(freq, 0.26, "sawtooth", 0.07, idx * 0.13);
    });
  }, [playTone]);

  return (
    <soundContext.Provider
      value={{
        isMuted,
        toggleMute,
        playMove,
        playMerge,
        playWin,
        playGameOver,
      }}
    >
      {children}
    </soundContext.Provider>
  );
}


