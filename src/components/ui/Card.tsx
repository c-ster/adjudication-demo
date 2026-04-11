"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  header?: ReactNode;
  onClick?: () => void;
  selected?: boolean;
  glow?: "cyan" | "red" | "amber";
}

export default function Card({
  children,
  className,
  header,
  onClick,
  selected,
  glow,
}: CardProps) {
  const glowClass = glow
    ? { cyan: "glow-cyan", red: "glow-red", amber: "glow-amber" }[glow]
    : "";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "rounded-lg border border-navy-600 bg-navy-800 overflow-hidden transition-all duration-200",
        onClick && "cursor-pointer hover:border-navy-500 hover:bg-navy-700",
        selected && "border-tech-cyan/60 bg-navy-700",
        selected && "glow-cyan",
        !selected && glowClass,
        className
      )}
      onClick={onClick}
    >
      {header && (
        <div className="px-4 py-3 border-b border-navy-600 bg-navy-800/50">
          {header}
        </div>
      )}
      <div className="p-4">{children}</div>
    </motion.div>
  );
}
