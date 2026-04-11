"use client";

import { cn } from "@/lib/utils";

type BadgeVariant =
  | "operational"
  | "damaged"
  | "critical"
  | "destroyed"
  | "blue"
  | "red"
  | "maritime"
  | "ground"
  | "logistics"
  | "low"
  | "medium"
  | "high"
  | "default";

const variantStyles: Record<BadgeVariant, string> = {
  operational: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  damaged: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  critical: "bg-red-500/20 text-red-400 border-red-500/30",
  destroyed: "bg-gray-500/20 text-gray-400 border-gray-500/30",
  blue: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
  red: "bg-red-500/20 text-red-400 border-red-500/30",
  maritime: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  ground: "bg-green-500/20 text-green-400 border-green-500/30",
  logistics: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  low: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  medium: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  high: "bg-red-500/20 text-red-400 border-red-500/30",
  default: "bg-slate-500/20 text-slate-400 border-slate-500/30",
};

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
  dot?: boolean;
}

export default function Badge({
  variant = "default",
  children,
  className,
  dot,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium uppercase tracking-wide",
        variantStyles[variant],
        className
      )}
    >
      {dot && (
        <span
          className={cn(
            "h-1.5 w-1.5 rounded-full",
            (variant === "operational" || variant === "low") && "bg-emerald-400",
            (variant === "damaged" || variant === "medium") && "bg-amber-400",
            (variant === "critical" || variant === "high") && "bg-red-400",
            variant === "destroyed" && "bg-gray-400",
            variant === "blue" && "bg-cyan-400",
            variant === "default" && "bg-slate-400"
          )}
        />
      )}
      {children}
    </span>
  );
}
