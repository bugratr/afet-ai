import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

export function formatScore(score: number): string {
  return score.toLocaleString("tr-TR");
}

export function calculateBonus(
  timeLimit: number,
  timeSpent: number,
  baseScore: number
): number {
  if (timeSpent >= timeLimit) return 0;
  const timeRatio = (timeLimit - timeSpent) / timeLimit;
  return Math.floor(baseScore * timeRatio * 0.5); // Max 50% bonus
}

export function getDisasterColor(type: string): string {
  const colors: Record<string, string> = {
    earthquake: "from-amber-500 to-orange-600",
    fire: "from-red-500 to-orange-600",
    flood: "from-blue-500 to-cyan-600",
    landslide: "from-yellow-600 to-amber-700",
    firstaid: "from-green-500 to-emerald-600",
    final: "from-purple-500 to-pink-600",
  };
  return colors[type] || "from-gray-500 to-gray-600";
}

export function getDisasterIcon(type: string): string {
  const icons: Record<string, string> = {
    earthquake: "🏚️",
    fire: "🔥",
    flood: "🌊",
    landslide: "⛰️",
    firstaid: "🏥",
    final: "🎯",
  };
  return icons[type] || "⚠️";
}

export function getDisasterLabel(type: string): string {
  const labels: Record<string, string> = {
    earthquake: "Deprem",
    fire: "Yangın",
    flood: "Sel",
    landslide: "Heyelan",
    firstaid: "İlk Yardım",
    final: "Final",
  };
  return labels[type] || "Bilinmeyen";
}

export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}
