"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { TOTAL_STAGES } from "@/lib/stages-config";

interface ProgressBarProps {
  currentStage: number;
  totalStages?: number;
}

export function ProgressBar({
  currentStage,
  totalStages = TOTAL_STAGES,
}: ProgressBarProps) {
  const progress = ((currentStage - 1) / totalStages) * 100;

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Stage Indicators */}
      <div className="flex justify-between mb-2">
        {Array.from({ length: totalStages }, (_, i) => i + 1).map((stage) => (
          <motion.div
            key={stage}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: stage * 0.05 }}
            className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold",
              "transition-all duration-300",
              stage < currentStage && "bg-success-500 text-white",
              stage === currentStage && "bg-primary-500 text-white ring-4 ring-primary-300",
              stage > currentStage && "bg-gray-600 text-gray-400"
            )}
          >
            {stage < currentStage ? "✓" : stage}
          </motion.div>
        ))}
      </div>

      {/* Progress Track */}
      <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="h-full bg-gradient-to-r from-primary-500 to-success-500 rounded-full"
        />
      </div>

      {/* Label */}
      <div className="flex justify-between mt-2 text-xs text-gray-400">
        <span>Aşama {currentStage} / {totalStages}</span>
        <span>{Math.round(progress)}% Tamamlandı</span>
      </div>
    </div>
  );
}
