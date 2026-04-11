"use client";

import { useState, useCallback } from "react";
import { PendingDecision, CombatParams } from "@/engine/types";
import { analyzeCombatMove } from "@/engine/combat";
import { useGameStore } from "@/store/gameStore";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import ProgressBar from "@/components/ui/ProgressBar";

// Rich adjudication context for each COA
const COA_CONTEXT: Record<string, { situation: string; considerations: string }> = {
  "dec-1": {
    situation:
      "The Red surface action group has been tracking south-southeast from Hainan at 16 knots for the past 18 hours and is now within striking distance of our carrier strike group's outer defensive perimeter. SIGINT intercepts indicate the lead Type 052D may have degraded radar capability following a reported equipment casualty, creating a narrow window of opportunity. However, engaging now would alert Red forces to our precise position and intent, potentially triggering escalation.",
    considerations:
      "If approved, USS Mustin will need to close to Harpoon launch range, placing her within the YJ-62 coastal defense missile envelope for approximately 12 minutes. The CSG commander has indicated that CVN-76's air wing can provide SEAD support, but coordination timing is critical. Rejecting this COA preserves tactical surprise but allows the Red surface group to continue closing on our position, potentially achieving their own weapons release point within 6 hours.",
  },
  "dec-2": {
    situation:
      "1st Battalion, 4th Marines has been holding defensive positions on Thitu Island for 72 hours. Current combat power is at 85%, but fatigue is climbing at 25% and the forward supply depot is critically low on ammunition (45%) and fuel (35%). Intelligence indicates the Red garrison on Subi Reef — 15nm to the south — has declining morale and intermittent supply shortages, suggesting a window for offensive action before Red reinforcements arrive.",
    considerations:
      "Transitioning to assault posture requires embarking 600 Marines onto USS Iwo Jima and repositioning to a staging area. During this 6-8 hour transition window, Thitu Island's defense drops to approximately 35% combat power, covered only by HIMARS and LAAD assets. If Red forces detect the repositioning and launch a counter-attack during this window, Thitu becomes highly vulnerable. However, delaying this COA risks losing the initiative as Red garrison morale may recover with incoming resupply.",
  },
  "dec-3": {
    situation:
      "The forward supply depot on Thitu Island is approaching critical thresholds across multiple categories — fuel at 35%, ammunition at 45%, and water at 42%. At current consumption rates, ground forces will face mission-degrading shortages within 72 hours. The primary sea route from Clark Logistics Hub passes directly through the submarine interdiction zone where a Type 039A Yuan-class submarine has been detected operating in a patrol pattern consistent with convoy interception.",
    considerations:
      "The convoy of 2 supply vessels with USS Coronado (LCS-4) escort faces an 8-hour transit through the highest-threat segment. USS Coronado provides limited anti-submarine warfare capability — the convoy's best protection would be a screening run by SSN-777 North Carolina ahead of the transit. An alternative air corridor exists but can only deliver approximately 30% of the required tonnage, which is insufficient for ammunition resupply. If the convoy is lost or turned back, ground forces face a cascading readiness crisis by Day 4.",
  },
};

interface AdjudicationPanelProps {
  decision: PendingDecision;
  onAdjudicated: () => void;
}

export default function AdjudicationPanel({
  decision,
  onAdjudicated,
}: AdjudicationPanelProps) {
  const adjudicateDecision = useGameStore((s) => s.adjudicateDecision);
  const [showModify, setShowModify] = useState(false);
  const [modifiedParams, setModifiedParams] = useState<CombatParams>({
    ...decision.parameters,
  });

  // Reset modified params when decision changes
  const [prevDecId, setPrevDecId] = useState(decision.id);
  if (decision.id !== prevDecId) {
    setPrevDecId(decision.id);
    setModifiedParams({ ...decision.parameters });
    setShowModify(false);
  }

  // Compute live combat assessment — uses modifiedParams when modify is open
  const activeParams = showModify ? modifiedParams : decision.parameters;
  const liveResult = analyzeCombatMove(
    activeParams,
    decision.assessment.combatModel as any
  );

  // Compute baseline for delta display
  const baselineResult = analyzeCombatMove(
    decision.parameters,
    decision.assessment.combatModel as any
  );

  const successDelta = showModify
    ? liveResult.successProbability - baselineResult.successProbability
    : 0;
  const casualtyDelta = showModify
    ? liveResult.expectedCasualties - baselineResult.expectedCasualties
    : 0;

  const handleParamChange = useCallback(
    (key: keyof CombatParams, value: number) => {
      setModifiedParams((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const handleDecision = (resolution: "approved" | "rejected" | "modified") => {
    const paramOverrides =
      resolution === "modified"
        ? Object.fromEntries(
            Object.entries(modifiedParams).filter(
              ([k, v]) =>
                v !== (decision.parameters as any)[k]
            )
          )
        : undefined;
    adjudicateDecision(decision.id, resolution, paramOverrides);
    setShowModify(false);
    setModifiedParams({ ...decision.parameters });
    onAdjudicated();
  };

  const context = COA_CONTEXT[decision.id];

  return (
    <div className="h-full overflow-y-auto p-4 space-y-4">
      {/* Header */}
      <div>
        <div className="text-[10px] font-mono text-slate-500 uppercase mb-1">
          Course of Action
        </div>
        <h3 className="text-lg font-semibold text-slate-100 mb-1">
          {decision.title}
        </h3>
        <div className="flex items-center gap-2">
          <Badge variant={decision.domain as any}>{decision.domain}</Badge>
          <Badge variant={decision.assessment.riskLevel as any} dot>
            {decision.assessment.riskLevel} risk
          </Badge>
        </div>
      </div>

      {/* Situation & Considerations — rich context */}
      {context && (
        <div className="space-y-3">
          <div>
            <div className="text-[10px] font-mono text-tech-cyan uppercase mb-1.5">
              Situation
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              {context.situation}
            </p>
          </div>
          <div>
            <div className="text-[10px] font-mono text-nps-gold uppercase mb-1.5">
              Key Considerations
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              {context.considerations}
            </p>
          </div>
        </div>
      )}

      {/* Live Assessment — updates in real time when modifying */}
      <div
        className={`rounded-lg border p-4 space-y-3 transition-all duration-300 ${
          showModify
            ? "bg-amber-500/5 border-amber-500/30"
            : "bg-navy-900/50 border-navy-600"
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="text-xs font-mono text-tech-cyan uppercase">
            Combat Assessment ({liveResult.modelUsed.replace(/_/g, " ")})
          </div>
          {showModify && (
            <Badge variant="damaged">LIVE — Adjusting Parameters</Badge>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <div className="text-[10px] text-slate-500 uppercase mb-1">
              Success Probability
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold font-mono text-tech-cyan">
                {Math.round(liveResult.successProbability * 100)}%
              </span>
              {showModify && Math.abs(successDelta) > 0.005 && (
                <span
                  className={`text-sm font-mono font-bold ${
                    successDelta > 0 ? "text-emerald-400" : "text-red-400"
                  }`}
                >
                  {successDelta > 0 ? "+" : ""}
                  {Math.round(successDelta * 100)}%
                </span>
              )}
            </div>
            <ProgressBar
              value={liveResult.successProbability}
              size="sm"
              showPercent={false}
            />
          </div>
          <div>
            <div className="text-[10px] text-slate-500 uppercase mb-1">
              Expected Casualties
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold font-mono text-amber-400">
                {Math.round(liveResult.expectedCasualties)}
              </span>
              {showModify && Math.abs(casualtyDelta) > 0.5 && (
                <span
                  className={`text-sm font-mono font-bold ${
                    casualtyDelta < 0 ? "text-emerald-400" : "text-red-400"
                  }`}
                >
                  {casualtyDelta > 0 ? "+" : ""}
                  {Math.round(casualtyDelta)}
                </span>
              )}
            </div>
            <div className="text-xs text-slate-500">
              Blue: {Math.round(liveResult.attackerCasualties)} / Red:{" "}
              {Math.round(liveResult.defenderCasualties)}
            </div>
          </div>
        </div>

        <div>
          <div className="text-[10px] text-slate-500 uppercase mb-1">
            Duration Estimate
          </div>
          <div className="text-sm font-mono text-slate-300">
            {liveResult.durationEstimate.toFixed(1)} hours
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div>
        <div className="text-xs font-mono text-amber-400 uppercase mb-2">
          Recommendations
        </div>
        <div className="space-y-2">
          {decision.assessment.recommendations.map((rec, i) => (
            <div
              key={i}
              className="bg-navy-900/30 rounded-lg p-3 border-l-2"
              style={{
                borderColor:
                  rec.priority === "critical"
                    ? "#ef4444"
                    : rec.priority === "high"
                    ? COLORS.accent.gold
                    : COLORS.techCyan,
              }}
            >
              <div className="flex items-center gap-2 mb-1">
                <Badge
                  variant={
                    rec.priority === "critical" || rec.priority === "high"
                      ? "high"
                      : "medium"
                  }
                >
                  {rec.type}
                </Badge>
              </div>
              <p className="text-xs text-slate-400">{rec.message}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Modify Parameters */}
      {showModify && (
        <div className="bg-navy-900/50 rounded-lg border border-amber-500/30 p-4 space-y-3">
          <div className="text-xs font-mono text-nps-gold uppercase">
            Modify COA Parameters
          </div>
          <p className="text-xs text-slate-500">
            Adjust parameters based on your assessment. The combat model updates
            in real time above.
          </p>
          <ParamSlider
            label="Attacker Effectiveness"
            value={modifiedParams.attackerEffectiveness}
            baseline={decision.parameters.attackerEffectiveness}
            onChange={(v) => handleParamChange("attackerEffectiveness", v)}
          />
          <ParamSlider
            label="Defender Effectiveness"
            value={modifiedParams.defenderEffectiveness}
            baseline={decision.parameters.defenderEffectiveness}
            onChange={(v) => handleParamChange("defenderEffectiveness", v)}
          />
          <ParamSlider
            label="Terrain Modifier"
            value={modifiedParams.terrainModifier}
            baseline={decision.parameters.terrainModifier}
            onChange={(v) => handleParamChange("terrainModifier", v)}
          />
          <ParamSlider
            label="Weather Modifier"
            value={modifiedParams.weatherModifier}
            baseline={decision.parameters.weatherModifier}
            onChange={(v) => handleParamChange("weatherModifier", v)}
          />
          <ParamSlider
            label="Supply Modifier"
            value={modifiedParams.supplyModifier}
            baseline={decision.parameters.supplyModifier}
            onChange={(v) => handleParamChange("supplyModifier", v)}
          />
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-3 pt-2 sticky bottom-0 bg-navy-900 pb-2">
        <Button
          variant="success"
          size="lg"
          className="flex-1"
          onClick={() => handleDecision(showModify ? "modified" : "approved")}
        >
          {showModify ? "Approve Modified COA" : "Approve COA"}
        </Button>
        <Button
          variant="amber"
          size="lg"
          className="flex-1"
          onClick={() => setShowModify(!showModify)}
        >
          {showModify ? "Cancel" : "Modify COA"}
        </Button>
        <Button
          variant="danger"
          size="lg"
          className="flex-1"
          onClick={() => handleDecision("rejected")}
        >
          Reject COA
        </Button>
      </div>
    </div>
  );
}

// Import at top for the recommendation border color
const COLORS = {
  accent: { gold: "#FFDD00" },
  techCyan: "#00B5E2",
};

function ParamSlider({
  label,
  value,
  baseline,
  onChange,
}: {
  label: string;
  value: number;
  baseline: number;
  onChange: (v: number) => void;
}) {
  const delta = value - baseline;
  const hasChanged = Math.abs(delta) > 0.001;

  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="text-xs text-slate-400">{label}</span>
        <span className="flex items-center gap-2">
          <span className="text-xs font-mono text-slate-300">
            {value.toFixed(2)}
          </span>
          {hasChanged && (
            <span
              className={`text-[10px] font-mono font-bold ${
                delta > 0 ? "text-emerald-400" : "text-red-400"
              }`}
            >
              ({delta > 0 ? "+" : ""}
              {delta.toFixed(2)})
            </span>
          )}
        </span>
      </div>
      <div className="relative">
        <input
          type="range"
          min={0.1}
          max={1.5}
          step={0.05}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="w-full h-2 bg-navy-700 rounded-full appearance-none cursor-pointer
            [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4
            [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-nps-gold [&::-webkit-slider-thumb]:cursor-pointer
            [&::-webkit-slider-thumb]:shadow-[0_0_6px_rgba(255,221,0,0.4)]"
        />
        {/* Baseline marker */}
        <div
          className="absolute top-0 h-2 w-0.5 bg-slate-500 pointer-events-none"
          style={{
            left: `${((baseline - 0.1) / 1.4) * 100}%`,
          }}
        />
      </div>
    </div>
  );
}
