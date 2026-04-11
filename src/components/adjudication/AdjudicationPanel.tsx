"use client";

import { useState, useMemo } from "react";
import { PendingDecision, CombatParams } from "@/engine/types";
import { analyzeCombatMove } from "@/engine/combat";
import { useGameStore } from "@/store/gameStore";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import ProgressBar from "@/components/ui/ProgressBar";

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
  const [modifiedParams, setModifiedParams] = useState<Partial<CombatParams>>({});

  // Compute live combat assessment with any parameter modifications
  const effectiveParams = useMemo(
    () => ({ ...decision.parameters, ...modifiedParams }),
    [decision.parameters, modifiedParams]
  );

  const liveResult = useMemo(
    () => analyzeCombatMove(effectiveParams, decision.assessment.combatModel as any),
    [effectiveParams, decision.assessment.combatModel]
  );

  const handleDecision = (resolution: "approved" | "rejected" | "modified") => {
    adjudicateDecision(
      decision.id,
      resolution,
      resolution === "modified" ? modifiedParams : undefined
    );
    setShowModify(false);
    setModifiedParams({});
    onAdjudicated();
  };

  return (
    <div className="h-full overflow-y-auto p-4 space-y-4">
      {/* Header */}
      <div>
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

      {/* Description */}
      <p className="text-sm text-slate-400 leading-relaxed">
        {decision.description}
      </p>

      {/* Live Assessment */}
      <div className="bg-navy-900/50 rounded-lg border border-navy-600 p-4 space-y-3">
        <div className="text-xs font-mono text-tech-cyan uppercase">
          Combat Assessment ({liveResult.modelUsed.replace("_", " ")})
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <div className="text-[10px] text-slate-500 uppercase mb-1">
              Success Probability
            </div>
            <div className="text-2xl font-bold font-mono text-tech-cyan">
              {Math.round(liveResult.successProbability * 100)}%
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
            <div className="text-2xl font-bold font-mono text-amber-400">
              {Math.round(liveResult.expectedCasualties)}
            </div>
            <div className="text-xs text-slate-500">
              Attacker: {Math.round(liveResult.attackerCasualties)} / Defender:{" "}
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
                    ? "#f59e0b"
                    : "#22d3ee",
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
          <div className="text-xs font-mono text-amber-400 uppercase">
            Modify Parameters
          </div>
          <ParamSlider
            label="Attacker Effectiveness"
            value={effectiveParams.attackerEffectiveness}
            onChange={(v) =>
              setModifiedParams((p) => ({ ...p, attackerEffectiveness: v }))
            }
          />
          <ParamSlider
            label="Defender Effectiveness"
            value={effectiveParams.defenderEffectiveness}
            onChange={(v) =>
              setModifiedParams((p) => ({ ...p, defenderEffectiveness: v }))
            }
          />
          <ParamSlider
            label="Terrain Modifier"
            value={effectiveParams.terrainModifier}
            onChange={(v) =>
              setModifiedParams((p) => ({ ...p, terrainModifier: v }))
            }
          />
          <ParamSlider
            label="Weather Modifier"
            value={effectiveParams.weatherModifier}
            onChange={(v) =>
              setModifiedParams((p) => ({ ...p, weatherModifier: v }))
            }
          />
          <ParamSlider
            label="Supply Modifier"
            value={effectiveParams.supplyModifier}
            onChange={(v) =>
              setModifiedParams((p) => ({ ...p, supplyModifier: v }))
            }
          />
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-3 pt-2">
        <Button
          variant="success"
          size="lg"
          className="flex-1"
          onClick={() => handleDecision(showModify ? "modified" : "approved")}
        >
          {showModify ? "Approve Modified" : "Approve"}
        </Button>
        <Button
          variant="amber"
          size="lg"
          className="flex-1"
          onClick={() => setShowModify(!showModify)}
        >
          {showModify ? "Cancel Modify" : "Modify"}
        </Button>
        <Button
          variant="danger"
          size="lg"
          className="flex-1"
          onClick={() => handleDecision("rejected")}
        >
          Reject
        </Button>
      </div>
    </div>
  );
}

function ParamSlider({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="text-xs text-slate-400">{label}</span>
        <span className="text-xs font-mono text-slate-300">
          {value.toFixed(2)}
        </span>
      </div>
      <input
        type="range"
        min={0.1}
        max={1.5}
        step={0.05}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full h-1.5 bg-navy-700 rounded-full appearance-none cursor-pointer
          [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3
          [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-cyan-400 [&::-webkit-slider-thumb]:cursor-pointer"
      />
    </div>
  );
}
