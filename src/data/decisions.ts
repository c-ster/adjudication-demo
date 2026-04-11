import { PendingDecision } from "@/engine/types";

/**
 * Three hand-crafted pending decisions for the demo.
 * Each is designed to produce dramatically different outcomes
 * when approved vs. rejected, making what-if branching compelling.
 */

export const pendingDecisions: PendingDecision[] = [
  // Decision 1: Maritime Strike
  {
    id: "dec-1",
    title: "Maritime Strike on Red Surface Group",
    description:
      "USS Mustin (DDG-89) engages the Red Type 052D surface action group detected 40nm northwest of Scarborough Shoal with Harpoon anti-ship cruise missiles. This is a 4-missile salvo targeting the lead destroyer. Successful engagement would disrupt Red force projection into the contested zone, but exposes USS Mustin to counter-fire from shore-based YJ-62 coastal defense missiles.",
    domain: "maritime",
    moveType: "attack",
    involvedUnits: ["bn-2", "rn-2"],
    targetArea: { lat: 15.5, lng: 113.5 },
    parameters: {
      attackerStrength: 4,       // 4-missile salvo
      defenderStrength: 2,       // Red DDG defensive systems
      attackerEffectiveness: 0.8,
      defenderEffectiveness: 0.7,
      terrainModifier: 1.0,      // Open ocean
      weatherModifier: 0.95,     // Overcast slightly reduces targeting
      supplyModifier: 0.82,      // Mustin ammo at 82%
    },
    assessment: {
      successProbability: 0.72,
      expectedCasualties: 45,
      riskLevel: "high",
      combatModel: "lanchester_square",
      confidence: "high",
      recommendations: [
        {
          type: "tactical",
          message: "Recommend coordinating with CVN-76 air wing for SEAD support to suppress YJ-62 batteries during engagement window.",
          priority: "high",
        },
        {
          type: "risk",
          message: "USS Mustin will be within YJ-62 engagement envelope for approximately 12 minutes during missile flight. Counter-fire risk assessed at 35%.",
          priority: "high",
        },
        {
          type: "intelligence",
          message: "Recent SIGINT suggests Red force may have degraded radar capability on lead Type 052D — could improve hit probability.",
          priority: "medium",
        },
      ],
    },
    status: "pending_review",
  },

  // Decision 2: Ground Reinforcement
  {
    id: "dec-2",
    title: "Reposition Marine Battalion to Assault Posture",
    description:
      "1st Battalion, 4th Marines currently in defensive positions on Thitu Island transitions to amphibious assault posture in preparation for potential island seizure operation against Red-held Subi Reef. This involves embarking 600 personnel onto USS Iwo Jima, repositioning to staging area 15nm from Subi, and establishing forward command post. Temporarily weakens Thitu Island defense for 6-8 hours during transition.",
    domain: "ground",
    moveType: "reposition",
    involvedUnits: ["bg-1", "bn-6", "rg-4"],
    targetArea: { lat: 10.92, lng: 114.08 },
    parameters: {
      attackerStrength: 600,      // Marines in assault force
      defenderStrength: 180,      // Red garrison
      attackerEffectiveness: 0.85,
      defenderEffectiveness: 0.65,
      terrainModifier: 0.9,       // Coastal/amphibious assault penalty
      weatherModifier: 1.0,
      supplyModifier: 0.70,       // Limited supply at forward depot
    },
    assessment: {
      successProbability: 0.68,
      expectedCasualties: 78,
      riskLevel: "high",
      combatModel: "lanchester_square",
      confidence: "medium",
      recommendations: [
        {
          type: "tactical",
          message: "Amphibious transition window leaves Thitu defense at 35% combat power for 6-8 hours. Recommend maintaining HIMARS and LAAD coverage.",
          priority: "high",
        },
        {
          type: "logistics",
          message: "Forward supply depot at Thitu has only 45% ammunition reserves. Assault force will need resupply within 48 hours of operation start.",
          priority: "high",
        },
        {
          type: "intelligence",
          message: "HUMINT indicates Subi Reef garrison has declining morale and supply shortages. Timing may favor early action.",
          priority: "medium",
        },
      ],
    },
    status: "pending_review",
  },

  // Decision 3: Supply Convoy
  {
    id: "dec-3",
    title: "Emergency Resupply Convoy to Forward Depot",
    description:
      "Route emergency resupply convoy from Clark Logistics Hub to Forward Supply Point Thitu via sea route. Convoy consists of 2 supply vessels carrying ammunition, fuel, and medical supplies with escort from USS Coronado (LCS-4). Route passes through submarine interdiction zone south of Scarborough Shoal. Failure risks leaving forward-deployed forces critically undersupplied within 72 hours.",
    domain: "logistics",
    moveType: "resupply",
    involvedUnits: ["bn-7", "sd-1", "sd-2"],
    targetArea: { lat: 13.0, lng: 117.0 },
    parameters: {
      attackerStrength: 3,        // 2 supply + 1 escort
      defenderStrength: 1,        // Red submarine threat
      attackerEffectiveness: 0.6, // Convoy limited in combat
      defenderEffectiveness: 0.85,
      terrainModifier: 1.0,
      weatherModifier: 0.95,
      supplyModifier: 1.0,
    },
    assessment: {
      successProbability: 0.58,
      expectedCasualties: 12,
      riskLevel: "high",
      combatModel: "attrition_basic",
      confidence: "medium",
      recommendations: [
        {
          type: "tactical",
          message: "USS Coronado provides limited ASW capability. Recommend SSN-777 North Carolina screen ahead of convoy through interdiction zone.",
          priority: "high",
        },
        {
          type: "risk",
          message: "Convoy transit through submarine interdiction zone takes approximately 8 hours. Vulnerability window is significant.",
          priority: "high",
        },
        {
          type: "logistics",
          message: "Forward depot ammunition at 45%, fuel at 35%. If convoy fails, ground forces face critical shortages by Day 4. Air resupply is partial alternative but insufficient for ammunition.",
          priority: "critical",
        },
      ],
    },
    status: "pending_review",
  },
];
