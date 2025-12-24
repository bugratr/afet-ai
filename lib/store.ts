"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { GameState, StageResult, LeaderboardEntry } from "./types";

interface GameStore extends GameState {
  // Actions
  startGame: (playerName: string) => void;
  endGame: () => void;
  nextStage: () => void;
  setStage: (stage: number) => void;
  pauseGame: () => void;
  resumeGame: () => void;
  addScore: (points: number) => void;
  addTime: (seconds: number) => void;
  recordStageResult: (result: StageResult) => void;
  placeItem: (itemId: string, dropZoneId: string) => void;
  removeItem: (itemId: string) => void;
  clearPlacedItems: () => void;
  resetGame: () => void;
}

const initialState: GameState = {
  currentStage: 0,
  isPlaying: false,
  isPaused: false,
  playerName: "",
  totalScore: 0,
  totalTime: 0,
  stageResults: [],
  placedItems: {},
};

export const useGameStore = create<GameStore>()((set, get) => ({
  ...initialState,

  startGame: (playerName: string) =>
    set({
      isPlaying: true,
      isPaused: false,
      playerName,
      currentStage: 1,
      totalScore: 0,
      totalTime: 0,
      stageResults: [],
      placedItems: {},
    }),

  endGame: () =>
    set({
      isPlaying: false,
      isPaused: false,
    }),

  nextStage: () =>
    set((state) => ({
      currentStage: state.currentStage + 1,
      placedItems: {},
    })),

  setStage: (stage: number) =>
    set({
      currentStage: stage,
      placedItems: {},
    }),

  pauseGame: () => set({ isPaused: true }),

  resumeGame: () => set({ isPaused: false }),

  addScore: (points: number) =>
    set((state) => ({
      totalScore: state.totalScore + points,
    })),

  addTime: (seconds: number) =>
    set((state) => ({
      totalTime: state.totalTime + seconds,
    })),

  recordStageResult: (result: StageResult) =>
    set((state) => ({
      stageResults: [...state.stageResults, result],
      totalScore: state.totalScore + result.score,
      totalTime: state.totalTime + result.timeSpent,
    })),

  placeItem: (itemId: string, dropZoneId: string) =>
    set((state) => ({
      placedItems: { ...state.placedItems, [itemId]: dropZoneId },
    })),

  removeItem: (itemId: string) =>
    set((state) => {
      const newPlacedItems = { ...state.placedItems };
      delete newPlacedItems[itemId];
      return { placedItems: newPlacedItems };
    }),

  clearPlacedItems: () => set({ placedItems: {} }),

  resetGame: () => set(initialState),
}));

// Leaderboard Store
interface LeaderboardStore {
  entries: LeaderboardEntry[];
  addEntry: (entry: Omit<LeaderboardEntry, "id" | "date">) => void;
  clearEntries: () => void;
  getTopEntries: (count?: number) => LeaderboardEntry[];
}

export const useLeaderboardStore = create<LeaderboardStore>()(
  persist(
    (set, get) => ({
      entries: [],

      addEntry: (entry) =>
        set((state) => {
          const newEntry: LeaderboardEntry = {
            ...entry,
            id: crypto.randomUUID(),
            date: new Date().toISOString(),
          };
          const newEntries = [...state.entries, newEntry].sort(
            (a, b) => b.score - a.score
          );
          return { entries: newEntries.slice(0, 100) }; // Keep top 100
        }),

      clearEntries: () => set({ entries: [] }),

      getTopEntries: (count = 10) => {
        return get().entries.slice(0, count);
      },
    }),
    {
      name: "afet-leaderboard",
    }
  )
);
