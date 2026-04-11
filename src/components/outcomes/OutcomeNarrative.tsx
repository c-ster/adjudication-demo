"use client";

import { ResolvedDecision, GameState, BranchMetrics } from "@/engine/types";

/**
 * Generates a narrative summary of what happened based on the COA resolutions.
 * This gives the flag officer a "bottom line up front" before diving into metrics.
 */

const COA_OUTCOMES: Record<
  string,
  {
    approved: string;
    rejected: string;
  }
> = {
  "dec-1": {
    approved:
      "USS Mustin executed a 4-missile Harpoon salvo against the Red Type 052D surface group northwest of Scarborough Shoal. The engagement achieved partial surprise — SIGINT-confirmed radar degradation on the lead destroyer reduced its defensive effectiveness. Two missiles impacted the target, causing moderate damage to weapons and sensor systems and reducing the vessel's combat readiness to approximately 70%. The Red surface group has slowed its advance and is now reassessing its approach vector. However, USS Mustin's ammunition reserves have dropped to 70%, and Red coastal defense batteries are now on heightened alert, narrowing future engagement windows.",
    rejected:
      "The maritime strike was not executed. The Red Type 052D surface group continues its southward advance unchallenged and is now within 120nm of the Blue CSG's outer defensive perimeter. Red naval readiness remains at full strength. While tactical surprise has been preserved, the window for a favorable engagement is narrowing as the Red group approaches its own weapons release point. The CSG commander has flagged this as an escalating threat requiring reassessment within 4 hours.",
  },
  "dec-2": {
    approved:
      "1st Battalion, 4th Marines successfully transitioned to amphibious assault posture. 600 Marines embarked onto USS Iwo Jima and repositioned to a staging area 15nm from Subi Reef. The transition window exposed Thitu Island's defense — dropping to 35% combat power for 7 hours — but HIMARS and LAAD assets maintained deterrent coverage during the vulnerable period. The Marine battalion's fatigue increased by 15% from the rapid embarkation, but morale received a slight boost from the shift to offensive posture. Intelligence confirms the Red garrison on Subi Reef has not yet detected the repositioning, preserving the element of surprise for a potential assault.",
    rejected:
      "The Marine battalion remains in defensive positions on Thitu Island. Combat power holds steady at 85%, and the defensive perimeter is intact. However, the window of opportunity against the weakened Subi Reef garrison may be closing — HUMINT sources indicate Red resupply convoys are expected within 48 hours, which would restore garrison readiness. The decision to maintain defensive posture preserves current force protection but foregoes the offensive initiative that the intelligence picture suggested was favorable.",
  },
  "dec-3": {
    approved:
      "The emergency resupply convoy departed Clark Logistics Hub with USS Coronado providing escort. Transit through the submarine interdiction zone was high-risk — the convoy spent 8 hours in the threat envelope of the Type 039A Yuan-class submarine. SSN-777 North Carolina conducted an advance screening sweep that forced the Red submarine to reposition, creating a corridor for the convoy. Approximately 60% of planned supplies were delivered to the forward depot on Thitu, raising ammunition from 45% to 65% and fuel from 35% to 52%. Medical supplies were fully restocked. The convoy route remains contested, but the immediate supply crisis has been averted, extending the operational timeline for ground forces by an additional 72-96 hours.",
    rejected:
      "The resupply convoy was not dispatched. The forward supply depot on Thitu continues to draw down — ammunition is now projected to reach critical levels (below 20%) within 48 hours, and fuel reserves will be mission-degrading within 36 hours. Air resupply through the contested corridor can partially offset food and medical shortages but cannot deliver the ammunition tonnage required. Without resupply, ground forces face a cascading readiness crisis that will force a transition to rationing within 24 hours and severely limit offensive options by Day 4.",
  },
};

interface OutcomeNarrativeProps {
  resolvedDecisions: ResolvedDecision[];
  metrics: BranchMetrics;
  baselineMetrics: BranchMetrics;
}

export default function OutcomeNarrative({
  resolvedDecisions,
  metrics,
  baselineMetrics,
}: OutcomeNarrativeProps) {
  if (resolvedDecisions.length === 0) {
    return null;
  }

  const approvedCount = resolvedDecisions.filter((d) => d.resolution === "approved" || d.resolution === "modified").length;
  const rejectedCount = resolvedDecisions.filter((d) => d.resolution === "rejected").length;
  const missionDelta = metrics.missionSuccessProbability - baselineMetrics.missionSuccessProbability;

  return (
    <div className="space-y-4">
      {/* Executive Summary */}
      <div className="bg-navy-800/50 rounded-lg border border-tech-cyan/20 p-4">
        <div className="text-[10px] font-mono text-tech-cyan uppercase mb-2">
          Executive Summary
        </div>
        <p className="text-sm text-slate-200 leading-relaxed">
          Of {resolvedDecisions.length} Courses of Action adjudicated, {approvedCount} were approved
          {rejectedCount > 0 ? ` and ${rejectedCount} rejected` : ""}.
          {" "}Overall mission success probability {missionDelta >= 0 ? "increased" : "decreased"} to{" "}
          <span className="font-mono font-bold text-tech-cyan">
            {Math.round(metrics.missionSuccessProbability * 100)}%
          </span>
          {Math.abs(missionDelta) > 0.005 && (
            <span className={`font-mono ${missionDelta >= 0 ? "text-emerald-400" : "text-red-400"}`}>
              {" "}({missionDelta > 0 ? "+" : ""}{Math.round(missionDelta * 100)}% from baseline)
            </span>
          )}
          . The force ratio stands at{" "}
          <span className="font-mono font-bold">{metrics.forceRatio.toFixed(2)}:1</span> in favor of Blue forces.
        </p>
      </div>

      {/* Individual COA Outcomes */}
      {resolvedDecisions.map((dec) => {
        const outcome = COA_OUTCOMES[dec.id];
        if (!outcome) return null;

        const isApproved = dec.resolution === "approved" || dec.resolution === "modified";
        const narrative = isApproved ? outcome.approved : outcome.rejected;

        return (
          <div key={dec.id} className="bg-navy-800/30 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <div
                className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded ${
                  isApproved
                    ? "bg-emerald-500/20 text-emerald-400"
                    : "bg-red-500/20 text-red-400"
                }`}
              >
                {dec.resolution.toUpperCase()}
              </div>
              <span className="text-xs font-semibold text-slate-200">
                {dec.title}
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              {narrative}
            </p>
          </div>
        );
      })}
    </div>
  );
}
