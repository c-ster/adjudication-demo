"use client";

import { useState, useMemo } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useGameStore } from "@/store/gameStore";
import { calculateMetrics, compareBranches } from "@/engine/whatif";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Modal from "@/components/ui/Modal";
import { BranchMetrics } from "@/engine/types";

const TacticalMap = dynamic(() => import("@/components/map/TacticalMap"), {
  ssr: false,
  loading: () => (
    <div className="h-full bg-navy-900 flex items-center justify-center">
      <span className="text-slate-500 font-mono text-sm">Loading tactical map...</span>
    </div>
  ),
});

export default function OutcomesPage() {
  const {
    currentState,
    initialState,
    branches,
    baselineMetrics,
    createWhatIfBranch,
    switchBranch,
    activeBranchId,
    getActiveMetrics,
    resetScenario,
  } = useGameStore();

  const [showWhatIfModal, setShowWhatIfModal] = useState(false);
  const [whatIfName, setWhatIfName] = useState("Alternate Timeline");

  const currentMetrics = useMemo(() => calculateMetrics(currentState), [currentState]);
  const activeMetrics = getActiveMetrics();

  // Build default what-if: flip all decisions
  const handleCreateWhatIf = () => {
    const overrides: Record<string, "approved" | "rejected" | "modified"> = {};
    currentState.resolvedDecisions.forEach((d) => {
      overrides[d.id] = d.resolution === "approved" ? "rejected" : "approved";
    });

    createWhatIfBranch(whatIfName, overrides);
    setShowWhatIfModal(false);
  };

  const yourBranch = currentMetrics;
  const altBranch = branches.length > 0 ? branches[branches.length - 1] : null;
  const deltas = altBranch ? compareBranches(yourBranch, altBranch.metrics) : null;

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
                  ? "bg-cyan-600/30 border border-cyan-500/50 text-cyan-300"
                  : "bg-navy-800/80 border border-navy-600 text-slate-400"
              }`}
            >
              Your Decisions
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
      <div className="w-[420px] xl:w-[480px] border-l border-navy-600 bg-navy-900 flex flex-col overflow-y-auto">
        <div className="p-4 border-b border-navy-600">
          <h3 className="text-sm font-semibold text-cyan-400 uppercase tracking-wide">
            Outcomes &amp; What-If Analysis
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            {currentState.resolvedDecisions.length} decisions adjudicated
          </p>
        </div>

        <div className="flex-1 p-4 space-y-4 overflow-y-auto">
          {/* Decision Summary */}
          <div>
            <div className="text-[10px] font-mono text-slate-500 uppercase mb-2">
              Your Decisions
            </div>
            {currentState.resolvedDecisions.map((dec) => (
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

          {/* Current Metrics */}
          <Card
            header={
              <span className="text-xs font-mono text-cyan-400 uppercase">
                Current Outcome Metrics
              </span>
            }
          >
            <MetricsGrid metrics={currentMetrics} baseline={baselineMetrics} />
          </Card>

          {/* What-If Comparison */}
          {altBranch ? (
            <Card
              header={
                <span className="text-xs font-mono text-amber-400 uppercase">
                  What-If Comparison: {altBranch.name}
                </span>
              }
              glow="amber"
            >
              <div className="space-y-3">
                <div className="text-xs text-slate-400 mb-2">
                  All decisions flipped — what would have happened?
                </div>
                <ComparisonGrid yours={currentMetrics} alternate={altBranch.metrics} />
              </div>
            </Card>
          ) : (
            <div className="text-center py-6 border border-dashed border-navy-600 rounded-lg">
              <p className="text-sm text-slate-500 mb-3">
                Explore alternate timelines
              </p>
              <Button
                variant="amber"
                onClick={() => setShowWhatIfModal(true)}
                disabled={currentState.resolvedDecisions.length === 0}
              >
                Create What-If Branch
              </Button>
            </div>
          )}

          {/* Extra what-if */}
          {altBranch && !branches.find((b) => b.name === "All Rejected") && (
            <Button
              variant="outline"
              className="w-full"
              onClick={() => {
                const overrides: Record<string, "rejected"> = {};
                currentState.resolvedDecisions.forEach((d) => {
                  overrides[d.id] = "rejected";
                });
                createWhatIfBranch("All Rejected", overrides);
              }}
            >
              Create Another: All Rejected
            </Button>
          )}
        </div>

        {/* Bottom */}
        <div className="p-4 border-t border-navy-600 space-y-2">
          {!altBranch && currentState.resolvedDecisions.length > 0 && (
            <Button
              variant="amber"
              size="lg"
              className="w-full"
              onClick={() => setShowWhatIfModal(true)}
            >
              Create What-If Branch
            </Button>
          )}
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

      {/* What-If Modal */}
      <Modal
        open={showWhatIfModal}
        onClose={() => setShowWhatIfModal(false)}
        title="Create What-If Branch"
      >
        <div className="space-y-4">
          <p className="text-sm text-slate-400">
            This will create an alternate timeline where all your decisions are
            flipped (approved &#8596; rejected). You can then compare the two
            outcomes side by side.
          </p>
          <div>
            <label className="text-xs text-slate-400 block mb-1">
              Branch Name
            </label>
            <input
              type="text"
              value={whatIfName}
              onChange={(e) => setWhatIfName(e.target.value)}
              className="w-full bg-navy-800 border border-navy-600 rounded-lg px-3 py-2 text-sm text-slate-200 focus:border-cyan-500 focus:outline-none"
            />
          </div>
          <div className="flex gap-3 justify-end">
            <Button
              variant="ghost"
              onClick={() => setShowWhatIfModal(false)}
            >
              Cancel
            </Button>
            <Button variant="amber" onClick={handleCreateWhatIf}>
              Create Branch
            </Button>
          </div>
        </div>
      </Modal>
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
    { label: "Blue Naval Readiness", value: metrics.blueNavalReadiness, base: baseline.blueNavalReadiness, color: "cyan" },
    { label: "Red Naval Readiness", value: metrics.redNavalReadiness, base: baseline.redNavalReadiness, color: "red" },
    { label: "Blue Ground Eff.", value: metrics.blueGroundEffectiveness, base: baseline.blueGroundEffectiveness, color: "cyan" },
    { label: "Supply Status", value: metrics.supplyStatus, base: baseline.supplyStatus, color: "amber" },
    { label: "Force Ratio", value: metrics.forceRatio, base: baseline.forceRatio, color: "cyan", isRatio: true },
    { label: "Mission Success", value: metrics.missionSuccessProbability, base: baseline.missionSuccessProbability, color: "emerald" },
  ];

  return (
    <div className="grid grid-cols-3 gap-2">
      {items.map((item) => {
        const delta = item.value - item.base;
        return (
          <div key={item.label} className="bg-navy-900/50 rounded px-2 py-2 text-center">
            <div className={`text-lg font-bold font-mono text-${item.color}-400`}>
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
        <div className="text-center text-cyan-500">Yours</div>
        <div className="text-center text-amber-500">Alternate</div>
      </div>
      {rows.map((row) => {
        const delta = row.b - row.a;
        const better = row.invert ? delta > 0 : delta < 0; // For red readiness, lower alternate is better for blue
        return (
          <div key={row.label} className="grid grid-cols-3 gap-2 items-center px-2 py-1.5 bg-navy-800/30 rounded">
            <div className="text-xs text-slate-400">{row.label}</div>
            <div className="text-center text-sm font-mono text-cyan-400">
              {row.isRatio ? row.a.toFixed(2) : `${Math.round(row.a * 100)}%`}
            </div>
            <div className="text-center">
              <span className="text-sm font-mono text-amber-400">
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
