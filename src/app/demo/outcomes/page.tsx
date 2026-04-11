"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useGameStore } from "@/store/gameStore";
import { calculateMetrics, compareBranches } from "@/engine/whatif";
import TacticalMap from "@/components/map/TacticalMap";
import AnalyticsPanel from "@/components/analytics/AnalyticsPanel";
import OutcomeNarrative from "@/components/outcomes/OutcomeNarrative";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { BranchMetrics } from "@/engine/types";

export default function OutcomesPage() {
  const {
    currentState,
    branches,
    baselineMetrics,
    createWhatIfBranch,
    switchBranch,
    activeBranchId,
    resetScenario,
  } = useGameStore();

  const currentMetrics = useMemo(
    () => calculateMetrics(currentState),
    [currentState]
  );

  const resolved = currentState.resolvedDecisions;
  const hasResolved = resolved.length > 0;
  const altBranch =
    branches.length > 0 ? branches[branches.length - 1] : null;

  // Create what-if by flipping all decisions
  const handleCreateWhatIf = () => {
    const overrides: Record<string, "approved" | "rejected" | "modified"> = {};
    resolved.forEach((d) => {
      overrides[d.id] = d.resolution === "approved" ? "rejected" : "approved";
    });
    createWhatIfBranch("Alternate Timeline", overrides);
  };

  return (
    <div className="h-full flex">
      {/* Map — left */}
      <div className="flex-1 relative">
        <TacticalMap className="h-full" />

        {/* Branch Toggle */}
        {altBranch && (
          <div className="absolute top-4 left-4 z-[1000] flex gap-2">
            <button
              onClick={() => switchBranch(null)}
              className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                !activeBranchId
                  ? "bg-tech-cyan/20 border border-tech-cyan/50 text-tech-cyan"
                  : "bg-navy-800/80 border border-navy-600 text-slate-400"
              }`}
            >
              Your COA Outcomes
            </button>
            <button
              onClick={() => switchBranch(altBranch.id)}
              className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                activeBranchId === altBranch.id
                  ? "bg-amber-600/30 border border-amber-500/50 text-amber-300"
                  : "bg-navy-800/80 border border-navy-600 text-slate-400"
              }`}
            >
              {altBranch.name}
            </button>
          </div>
        )}
      </div>

      {/* Outcomes Sidebar */}
      <div className="w-[420px] xl:w-[480px] border-l border-navy-600 bg-navy-900 flex flex-col">
        <div className="p-4 border-b border-navy-600">
          <h3 className="text-sm font-semibold text-tech-cyan uppercase tracking-wide">
            Outcomes &amp; What-If Analysis
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            {resolved.length} COA{resolved.length !== 1 ? "s" : ""} adjudicated
          </p>
        </div>

        <div className="flex-1 p-4 space-y-4 overflow-y-auto">
          {/* COA Resolution Summary */}
          <div>
            <div className="text-[10px] font-mono text-slate-500 uppercase mb-2">
              COA Resolutions
            </div>
            {resolved.map((dec) => (
              <div
                key={dec.id}
                className="flex items-center justify-between text-xs px-3 py-2 bg-navy-800/50 rounded-lg mb-1.5"
              >
                <span className="text-slate-300">{dec.title}</span>
                <span
                  className={
                    dec.resolution === "approved"
                      ? "text-emerald-400 font-mono"
                      : dec.resolution === "rejected"
                      ? "text-red-400 font-mono"
                      : "text-amber-400 font-mono"
                  }
                >
                  {dec.resolution.toUpperCase()}
                </span>
              </div>
            ))}
          </div>

          {/* Outcome Narrative — "what actually happened" */}
          {hasResolved && (
            <OutcomeNarrative
              resolvedDecisions={resolved}
              metrics={currentMetrics}
              baselineMetrics={baselineMetrics}
            />
          )}

          {/* Current Metrics */}
          <Card
            header={
              <span className="text-xs font-mono text-tech-cyan uppercase">
                Outcome Metrics
              </span>
            }
          >
            <MetricsGrid metrics={currentMetrics} baseline={baselineMetrics} />
          </Card>

          {/* Analytics Visualizations */}
          <AnalyticsPanel />

          {/* What-If Section — always visible when COAs are resolved */}
          {hasResolved && (
            <div className="border-t border-navy-600 pt-4">
              <div className="text-[10px] font-mono text-nps-gold uppercase mb-3">
                What-If Analysis
              </div>

              {!altBranch ? (
                <div className="bg-navy-800/50 rounded-lg border border-dashed border-nps-gold/30 p-4 text-center">
                  <p className="text-sm text-slate-400 mb-2">
                    What if you had made different decisions?
                  </p>
                  <p className="text-xs text-slate-500 mb-4">
                    Create an alternate timeline where all COA resolutions are
                    flipped — approved COAs become rejected, and vice versa.
                    Compare the two outcomes side by side to see how your
                    decisions shaped the operational picture.
                  </p>
                  <Button variant="amber" size="lg" onClick={handleCreateWhatIf}>
                    Create Alternate Timeline
                  </Button>
                </div>
              ) : (
                <>
                  <Card
                    header={
                      <span className="text-xs font-mono text-nps-gold uppercase">
                        Comparison: Your COAs vs. {altBranch.name}
                      </span>
                    }
                    glow="amber"
                  >
                    <p className="text-xs text-slate-400 mb-3">
                      All COA resolutions flipped — showing what would have
                      happened under the opposite decisions.
                    </p>
                    <ComparisonGrid
                      yours={currentMetrics}
                      alternate={altBranch.metrics}
                    />
                  </Card>

                  {/* Toggle map between branches */}
                  <div className="flex gap-2 mt-2">
                    <Button
                      variant={!activeBranchId ? "primary" : "outline"}
                      size="sm"
                      className="flex-1"
                      onClick={() => switchBranch(null)}
                    >
                      View Your Outcomes
                    </Button>
                    <Button
                      variant={activeBranchId ? "amber" : "outline"}
                      size="sm"
                      className="flex-1"
                      onClick={() => switchBranch(altBranch.id)}
                    >
                      View Alternate
                    </Button>
                  </div>
                </>
              )}
            </div>
          )}

          {/* No resolved COAs — guide user back */}
          {!hasResolved && (
            <div className="text-center py-8">
              <p className="text-slate-500 mb-4">
                No COAs have been adjudicated yet. Complete Step 3 first.
              </p>
              <Link href="/demo/adjudicate">
                <Button>Go to Adjudicate COAs</Button>
              </Link>
            </div>
          )}
        </div>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-navy-600">
          <Button
            variant="outline"
            size="lg"
            className="w-full"
            onClick={() => {
              resetScenario();
              switchBranch(null);
            }}
          >
            Reset &amp; Restart Scenario
          </Button>
        </div>
      </div>
    </div>
  );
}

function MetricsGrid({
  metrics,
  baseline,
}: {
  metrics: BranchMetrics;
  baseline: BranchMetrics;
}) {
  const items = [
    { label: "Blue Naval Readiness", value: metrics.blueNavalReadiness, base: baseline.blueNavalReadiness, color: "text-tech-cyan" },
    { label: "Red Naval Readiness", value: metrics.redNavalReadiness, base: baseline.redNavalReadiness, color: "text-red-400" },
    { label: "Blue Ground Eff.", value: metrics.blueGroundEffectiveness, base: baseline.blueGroundEffectiveness, color: "text-tech-cyan" },
    { label: "Supply Status", value: metrics.supplyStatus, base: baseline.supplyStatus, color: "text-amber-400" },
    { label: "Force Ratio", value: metrics.forceRatio, base: baseline.forceRatio, color: "text-tech-cyan", isRatio: true },
    { label: "Mission Success", value: metrics.missionSuccessProbability, base: baseline.missionSuccessProbability, color: "text-emerald-400" },
  ];

  return (
    <div className="grid grid-cols-3 gap-2">
      {items.map((item) => {
        const delta = item.value - item.base;
        return (
          <div key={item.label} className="bg-navy-900/50 rounded px-2 py-2 text-center">
            <div className={`text-lg font-bold font-mono ${item.color}`}>
              {item.isRatio ? item.value.toFixed(2) : `${Math.round(item.value * 100)}%`}
            </div>
            {Math.abs(delta) > 0.001 && (
              <div className={`text-[10px] font-mono ${delta > 0 ? "text-emerald-400" : "text-red-400"}`}>
                {delta > 0 ? "+" : ""}{item.isRatio ? delta.toFixed(2) : `${Math.round(delta * 100)}%`}
              </div>
            )}
            <div className="text-[9px] text-slate-500 uppercase mt-0.5">{item.label}</div>
          </div>
        );
      })}
    </div>
  );
}

function ComparisonGrid({
  yours,
  alternate,
}: {
  yours: BranchMetrics;
  alternate: BranchMetrics;
}) {
  const rows = [
    { label: "Blue Naval Readiness", a: yours.blueNavalReadiness, b: alternate.blueNavalReadiness },
    { label: "Red Naval Readiness", a: yours.redNavalReadiness, b: alternate.redNavalReadiness, invert: true },
    { label: "Blue Ground Eff.", a: yours.blueGroundEffectiveness, b: alternate.blueGroundEffectiveness },
    { label: "Supply Status", a: yours.supplyStatus, b: alternate.supplyStatus },
    { label: "Mission Success", a: yours.missionSuccessProbability, b: alternate.missionSuccessProbability },
    { label: "Force Ratio", a: yours.forceRatio, b: alternate.forceRatio, isRatio: true },
  ];

  return (
    <div className="space-y-2">
      <div className="grid grid-cols-3 gap-2 text-[10px] font-mono text-slate-500 uppercase px-2">
        <div>Metric</div>
        <div className="text-center text-tech-cyan">Your COAs</div>
        <div className="text-center text-nps-gold">Alternate</div>
      </div>
      {rows.map((row) => {
        const delta = row.b - row.a;
        return (
          <div key={row.label} className="grid grid-cols-3 gap-2 items-center px-2 py-1.5 bg-navy-800/30 rounded">
            <div className="text-xs text-slate-400">{row.label}</div>
            <div className="text-center text-sm font-mono text-tech-cyan">
              {row.isRatio ? row.a.toFixed(2) : `${Math.round(row.a * 100)}%`}
            </div>
            <div className="text-center">
              <span className="text-sm font-mono text-nps-gold">
                {row.isRatio ? row.b.toFixed(2) : `${Math.round(row.b * 100)}%`}
              </span>
              {Math.abs(delta) > 0.001 && (
                <span className={`text-[10px] ml-1 ${
                  (row.invert ? delta > 0 : delta > 0) ? "text-red-400" : "text-emerald-400"
                }`}>
                  {delta > 0 ? "+" : ""}{row.isRatio ? delta.toFixed(2) : `${Math.round(delta * 100)}%`}
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
