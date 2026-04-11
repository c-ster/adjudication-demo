import { COLORS } from "./constants";

export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function formatPercent(value: number): string {
  return `${Math.round(value * 100)}%`;
}

export function formatNumber(value: number): string {
  return value.toLocaleString();
}

export function getStatusColor(status: string): string {
  switch (status) {
    case "operational":
      return COLORS.status.operational;
    case "damaged":
      return COLORS.status.damaged;
    case "critical":
      return COLORS.status.critical;
    case "destroyed":
      return COLORS.status.destroyed;
    default:
      return COLORS.text.muted;
  }
}

export function getSideColor(side: "blue" | "red" | "neutral"): string {
  switch (side) {
    case "blue":
      return COLORS.force.blue;
    case "red":
      return COLORS.force.red;
    default:
      return COLORS.force.neutral;
  }
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}
