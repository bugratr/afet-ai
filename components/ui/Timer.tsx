"use client";

import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { formatTime, cn } from "@/lib/utils";

interface TimerProps {
  timeLimit: number;
  isRunning: boolean;
  onTimeUp: () => void;
  onTick?: (elapsed: number) => void;
}

export function Timer({ timeLimit, isRunning, onTimeUp, onTick }: TimerProps) {
  const [elapsed, setElapsed] = useState(0);
  const remaining = Math.max(0, timeLimit - elapsed);
  const progress = (remaining / timeLimit) * 100;
  const isLow = remaining <= 10;
  const isCritical = remaining <= 5;

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setElapsed((prev) => {
        const newElapsed = prev + 1;
        onTick?.(newElapsed);
        if (newElapsed >= timeLimit) {
          onTimeUp();
          return prev;
        }
        return newElapsed;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, timeLimit, onTimeUp, onTick]);

  useEffect(() => {
    setElapsed(0);
  }, [timeLimit]);

  return (
    <div className="flex flex-col items-center gap-2">
      {/* Time Display */}
      <motion.div
        animate={isCritical ? { scale: [1, 1.1, 1] } : {}}
        transition={{ repeat: Infinity, duration: 0.5 }}
        className={cn(
          "text-4xl font-bold font-mono",
          !isLow && "text-white",
          isLow && !isCritical && "text-warning-400",
          isCritical && "text-danger-400"
        )}
      >
        {formatTime(remaining)}
      </motion.div>

      {/* Progress Bar */}
      <div className="w-48 h-2 bg-gray-700 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: "100%" }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3 }}
          className={cn(
            "h-full rounded-full transition-colors duration-300",
            !isLow && "bg-primary-500",
            isLow && !isCritical && "bg-warning-500",
            isCritical && "bg-danger-500"
          )}
        />
      </div>

      {/* Label */}
      <span className="text-xs text-gray-400">Kalan Süre</span>
    </div>
  );
}

export function useTimer(timeLimit: number, isRunning: boolean) {
  const [elapsed, setElapsed] = useState(0);

  const reset = useCallback(() => {
    setElapsed(0);
  }, []);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setElapsed((prev) => {
        if (prev >= timeLimit) return prev;
        return prev + 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, timeLimit]);

  return {
    elapsed,
    remaining: Math.max(0, timeLimit - elapsed),
    isTimeUp: elapsed >= timeLimit,
    reset,
  };
}
