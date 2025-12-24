"use client";

import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface DraggableItemProps {
  id: string;
  label: string;
  icon: string;
  disabled?: boolean;
  isPlaced?: boolean;
}

export function DraggableItem({
  id,
  label,
  icon,
  disabled = false,
  isPlaced = false,
}: DraggableItemProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id,
      disabled: disabled || isPlaced,
    });

  const style = {
    transform: CSS.Translate.toString(transform),
  };

  if (isPlaced) {
    return null;
  }

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      className={cn(
        "flex flex-col items-center justify-center gap-3 p-6 rounded-2xl",
        "bg-white/95 backdrop-blur-sm shadow-xl border-3 border-transparent",
        "transition-all duration-200 cursor-grab active:cursor-grabbing",
        "min-w-[140px] min-h-[140px]",
        isDragging && "opacity-50 scale-110 shadow-2xl z-50 border-red-500",
        disabled && "opacity-50 cursor-not-allowed",
        !disabled && !isDragging && "hover:border-red-300 hover:shadow-2xl"
      )}
    >
      <span className="text-6xl">{icon}</span>
      <span className="text-base font-semibold text-gray-700 text-center">
        {label}
      </span>
    </motion.div>
  );
}
