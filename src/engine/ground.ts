/**
 * Ground domain engine — ported from ground_service.py
 */

import { GroundUnit, GroundUnitType, TerrainType, WeatherCondition } from "./types";

/**
 * Terrain modifiers by unit type.
 * From ground_service.py lines 57-85
 */
const TERRAIN_MODIFIERS: Record<string, Record<string, number>> = {
  infantry: {
    urban: 1.2, forest: 1.1, mountain: 1.1, coastal: 1.0, open: 0.9, desert: 0.8, swamp: 0.7,
  },
  armor: {
    open: 1.3, desert: 1.2, coastal: 1.0, urban: 0.7, forest: 0.6, mountain: 0.5, swamp: 0.4,
  },
  artillery: {
    open: 1.2, mountain: 1.1, coastal: 1.0, forest: 0.8, urban: 0.7, desert: 0.9, swamp: 0.6,
  },
  mechanized: {
    open: 1.2, desert: 1.1, coastal: 1.0, urban: 0.8, forest: 0.7, mountain: 0.6, swamp: 0.5,
  },
  special_forces: {
    urban: 1.3, forest: 1.2, mountain: 1.2, coastal: 1.1, open: 0.9, desert: 1.0, swamp: 0.9,
  },
  air_defense: {
    open: 1.2, mountain: 1.1, coastal: 1.1, desert: 1.0, urban: 0.9, forest: 0.8, swamp: 0.7,
  },
};

/**
 * Weather modifiers.
 * From ground_service.py lines 87-98
 */
const WEATHER_MODIFIERS: Record<string, number> = {
  clear: 1.0,
  overcast: 0.95,
  rain: 0.85,
  snow: 0.8,
  fog: 0.75,
  storm: 0.7,
};

export function getTerrainModifier(unitType: GroundUnitType, terrain: TerrainType): number {
  return TERRAIN_MODIFIERS[unitType]?.[terrain] ?? 1.0;
}

export function getWeatherModifier(weather: WeatherCondition): number {
  return WEATHER_MODIFIERS[weather] ?? 1.0;
}

/**
 * Calculate unit effectiveness.
 * From ground_service.py lines 22-55
 *
 * effectiveness = combatPower * personnelRatio * fatigePenalty * moraleFactor * supplyFactor * terrain * weather
 */
export function calculateUnitEffectiveness(unit: GroundUnit): number {
  let effectiveness = unit.combatPower;

  // Personnel strength
  const personnelFactor = unit.personnelCount / unit.maxPersonnel;
  effectiveness *= personnelFactor;

  // Fatigue penalty — max 30%
  const fatiguePenalty = 1.0 - unit.fatigue * 0.3;
  effectiveness *= fatiguePenalty;

  // Morale — 70% base + 30% from morale level
  const moraleFactor = 0.7 + unit.morale * 0.3;
  effectiveness *= moraleFactor;

  // Supply constraints — 50% base + 50% from min supply
  const minSupply = Math.min(
    unit.supplies.ammunition,
    unit.supplies.fuel,
    unit.supplies.food
  );
  const supplyFactor = 0.5 + minSupply * 0.5;
  effectiveness *= supplyFactor;

  // Terrain and weather
  const terrainMod = getTerrainModifier(unit.type, unit.terrain);
  const weatherMod = getWeatherModifier(unit.weather);
  effectiveness *= terrainMod * weatherMod;

  return Math.max(0, Math.min(1, effectiveness));
}

/**
 * Supply consumption rates per hour (base).
 * From ground_service.py lines 153-168
 */
const BASE_SUPPLY_RATES = {
  ammunition: 0.01,
  fuel: 0.02,
  food: 0.04,
  water: 0.06,
  medical: 0.005,
} as const;

const COMBAT_MULTIPLIERS = {
  ammunition: (ci: number) => 1.0 + ci * 10,
  fuel: (ci: number) => 1.0 + ci * 2,
  food: () => 1.0,
  water: (ci: number) => 1.0 + ci * 0.5,
  medical: (ci: number) => 1.0 + ci * 5,
} as const;

/**
 * Consume supplies for a unit (returns new unit, immutable).
 */
export function consumeSupplies(
  unit: GroundUnit,
  hours: number,
  combatIntensity: number = 0
): GroundUnit {
  const newSupplies = { ...unit.supplies };

  for (const key of Object.keys(BASE_SUPPLY_RATES) as (keyof typeof BASE_SUPPLY_RATES)[]) {
    const rate = BASE_SUPPLY_RATES[key];
    const multiplier = COMBAT_MULTIPLIERS[key](combatIntensity);
    const consumed = rate * hours * multiplier;
    newSupplies[key] = Math.max(0, newSupplies[key] - consumed);
  }

  return { ...unit, supplies: newSupplies };
}

/**
 * Resolve ground combat between two units.
 * Simplified from ground_service.py lines 197-268
 */
export function resolveGroundCombat(
  attacker: GroundUnit,
  defender: GroundUnit,
  engagementType: "attack" | "ambush" | "patrol" | "hasty_defense" = "attack"
): {
  outcome: "attacker_victory" | "defender_victory" | "stalemate";
  attackerCasualties: number;
  defenderCasualties: number;
  attackerEffectiveness: number;
  defenderEffectiveness: number;
} {
  const attackerEff = calculateUnitEffectiveness(attacker);
  const defenderEff = calculateUnitEffectiveness(defender);

  const engagementModifiers: Record<string, { attacker: number; defender: number }> = {
    attack: { attacker: 1.0, defender: 1.2 },
    ambush: { attacker: 1.5, defender: 0.8 },
    patrol: { attacker: 0.9, defender: 0.9 },
    hasty_defense: { attacker: 1.1, defender: 1.0 },
  };

  const mods = engagementModifiers[engagementType] ?? { attacker: 1.0, defender: 1.0 };
  const attackerPower = attackerEff * mods.attacker;
  const defenderPower = defenderEff * mods.defender;

  const totalPower = attackerPower + defenderPower;
  const attackerCasualtyRate = (defenderPower / totalPower) * 0.1;
  const defenderCasualtyRate = (attackerPower / totalPower) * 0.1;

  const attackerCasualties = Math.round(attacker.personnelCount * attackerCasualtyRate);
  const defenderCasualties = Math.round(defender.personnelCount * defenderCasualtyRate);

  let outcome: "attacker_victory" | "defender_victory" | "stalemate";
  if (attackerPower > defenderPower * 1.2) outcome = "attacker_victory";
  else if (defenderPower > attackerPower * 1.2) outcome = "defender_victory";
  else outcome = "stalemate";

  return {
    outcome,
    attackerCasualties,
    defenderCasualties,
    attackerEffectiveness: attackerEff,
    defenderEffectiveness: defenderEff,
  };
}

/**
 * Calculate average effectiveness for a group of ground units.
 */
export function calculateForceEffectiveness(units: GroundUnit[]): number {
  if (units.length === 0) return 0;
  return units.reduce((sum, u) => sum + calculateUnitEffectiveness(u), 0) / units.length;
}
