"use client";

import { create } from "zustand";
import {
  GameState,
  Branch,
  BranchMetrics,
  CombatParams,
  PendingDecision,
} from "@/engine/types";
import {
  blueNavalAssets,
  redNavalAssets,
  blueGroundUnits,
  redGroundUnits,
  supplyDepots,
  supplyRoutes,
  threatZones,
  intelItems,
} from "@/data/scenario";
import { pendingDecisions } from "@/data/decisions";
import {
  applyDecisionToState,
  createBranch,
  calculateMetrics,
  snapshotState,
} from "@/engine/whatif";

function buildInitialState(): GameState {
  return {
    id: "initial",
    turnNumber: 3,
    timestamp: "2026-04-15T08:47:00Z",
    navalAssets: [...blueNavalAssets, ...redNavalAssets],
    groundUnits: [...blueGroundUnits, ...redGroundUnits],
    depots: [...supplyDepots],
    routes: [...supplyRoutes],
    pendingDecisions: [...pendingDecisions],
    resolvedDecisions: [],
    threatZones: [...threatZones],
    intel: [...intelItems],
  };
}

interface GameStore {
  // State
  initialState: GameState;
  currentState: GameState;
  branches: Branch[];
  activeBranchId: string | null;
  baselineMetrics: BranchMetrics;

  // Actions
  adjudicateDecision: (
    decisionId: string,
    resolution: "approved" | "rejected" | "modified",
    modifiedParams?: Partial<CombatParams>
  ) => void;

  createWhatIfBranch: (
    name: string,
    decisionOverrides: Record<string, "approved" | "rejected" | "modified">,
    paramOverrides?: Record<string, Partial<CombatParams>>
  ) => string;

  switchBranch: (branchId: string | null) => void;
  resetScenario: () => void;
  getActiveState: () => GameState;
  getActiveMetrics: () => BranchMetrics;

  // Convenience
  getPendingDecisions: () => PendingDecision[];
  allDecisionsResolved: () => boolean;
}

export const useGameStore = create<GameStore>((set, get) => {
  const initial = buildInitialState();
  const baselineMetrics = calculateMetrics(initial);

  return {
    initialState: snapshotState(initial),
    currentState: initial,
    branches: [],
    activeBranchId: null,
    baselineMetrics,

    adjudicateDecision: (decisionId, resolution, modifiedParams) => {
      set((state) => {
        const newState = applyDecisionToState(
          state.currentState,
          decisionId,
          resolution,
          modifiedParams
        );
        return { currentState: newState };
      });
    },

    createWhatIfBranch: (name, decisionOverrides, paramOverrides) => {
      const { initialState } = get();

      // Create the "your decisions" branch from current resolved state
      const currentResolved: Record<string, "approved" | "rejected" | "modified"> = {};
      get().currentState.resolvedDecisions.forEach((d) => {
        currentResolved[d.id] = d.resolution;
      });

      // Create the alternate branch
      const branch = createBranch(
        initialState,
        name,
        decisionOverrides,
        paramOverrides
      );

      set((state) => ({
        branches: [...state.branches, branch],
      }));

      return branch.id;
    },

    switchBranch: (branchId) => {
      set({ activeBranchId: branchId });
    },

    resetScenario: () => {
      const fresh = buildInitialState();
      set({
        currentState: fresh,
        initialState: snapshotState(fresh),
        branches: [],
        activeBranchId: null,
        baselineMetrics: calculateMetrics(fresh),
      });
    },

    getActiveState: () => {
      const { activeBranchId, branches, currentState } = get();
      if (activeBranchId) {
        const branch = branches.find((b) => b.id === activeBranchId);
        if (branch) return branch.resultingState;
      }
      return currentState;
    },

    getActiveMetrics: () => {
      const state = get().getActiveState();
      return calculateMetrics(state);
    },

    getPendingDecisions: () => {
      return get().currentState.pendingDecisions;
    },

    allDecisionsResolved: () => {
      return get().currentState.pendingDecisions.length === 0;
    },
  };
});
