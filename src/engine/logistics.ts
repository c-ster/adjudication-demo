/**
 * Logistics domain engine — ported from logistics_service.py
 */

import { SupplyDepot, SupplyRoute } from "./types";

/**
 * Calculate depot efficiency.
 * From logistics_service.py lines 22-40
 */
export function calculateDepotEfficiency(depot: SupplyDepot): number {
  // Utilization factor — optimal at 75%
  const avgLevel =
    (depot.levels.ammunition +
      depot.levels.fuel +
      depot.levels.food +
      depot.levels.water +
      depot.levels.medical) / 5;

  const utilization = avgLevel; // 0-1
  const utilizationFactor = 1.0 - Math.abs(utilization - 0.75) * 0.5;

  // Personnel / equipment efficiency (simplified for demo — assume 0.85)
  const personnelEfficiency = 0.85;
  const equipmentEfficiency = 0.9;

  // Status multiplier
  const statusMultiplier = depot.status === "operational" ? 1.0
    : depot.status === "damaged" ? 0.5 : 0.0;

  return (
    (utilizationFactor * 0.5 + personnelEfficiency * 0.25 + equipmentEfficiency * 0.25) *
    statusMultiplier
  );
}

/**
 * Calculate convoy risk score (0-1).
 * From logistics_service.py lines 80-89
 */
export function calculateConvoyRisk(route: SupplyRoute, hasEscort: boolean = false): number {
  // Threat risk
  const threatRiskMap: Record<string, number> = {
    low: 0.1,
    medium: 0.4,
    high: 0.7,
    critical: 0.95,
  };
  const threatRisk = threatRiskMap[route.threatLevel] ?? 0.5;

  // Route status risk
  const routeStatusRisk = route.status === "open" ? 0.1
    : route.status === "contested" ? 0.5 : 0.9;

  // Size risk (simplified)
  const sizeRisk = 0.3;

  let risk = threatRisk * 0.4 + routeStatusRisk * 0.4 + sizeRisk * 0.2;

  // Escorts reduce risk by 50%
  if (hasEscort) risk *= 0.5;

  return Math.max(0, Math.min(1, risk));
}

/**
 * Classify supply criticality.
 */
export function classifySupplyCriticality(level: number): "critical" | "low" | "good" {
  if (level < 0.2) return "critical";
  if (level < 0.4) return "low";
  return "good";
}

/**
 * Calculate overall supply status for a set of depots.
 */
export function calculateOverallSupplyStatus(depots: SupplyDepot[]): number {
  if (depots.length === 0) return 0;
  const avgLevels = depots.map((d) => {
    const vals = Object.values(d.levels);
    return vals.reduce((a, b) => a + b, 0) / vals.length;
  });
  return avgLevels.reduce((a, b) => a + b, 0) / avgLevels.length;
}
