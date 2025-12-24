"use client";

import { motion, AnimatePresence } from "framer-motion";
import { formatScore } from "@/lib/utils";
import { useState, useEffect } from "react";

interface ScoreDisplayProps {
  score: number;
  showChange?: boolean;
}

export function ScoreDisplay({ score, showChange = true }: ScoreDisplayProps) {
  const [prevScore, setPrevScore] = useState(score);
  const [change, setChange] = useState(0);

  useEffect(() => {
    if (score !== prevScore) {
      setChange(score - prevScore);
      setPrevScore(score);

      // Clear change after animation
      const timeout = setTimeout(() => setChange(0), 1500);
      return () => clearTimeout(timeout);
    }
  }, [score, prevScore]);

  return (
    <div className="relative flex flex-col items-center">
      {/* Score Change Animation */}
      <AnimatePresence>
        {showChange && change !== 0 && (
          <motion.div
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: 1, y: -30 }}
            exit={{ opacity: 0 }}
            className={`absolute -top-2 text-lg font-bold ${
              change > 0 ? "text-success-400" : "text-danger-400"
            }`}
          >
            {change > 0 ? `+${change}` : change}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Score */}
      <motion.div
        key={score}
        initial={{ scale: 1.2 }}
        animate={{ scale: 1 }}
        className="text-3xl font-bold text-white"
      >
        {formatScore(score)}
      </motion.div>

      {/* Label */}
      <span className="text-xs text-gray-400 mt-1">Toplam Puan</span>
    </div>
  );
}

interface StageScoreProps {
  correctCount: number;
  wrongCount: number;
  requiredCorrect: number;
}

export function StageScore({
  correctCount,
  wrongCount,
  requiredCorrect,
}: StageScoreProps) {
  return (
    <div className="flex items-center gap-4">
      {/* Correct */}
      <div className="flex items-center gap-2">
        <span className="text-2xl">✅</span>
        <div className="flex flex-col">
          <span className="text-xl font-bold text-success-400">
            {correctCount} / {requiredCorrect}
          </span>
          <span className="text-xs text-gray-400">Doğru</span>
        </div>
      </div>

      {/* Wrong */}
      <div className="flex items-center gap-2">
        <span className="text-2xl">❌</span>
        <div className="flex flex-col">
          <span className="text-xl font-bold text-danger-400">{wrongCount}</span>
          <span className="text-xs text-gray-400">Yanlış</span>
        </div>
      </div>
    </div>
  );
}
