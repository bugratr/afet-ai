"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import {
  DndContext,
  DragEndEvent,
  DragStartEvent,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from "@dnd-kit/core";
import { motion, AnimatePresence } from "framer-motion";
import { DraggableItem, DropZone, Timer, StageScore, Button } from "./ui";
import { StageConfig, DraggableItemData } from "@/lib/types";
import { getDisasterColor, getDisasterIcon, shuffleArray, calculateBonus } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface DroppedItem extends DraggableItemData {
  dropZoneId: string;
}

interface StageContainerProps {
  config: StageConfig;
  onComplete: (result: {
    score: number;
    timeSpent: number;
    correctCount: number;
    wrongCount: number;
  }) => void;
  onPlaySound?: (sound: "correct" | "wrong" | "complete") => void;
}

export function StageContainer({ config, onComplete, onPlaySound }: StageContainerProps) {
  const [items, setItems] = useState<DraggableItemData[]>([]);
  const [droppedItems, setDroppedItems] = useState<DroppedItem[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(true);
  const [isCompleted, setIsCompleted] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const timeSpentRef = useRef(0);

  const correctCount = droppedItems.filter((item) => item.isCorrect).length;
  const wrongCount = droppedItems.filter((item) => !item.isCorrect).length;
  const isStageComplete = correctCount >= config.requiredCorrect;
  const allItemsPlaced = items.length === 0 && droppedItems.length > 0;

  // Shuffle items on mount
  useEffect(() => {
    setItems(shuffleArray(config.items));
    setDroppedItems([]);
    setIsRunning(true);
    setIsCompleted(false);
    setShowResults(false);
    timeSpentRef.current = 0;
  }, [config]);

  // Check completion - doğru tamamlandığında
  useEffect(() => {
    if (isStageComplete && !isCompleted) {
      setIsCompleted(true);
      setIsRunning(false);
      onPlaySound?.("complete");

      const baseScore = config.baseScore;
      const bonus = calculateBonus(config.timeLimit, timeSpentRef.current, baseScore);
      const penalty = wrongCount * 10;
      const finalScore = Math.max(0, baseScore + bonus - penalty);

      setTimeout(() => {
        setShowResults(true);
      }, 500);

      setTimeout(() => {
        onComplete({
          score: finalScore,
          timeSpent: timeSpentRef.current,
          correctCount,
          wrongCount,
        });
      }, 2500);
    }
  }, [isStageComplete, isCompleted, config, onComplete, onPlaySound, correctCount, wrongCount]);

  // Tüm itemlar yerleştirildi ama tamamlanmadı - 5 saniye sonra geç
  useEffect(() => {
    if (allItemsPlaced && !isStageComplete && !isCompleted) {
      setIsCompleted(true);
      setIsRunning(false);

      const baseScore = Math.floor(
        (correctCount / config.requiredCorrect) * config.baseScore * 0.3
      );
      const penalty = wrongCount * 10;
      const finalScore = Math.max(0, baseScore - penalty);

      setTimeout(() => {
        setShowResults(true);
      }, 500);

      // 5 saniye sonra geç
      setTimeout(() => {
        onComplete({
          score: finalScore,
          timeSpent: timeSpentRef.current,
          correctCount,
          wrongCount,
        });
      }, 5000);
    }
  }, [allItemsPlaced, isStageComplete, isCompleted, config, onComplete, correctCount, wrongCount]);

  const sensors = useSensors(
    useSensor(MouseSensor, {
      activationConstraint: { distance: 8 },
    }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 100, tolerance: 5 },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveId(null);
    const { active, over } = event;

    if (!over) return;

    const itemId = active.id as string;
    const dropZoneId = over.id as string;
    const item = items.find((i) => i.id === itemId);
    const dropZone = config.dropZones.find((z) => z.id === dropZoneId);

    if (!item || !dropZone) return;

    if (droppedItems.some((d) => d.id === itemId)) return;

    const isCorrect = dropZone.acceptsIds.includes(itemId);

    setDroppedItems((prev) => [...prev, { ...item, dropZoneId, isCorrect }]);

    onPlaySound?.(isCorrect ? "correct" : "wrong");

    setItems((prev) => prev.filter((i) => i.id !== itemId));
  };

  const handleTimeUp = useCallback(() => {
    if (isCompleted) return;
    setIsCompleted(true);
    setIsRunning(false);
    setShowResults(true);

    const baseScore = Math.floor(
      (correctCount / config.requiredCorrect) * config.baseScore * 0.5
    );
    const penalty = wrongCount * 10;
    const finalScore = Math.max(0, baseScore - penalty);

    setTimeout(() => {
      onComplete({
        score: finalScore,
        timeSpent: config.timeLimit,
        correctCount,
        wrongCount,
      });
    }, 2000);
  }, [isCompleted, correctCount, wrongCount, config, onComplete]);

  const handleTick = useCallback((elapsed: number) => {
    timeSpentRef.current = elapsed;
  }, []);

  const activeItem = items.find((i) => i.id === activeId);

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div
        className={cn(
          "p-6 bg-gradient-to-r rounded-t-2xl",
          getDisasterColor(config.disasterType)
        )}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="text-5xl">{getDisasterIcon(config.disasterType)}</span>
            <div>
              <h2 className="text-2xl font-bold text-white">{config.title}</h2>
              <p className="text-white/80">{config.description}</p>
            </div>
          </div>
          <Timer
            timeLimit={config.timeLimit}
            isRunning={isRunning}
            onTimeUp={handleTimeUp}
            onTick={handleTick}
          />
        </div>
      </div>

      {/* Instruction */}
      <div className="p-4 bg-white/10 backdrop-blur-sm">
        <p className="text-center text-lg text-white font-medium">
          📋 {config.instruction}
        </p>
      </div>

      {/* Game Area */}
      <DndContext
        sensors={sensors}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="flex-1 p-6 flex flex-col gap-8 overflow-auto">
          {/* Drop Zones */}
          <div className="flex flex-wrap justify-center gap-4">
            {config.dropZones.map((zone) => (
              <DropZone
                key={zone.id}
                id={zone.id}
                label={zone.label}
                icon={zone.icon}
                acceptsIds={zone.acceptsIds}
                droppedItems={droppedItems
                  .filter((d) => d.dropZoneId === zone.id)
                  .map((d) => ({
                    id: d.id,
                    label: d.label,
                    icon: d.icon,
                    isCorrect: zone.acceptsIds.includes(d.id),
                  }))}
              />
            ))}
          </div>

          {/* Draggable Items */}
          <div className="flex flex-wrap justify-center gap-4">
            {items.map((item) => (
              <DraggableItem
                key={item.id}
                id={item.id}
                label={item.label}
                icon={item.icon}
                isPlaced={droppedItems.some((d) => d.id === item.id)}
              />
            ))}
          </div>

          {/* Score Display */}
          <div className="flex justify-center">
            <StageScore
              correctCount={correctCount}
              wrongCount={wrongCount}
              requiredCorrect={config.requiredCorrect}
            />
          </div>
        </div>

        {/* Drag Overlay */}
        <DragOverlay>
          {activeItem && (
            <div className="flex flex-col items-center justify-center gap-3 p-6 rounded-2xl bg-white shadow-2xl border-2 border-red-500 min-w-[140px] min-h-[140px] scale-110">
              <span className="text-6xl">{activeItem.icon}</span>
              <span className="text-base font-semibold text-gray-700">
                {activeItem.label}
              </span>
            </div>
          )}
        </DragOverlay>
      </DndContext>

      {/* Results Overlay */}
      <AnimatePresence>
        {showResults && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/70 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white rounded-2xl p-8 text-center max-w-md"
            >
              <span className="text-6xl">
                {isStageComplete ? "🎉" : "😔"}
              </span>
              <h3 className="text-2xl font-bold mt-4">
                {isStageComplete ? "Aşama Tamamlandı!" : "Eksik Kaldı!"}
              </h3>
              <div className="mt-4 flex justify-center gap-6">
                <div>
                  <span className="text-3xl text-green-500 font-bold">
                    {correctCount}
                  </span>
                  <p className="text-gray-500">Doğru</p>
                </div>
                <div>
                  <span className="text-3xl text-red-500 font-bold">
                    {wrongCount}
                  </span>
                  <p className="text-gray-500">Yanlış</p>
                </div>
              </div>
              <p className="mt-4 text-gray-400">
                {isStageComplete
                  ? "Sonraki aşamaya geçiliyor..."
                  : "5 saniye sonra devam ediliyor..."}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
