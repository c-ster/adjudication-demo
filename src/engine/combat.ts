/**
 * Combat Models — ported from combat_models.py
 *
 * Implements Lanchester's Square Law, Linear Law, and Basic Attrition.
 */

import { CombatParams, CombatResult } from "./types";

/**
 * Lanchester's Square Law — modern ranged combat.
 * Rate of loss proportional to the product of opposing forces.
 */
export function lanchesterSquareLaw(params: CombatParams): CombatResult {
  const A0 = params.attackerStrength;
  const D0 = params.defenderStrength;
  let a = params.attackerEffectiveness * params.terrainModifier;
  let d = params.defenderEffectiveness * params.terrainModifier;

  a *= params.weatherModifier * params.supplyModifier;
  d *= params.weatherModifier * params.supplyModifier;

  const attackerPower = A0 * A0 * a;
  const defenderPower = D0 * D0 * d;

  let remainingAttackers: number;
  let remainingDefenders: number;
  let successProb: number;

  if (attackerPower > defenderPower) {
    const powerRatio = defenderPower > 0 ? attackerPower / defenderPower : 2;
    remainingAttackers = A0 * Math.sqrt(1 - 1 / powerRatio);
    remainingDefenders = 0;
    successProb = Math.min(0.95, 0.5 + (powerRatio - 1) * 0.2);
  } else if (defenderPower > attackerPower) {
    const powerRatio = attackerPower > 0 ? defenderPower / attackerPower : 2;
    remainingAttackers = 0;
    remainingDefenders = D0 * Math.sqrt(1 - 1 / powerRatio);
    successProb = Math.max(0.05, 0.5 - (powerRatio - 1) * 0.2);
  } else {
    remainingAttackers = A0 * 0.1;
    remainingDefenders = D0 * 0.1;
    successProb = 0.5;
  }

  const attackerCasualties = A0 - Math.max(0, remainingAttackers);
  const defenderCasualties = D0 - Math.max(0, remainingDefenders);
  const duration = Math.max(0.5, Math.min(A0, D0) / (Math.max(a, d) * 20));

  return {
    modelUsed: "lanchester_square",
    expectedCasualties: attackerCasualties + defenderCasualties,
    attackerCasualties,
    defenderCasualties,
    successProbability: successProb,
    effectivenessScore: successProb,
    durationEstimate: duration,
    combatPowerRatio: defenderPower > 0 ? attackerPower / defenderPower : Infinity,
  };
}

/**
 * Lanchester's Linear Law — attrition-style / ancient combat.
 * Rate of loss proportional to the number of combatants.
 */
export function lanchesterLinearLaw(params: CombatParams): CombatResult {
  const A0 = params.attackerStrength;
  const D0 = params.defenderStrength;
  const a = params.attackerEffectiveness * (params.terrainModifier ?? 1);
  const d = params.defenderEffectiveness * (params.terrainModifier ?? 1);

  let remainingAttackers: number;
  let remainingDefenders: number;
  let successProb: number;

  if (A0 > D0) {
    remainingAttackers = a > 0 ? A0 - D0 * (d / a) : 0;
    remainingDefenders = 0;
    successProb = 0.8;
  } else if (D0 > A0) {
    remainingAttackers = 0;
    remainingDefenders = d > 0 ? D0 - A0 * (a / d) : 0;
    successProb = 0.2;
  } else {
    remainingAttackers = 0;
    remainingDefenders = 0;
    successProb = 0.5;
  }

  const attackerCasualties = A0 - Math.max(0, remainingAttackers);
  const defenderCasualties = D0 - Math.max(0, remainingDefenders);

  return {
    modelUsed: "lanchester_linear",
    expectedCasualties: attackerCasualties + defenderCasualties,
    attackerCasualties,
    defenderCasualties,
    successProbability: successProb,
    effectivenessScore: successProb,
    durationEstimate: Math.max(1, Math.min(A0, D0) / 10),
  };
}

/**
 * Basic Attrition Model — sustained operations.
 * Percentage-based attrition per time unit.
 */
export function basicAttrition(params: CombatParams): CombatResult {
  const A0 = params.attackerStrength;
  const D0 = params.defenderStrength;

  let attackerAttrition = 0.05 * params.supplyModifier;
  let defenderAttrition = 0.03 * params.supplyModifier; // Defender advantage

  attackerAttrition *= params.terrainModifier * params.weatherModifier;
  defenderAttrition *= params.weatherModifier;

  const duration = 24;
  const attackerCasualties = A0 * attackerAttrition * (duration / 24);
  const defenderCasualties = D0 * defenderAttrition * (duration / 24);

  let successProb: number;
  if (attackerAttrition < defenderAttrition) successProb = 0.7;
  else if (attackerAttrition > defenderAttrition) successProb = 0.3;
  else successProb = 0.5;

  return {
    modelUsed: "attrition_basic",
    expectedCasualties: attackerCasualties + defenderCasualties,
    attackerCasualties,
    defenderCasualties,
    successProbability: successProb,
    effectivenessScore: 1 - attackerAttrition,
    durationEstimate: duration,
  };
}

/**
 * Select and run the appropriate combat model.
 */
export function analyzeCombatMove(
  params: CombatParams,
  model: "lanchester_square" | "lanchester_linear" | "attrition_basic" = "lanchester_square"
): CombatResult {
  switch (model) {
    case "lanchester_linear":
      return lanchesterLinearLaw(params);
    case "attrition_basic":
      return basicAttrition(params);
    default:
      return lanchesterSquareLaw(params);
  }
}
