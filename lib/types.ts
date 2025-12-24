export type DisasterType = "earthquake" | "fire" | "flood" | "landslide";

export interface DraggableItemData {
  id: string;
  label: string;
  icon: string;
  isCorrect: boolean;
  category?: string;
}

export interface DropZoneData {
  id: string;
  label: string;
  acceptsIds: string[];
  icon?: string;
}

export interface StageConfig {
  id: number;
  title: string;
  description: string;
  disasterType: DisasterType;
  instruction: string;
  timeLimit: number; // seconds
  baseScore: number;
  items: DraggableItemData[];
  dropZones: DropZoneData[];
  requiredCorrect: number;
}

export interface StageResult {
  stageId: number;
  score: number;
  timeSpent: number;
  correctCount: number;
  wrongCount: number;
  completed: boolean;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  score: number;
  totalTime: number;
  date: string;
  completedStages: number;
}

export interface GameState {
  currentStage: number;
  isPlaying: boolean;
  isPaused: boolean;
  playerName: string;
  totalScore: number;
  totalTime: number;
  stageResults: StageResult[];
  placedItems: Record<string, string>; // itemId -> dropZoneId
}
