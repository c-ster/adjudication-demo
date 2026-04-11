"use client";

import { motion } from "framer-motion";
import { COLORS } from "@/lib/constants";

interface ReadinessGaugeProps {
  value: number; // 0-1
  label: string;
  size?: number;
  color?: string;
}

export default function ReadinessGauge({
  value,
  label,
  size = 100,
  color = COLORS.techCyan,
}: ReadinessGaugeProps) {
  const clamped = Math.max(0, Math.min(1, value));
  const radius = (size - 12) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - clamped * 0.75); // 270° arc
  const center = size / 2;

  // Color thresholds
  const gaugeColor =
    clamped > 0.6 ? color : clamped > 0.3 ? COLORS.accent.gold : COLORS.force.red;

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-[135deg]">
          {/* Background arc */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke="#1e2d56"
            strokeWidth={6}
            strokeDasharray={`${circumference * 0.75} ${circumference * 0.25}`}
            strokeLinecap="round"
          />
          {/* Value arc */}
          <motion.circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke={gaugeColor}
            strokeWidth={6}
            strokeDasharray={`${circumference * 0.75} ${circumference * 0.25}`}
            initial={{ strokeDashoffset: circumference * 0.75 }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            strokeLinecap="round"
            style={{ filter: `drop-shadow(0 0 4px ${gaugeColor}40)` }}
          />
        </svg>
        {/* Center value */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className="font-mono font-bold"
            style={{ fontSize: size * 0.24, color: gaugeColor }}
          >
            {Math.round(clamped * 100)}%
          </span>
        </div>
      </div>
      <span className="text-[10px] text-slate-400 uppercase tracking-wide mt-1">
        {label}
      </span>
    </div>
  );
}
