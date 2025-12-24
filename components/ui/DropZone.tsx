"use client";

import { useDroppable } from "@dnd-kit/core";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface DroppedItem {
  id: string;
  label: string;
  icon: string;
  isCorrect: boolean;
}

interface DropZoneProps {
  id: string;
  label: string;
  icon?: string;
  acceptsIds: string[];
  droppedItems?: DroppedItem[];
  showFeedback?: boolean;
  multiple?: boolean;
}

export function DropZone({
  id,
  label,
  icon,
  acceptsIds,
  droppedItems = [],
  showFeedback = true,
  multiple = true,
}: DropZoneProps) {
  const { isOver, setNodeRef, active } = useDroppable({ id });

  const isValidDrop = active ? acceptsIds.includes(active.id as string) : false;
  const hasItems = droppedItems.length > 0;

  return (
    <motion.div
      ref={setNodeRef}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "relative flex flex-col items-center justify-center gap-3 p-8 rounded-2xl",
        "border-4 border-dashed transition-all duration-300",
        "min-w-[180px] min-h-[180px]",
        !isOver && !hasItems && "border-gray-300 bg-gray-50/50",
        isOver && isValidDrop && "border-success-500 bg-success-500/10 scale-105",
        isOver && !isValidDrop && "border-danger-500 bg-danger-500/10 scale-105",
        hasItems && "border-solid"
      )}
    >
      {/* Zone Label */}
      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-2 bg-white rounded-full shadow-md">
        <span className="text-sm font-bold text-gray-700 whitespace-nowrap flex items-center gap-2">
          {icon && <span className="text-2xl">{icon}</span>}
          {label}
        </span>
      </div>

      {/* Dropped Items */}
      <AnimatePresence mode="popLayout">
        {droppedItems.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className={cn(
              "flex flex-col items-center gap-2 p-4 rounded-xl",
              showFeedback && item.isCorrect && "bg-success-100 border-2 border-success-500",
              showFeedback && !item.isCorrect && "bg-danger-100 border-2 border-danger-500 animate-shake",
              !showFeedback && "bg-primary-100 border-2 border-primary-300"
            )}
          >
            <span className="text-5xl">{item.icon}</span>
            <span className="text-sm font-semibold text-gray-700">{item.label}</span>
            {showFeedback && (
              <span className="text-2xl">
                {item.isCorrect ? "✅" : "❌"}
              </span>
            )}
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Empty State */}
      {!hasItems && (
        <div className="flex flex-col items-center gap-3 text-gray-400">
          <span className="text-5xl opacity-50">📥</span>
          <span className="text-sm font-medium">Buraya bırakın</span>
        </div>
      )}

      {/* Drop Indicator */}
      {isOver && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            background: isValidDrop
              ? "radial-gradient(circle, rgba(34,197,94,0.2) 0%, transparent 70%)"
              : "radial-gradient(circle, rgba(239,68,68,0.2) 0%, transparent 70%)",
          }}
        />
      )}
    </motion.div>
  );
}
