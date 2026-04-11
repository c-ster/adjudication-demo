"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface ProgressBarProps {
  value: number; // 0-1
  label?: string;
  showPercent?: boolean;
  size?: "sm" | "md";
  className?: string;
  colorThresholds?: boolean;
}

function getBarColor(value: number, colorThresholds: boolean): string {
  if (!colorThresholds) return "bg-tech-cyan";
  if (value > 0.6) return "bg-emerald-500";
  if (value > 0.3) return "bg-amber-500";
  return "bg-red-500";
}

export default function ProgressBar({
  value,
  label,
  showPercent = true,
  size = "md",
  className,
  colorThresholds = true,
}: ProgressBarProps) {
  const clamped = Math.min(Math.max(value, 0), 1);

  return (
    <div className={cn("w-full", className)}>
      {(label || showPercent) && (
        <div className="flex justify-between items-center mb-1">
          {label && (
            <span className="text-xs font-medium text-slate-400">{label}</span>
          )}
          {showPercent && (
            <span className="text-xs font-mono text-slate-300">
              {Math.round(clamped * 100)}%
            </span>
          )}
        </div>
      )}
      <div
        className={cn(
          "w-full rounded-full bg-navy-700 overflow-hidden",
          size === "sm" ? "h-1.5" : "h-2.5"
        )}
      >
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${clamped * 100}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className={cn(
            "h-full rounded-full",
            getBarColor(clamped, colorThresholds)
          )}
        />
      </div>
    </div>
  );
}
