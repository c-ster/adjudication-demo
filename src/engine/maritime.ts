/**
 * Maritime domain engine — ported from maritime_service.py
 */

import { NavalAsset, UnitStatus } from "./types";

/**
 * Calculate readiness level based on damage (weighted average).
 * From maritime_service.py lines 155-170
 */
export function calculateReadiness(asset: NavalAsset): number {
  const hullWeight = 0.4;
  const propulsionWeight = 0.3;
  const weaponsWeight = 0.2;
  const sensorsWeight = 0.1;

  const readiness =
    asset.hullIntegrity * hullWeight +
    (1.0 - asset.propulsionDamage) * propulsionWeight +
    (1.0 - asset.weaponsDamage) * weaponsWeight +
    (1.0 - asset.sensorsDamage) * sensorsWeight;

  return Math.max(0, Math.min(1, readiness));
}

/**
 * Determine asset status from damage levels.
 * From maritime_service.py lines 172-181
 */
export function determineAssetStatus(asset: NavalAsset): UnitStatus {
  if (asset.hullIntegrity <= 0.1) return "destroyed";
  const readiness = calculateReadiness(asset);
  if (readiness <= 0.3) return "critical";
  if (readiness <= 0.7) return "damaged";
  return "operational";
}

/**
 * Hit probability based on weapon, range, and target.
 * From maritime_service.py lines 244-275
 */
export function calculateHitProbability(
  weaponType: string,
  rangeNm: number,
  targetType: string
): number {
  const baseProbabilities: Record<string, number> = {
    missile: 0.8,
    torpedo: 0.7,
    gunfire: 0.6,
    rocket: 0.5,
  };

  const baseProb = baseProbabilities[weaponType.toLowerCase()] ?? 0.5;

  // Range degradation
  let rangeFactor: number;
  switch (weaponType.toLowerCase()) {
    case "missile":
      rangeFactor = Math.max(0.3, 1.0 - (rangeNm / 100.0) * 0.2);
      break;
    case "torpedo":
      rangeFactor = Math.max(0.4, 1.0 - (rangeNm / 20.0) * 0.3);
      break;
    default:
      rangeFactor = Math.max(0.2, 1.0 - (rangeNm / 10.0) * 0.4);
  }

  // Target type modifier
  const targetModifiers: Record<string, number> = {
    submarine: 0.6,
    patrol_craft: 1.2,
    aircraft_carrier: 1.1,
    surface_combatant: 1.0,
    amphibious: 1.05,
  };

  const targetModifier = targetModifiers[targetType.toLowerCase()] ?? 1.0;

  return Math.min(0.95, baseProb * rangeFactor * targetModifier);
}

/**
 * Damage potential by weapon type and target.
 * From maritime_service.py lines 277-297
 */
export function calculateDamagePotential(
  weaponType: string,
  displacement: number
): { hull: number; propulsion: number; weapons: number; sensors: number } {
  const weaponDamage: Record<
    string,
    { hull: number; propulsion: number; weapons: number; sensors: number }
  > = {
    missile: { hull: 0.15, propulsion: 0.1, weapons: 0.2, sensors: 0.25 },
    torpedo: { hull: 0.25, propulsion: 0.2, weapons: 0.1, sensors: 0.05 },
    gunfire: { hull: 0.08, propulsion: 0.05, weapons: 0.15, sensors: 0.1 },
    rocket: { hull: 0.12, propulsion: 0.08, weapons: 0.18, sensors: 0.15 },
  };

  const baseDamage = weaponDamage[weaponType.toLowerCase()] ?? weaponDamage.gunfire;
  const sizeFactor = Math.max(0.5, Math.min(2.0, 5000 / displacement));

  return {
    hull: baseDamage.hull * sizeFactor,
    propulsion: baseDamage.propulsion * sizeFactor,
    weapons: baseDamage.weapons * sizeFactor,
    sensors: baseDamage.sensors * sizeFactor,
  };
}

/**
 * Apply damage to a naval asset (returns new asset, immutable).
 */
export function applyDamageToAsset(
  asset: NavalAsset,
  hullDamage: number,
  propulsionDamage: number,
  weaponsDamage: number,
  sensorsDamage: number,
  casualties: number
): NavalAsset {
  const updated: NavalAsset = {
    ...asset,
    hullIntegrity: Math.max(0, asset.hullIntegrity - hullDamage),
    propulsionDamage: Math.min(1, asset.propulsionDamage + propulsionDamage),
    weaponsDamage: Math.min(1, asset.weaponsDamage + weaponsDamage),
    sensorsDamage: Math.min(1, asset.sensorsDamage + sensorsDamage),
    crewSize: Math.max(0, asset.crewSize - casualties),
  };

  updated.readiness = calculateReadiness(updated);
  updated.status = determineAssetStatus(updated);

  return updated;
}

/**
 * Calculate average readiness for a group of naval assets.
 */
export function calculateFleetReadiness(assets: NavalAsset[]): number {
  if (assets.length === 0) return 0;
  return assets.reduce((sum, a) => sum + calculateReadiness(a), 0) / assets.length;
}
