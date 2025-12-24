"use client";

import { useCallback, useRef, useEffect } from "react";

// Simple sound generation using Web Audio API
function createBeep(
  frequency: number,
  duration: number,
  type: OscillatorType = "sine",
  volume: number = 0.3
): () => void {
  return () => {
    try {
      const audioContext = new (window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.frequency.value = frequency;
      oscillator.type = type;
      gainNode.gain.value = volume;

      oscillator.start();
      gainNode.gain.exponentialRampToValueAtTime(
        0.01,
        audioContext.currentTime + duration
      );
      oscillator.stop(audioContext.currentTime + duration);
    } catch (e) {
      console.warn("Audio not supported:", e);
    }
  };
}

// Sound effect generators
const sounds = {
  correct: createBeep(800, 0.15, "sine", 0.3),
  wrong: createBeep(200, 0.3, "square", 0.2),
  complete: () => {
    // Play ascending notes
    [523, 659, 784].forEach((freq, i) => {
      setTimeout(() => createBeep(freq, 0.2, "sine", 0.25)(), i * 100);
    });
  },
  finish: () => {
    // Play victory fanfare
    [523, 659, 784, 1047].forEach((freq, i) => {
      setTimeout(() => createBeep(freq, 0.3, "sine", 0.3)(), i * 150);
    });
  },
  tick: createBeep(440, 0.05, "sine", 0.1),
  click: createBeep(600, 0.05, "sine", 0.2),
};

export function useSoundEffects() {
  const playCorrect = useCallback(() => sounds.correct(), []);
  const playWrong = useCallback(() => sounds.wrong(), []);
  const playComplete = useCallback(() => sounds.complete(), []);
  const playFinish = useCallback(() => sounds.finish(), []);
  const playTick = useCallback(() => sounds.tick(), []);
  const playClick = useCallback(() => sounds.click(), []);

  return {
    playCorrect,
    playWrong,
    playComplete,
    playFinish,
    playTick,
    playClick,
  };
}
