/**
 * What-If branching engine — snapshot, branch, compare.
 */

import { GameState, Branch, BranchMetrics, PendingDecision, ResolvedDecision, CombatParams } from "./types";
import { calculateFleetReadiness } from "./maritime";
import { calculateForceEffectiveness } from "./ground";
import { calculateOverallSupplyStatus } from "./logistics";
import { analyzeCombatMove } from "./combat";
import { deepClone } from "@/lib/utils";

/**
 * Create a deep snapshot of the game state.
 */
export function snapshotState(state: GameState): GameState {
  return deepClone(state);
}

/**
 * Calculate branch metrics from a game state.
 */
export function calculateMetrics(state: GameState): BranchMetrics {
  const blueNaval = state.navalAssets.filter((a) => a.side === "blue");
  const redNaval = state.navalAssets.filter((a) => a.side === "red");
  const blueGround = state.groundUnits.filter((u) => u.side === "blue");
  const redGround = state.groundUnits.filter((u) => u.side === "red");
  const blueDepots = state.depots.filter((d) => d.side === "blue");

  const blueNavalReadiness = calculateFleetReadiness(blueNaval);
  const redNavalReadiness = calculateFleetReadiness(redNaval);
  const blueGroundEffectiveness = calculateForceEffectiveness(blueGround);
  const redGroundEffectiveness = calculateForceEffectiveness(redGround);

  // Total casualties from resolved decisions
  const blueCasualties = state.resolvedDecisions
    .filter((d) => d.resolution === "approved")
    .reduce((sum, d) => {
      const params = { ...d.parameters, ...d.modifiedParameters };
      const result = analyzeCombatMove(params);
      return sum + result.attackerCasualties;
    }, 0);

  const redCasualties = state.resolvedDecisions
    .filter((d) => d.resolution === "approved")
    .reduce((sum, d) => {
      const params = { ...d.parameters, ...d.modifiedParameters };
      const result = analyzeCombatMove(params);
      return sum + result.defenderCasualties;
    }, 0);

  const supplyStatus = calculateOverallSupplyStatus(blueDepots);

  // Mission success = weighted average of key factors
  const missionSuccessProbability =
    blueNavalReadiness * 0.3 +
    blueGroundEffectiveness * 0.25 +
    supplyStatus * 0.2 +
    (blueNavalReadiness > redNavalReadiness ? 0.15 : 0.05) +
    (blueGroundEffectiveness > redGroundEffectiveness ? 0.1 : 0.0);

  const blueTotal = blueNaval.filter((a) => a.status !== "destroyed").length + blueGround.length;
  const redTotal = redNaval.filter((a) => a.status !== "destroyed").length + redGround.length;
  const forceRatio = redTotal > 0 ? blueTotal / redTotal : 2;

  return {
    blueNavalReadiness,
    redNavalReadiness,
    blueGroundEffectiveness,
    redGroundEffectiveness,
    blueCasualties,
    redCasualties,
    supplyStatus,
    missionSuccessProbability: Math.min(1, missionSuccessProbability),
    forceRatio,
  };
}

/**
 * Apply a decision to a game state (returns new state, immutable).
 * This simulates the effects of approving/rejecting a decision.
 */
export function applyDecisionToState(
  state: GameState,
  decisionId: string,
  resolution: "approved" | "rejected" | "modified",
  modifiedParams?: Partial<CombatParams>
): GameState {
  const newState = snapshotState(state);
  const decIdx = newState.pendingDecisions.findIndex((d) => d.id === decisionId);
  if (decIdx === -1) return newState;

  const decision = newState.pendingDecisions[decIdx];
  const resolved: ResolvedDecision = {
    ...decision,
    resolution,
    modifiedParameters: modifiedParams,
    resolvedAt: new Date().toISOString(),
    status: resolution,
  };

  // Remove from pending, add to resolved
  newState.pendingDecisions.splice(decIdx, 1);
  newState.resolvedDecisions.push(resolved);

  // If approved, apply effects to game state
  if (resolution === "approved" || resolution === "modified") {
    const params = modifiedParams
      ? { ...decision.parameters, ...modifiedParams }
      : decision.parameters;

    const result = analyzeCombatMove(
      params,
      decision.assessment.combatModel as any
    );

    // Apply effects based on domain
    if (decision.domain === "maritime") {
      applyMaritimeEffects(newState, decision, result);
    } else if (decision.domain === "ground") {
      applyGroundEffects(newState, decision, result);
    } else if (decision.domain === "logistics") {
      applyLogisticsEffects(newState, decision, result);
    }
  }

  return newState;
}

function applyMaritimeEffects(state: GameState, decision: PendingDecision, result: any) {
  // Apply damage to the target (Red units referenced in decision)
  const targetId = decision.involvedUnits[1]; // second unit is target
  const targetIdx = state.navalAssets.findIndex((a) => a.id === targetId);
  if (targetIdx >= 0) {
    const target = state.navalAssets[targetIdx];
    const damageFactor = result.successProbability;
    state.navalAssets[targetIdx] = {
      ...target,
      hullIntegrity: Math.max(0, target.hullIntegrity - 0.15 * damageFactor),
      propulsionDamage: Math.min(1, target.propulsionDamage + 0.1 * damageFactor),
      weaponsDamage: Math.min(1, target.weaponsDamage + 0.2 * damageFactor),
      sensorsDamage: Math.min(1, target.sensorsDamage + 0.25 * damageFactor),
      readiness: Math.max(0.1, target.readiness - 0.3 * damageFactor),
      status: damageFactor > 0.6 ? "damaged" : target.status,
    };
  }

  // Attacker uses ammunition
  const attackerId = decision.involvedUnits[0];
  const attackerIdx = state.navalAssets.findIndex((a) => a.id === attackerId);
  if (attackerIdx >= 0) {
    const attacker = state.navalAssets[attackerIdx];
    state.navalAssets[attackerIdx] = {
      ...attacker,
      ammunitionLevel: Math.max(0, attacker.ammunitionLevel - 0.12),
    };
  }
}

function applyGroundEffects(state: GameState, decision: PendingDecision, result: any) {
  // Reposition unit — increase fatigue, reduce personnel availability temporarily
  const unitId = decision.involvedUnits[0];
  const unitIdx = state.groundUnits.findIndex((u) => u.id === unitId);
  if (unitIdx >= 0) {
    const unit = state.groundUnits[unitIdx];
    state.groundUnits[unitIdx] = {
      ...unit,
      fatigue: Math.min(1, unit.fatigue + 0.15),
      morale: Math.max(0, unit.morale + 0.05), // Positive morale from offensive action
      position: decision.targetArea ?? unit.position,
    };
  }

  // If engaging Red garrison, apply casualties
  const targetId = decision.involvedUnits.find((id) => id.startsWith("rg-"));
  if (targetId) {
    const targetIdx = state.groundUnits.findIndex((u) => u.id === targetId);
    if (targetIdx >= 0) {
      const target = state.groundUnits[targetIdx];
      const casualties = Math.round(result.defenderCasualties);
      state.groundUnits[targetIdx] = {
        ...target,
        personnelCount: Math.max(0, target.personnelCount - casualties),
        morale: Math.max(0, target.morale - 0.15),
        status: target.personnelCount - casualties < 50 ? "critical" : target.status,
      };
    }
  }
}

function applyLogisticsEffects(state: GameState, decision: PendingDecision, result: any) {
  // If convoy succeeds, resupply forward depot
  if (result.successProbability > 0.4) {
    const depotIdx = state.depots.findIndex((d) => d.id === "sd-1");
    if (depotIdx >= 0) {
      const depot = state.depots[depotIdx];
      const resupplyAmount = result.successProbability * 0.35; // Partial resupply scaled by success
      state.depots[depotIdx] = {
        ...depot,
        levels: {
          ammunition: Math.min(1, depot.levels.ammunition + resupplyAmount),
          fuel: Math.min(1, depot.levels.fuel + resupplyAmount * 0.8),
          food: Math.min(1, depot.levels.food + resupplyAmount * 0.6),
          water: Math.min(1, depot.levels.water + resupplyAmount * 0.5),
          medical: Math.min(1, depot.levels.medical + resupplyAmount * 0.9),
        },
      };
    }
  }
}

/**
 * Create a what-if branch with alternate decisions.
 */
export function createBranch(
  parentState: GameState,
  name: string,
  decisionOverrides: Record<string, "approved" | "rejected" | "modified">,
  paramOverrides?: Record<string, Partial<CombatParams>>
): Branch {
  let branchState = snapshotState(parentState);

  // Re-add all resolved decisions back to pending
  const allDecisions = [
    ...branchState.pendingDecisions,
    ...branchState.resolvedDecisions.map(
      (d): PendingDecision => ({
        id: d.id,
        title: d.title,
        description: d.description,
        domain: d.domain,
        moveType: d.moveType,
        involvedUnits: d.involvedUnits,
        targetArea: d.targetArea,
        parameters: d.parameters,
        assessment: d.assessment,
        status: "pending_review",
      })
    ),
  ];

  branchState.pendingDecisions = allDecisions;
  branchState.resolvedDecisions = [];

  // Apply overridden decisions
  for (const [decId, resolution] of Object.entries(decisionOverrides)) {
    branchState = applyDecisionToState(
      branchState,
      decId,
      resolution,
      paramOverrides?.[decId]
    );
  }

  const metrics = calculateMetrics(branchState);

  return {
    id: `branch-${Date.now()}`,
    name,
    parentStateId: parentState.id,
    decisions: decisionOverrides,
    modifiedParameters: paramOverrides ?? {},
    resultingState: branchState,
    metrics,
  };
}

/**
 * Compare two branches and return deltas.
 */
export function compareBranches(
  a: BranchMetrics,
  b: BranchMetrics
): Record<keyof BranchMetrics, number> {
  const keys = Object.keys(a) as (keyof BranchMetrics)[];
  const deltas = {} as Record<keyof BranchMetrics, number>;
  for (const key of keys) {
    deltas[key] = b[key] - a[key];
  }
  return deltas;
}
