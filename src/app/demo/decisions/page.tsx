"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useGameStore } from "@/store/gameStore";
import DecisionCard from "@/components/decisions/DecisionCard";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

const TacticalMap = dynamic(() => import("@/components/map/TacticalMap"), {
  ssr: false,
  loading: () => (
    <div className="h-full bg-navy-900 flex items-center justify-center">
      <span className="text-slate-500 font-mono text-sm">Loading tactical map...</span>
    </div>
  ),
});

export default function DecisionsPage() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const getActiveState = useGameStore((s) => s.getActiveState);
  const state = getActiveState();
  const decisions = state.pendingDecisions;

  const selectedDecision = decisions.find((d) => d.id === selectedId);
  const highlightUnits = selectedDecision?.involvedUnits ?? [];

  return (
    <div className="h-full flex">
      {/* Map — left */}
      <div className="flex-1 relative">
        <TacticalMap
          className="h-full"
          highlightUnitIds={highlightUnits}
          flyToPosition={selectedDecision?.targetArea}
        />
      </div>

      {/* Decision Sidebar — right */}
      <div className="w-[380px] xl:w-[420px] border-l border-navy-600 bg-navy-900 flex flex-col">
        <div className="p-4 border-b border-navy-600">
          <h3 className="text-sm font-semibold text-cyan-400 uppercase tracking-wide">
            Pending Decisions
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            {decisions.length} decision{decisions.length !== 1 ? "s" : ""} requiring adjudication
          </p>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {decisions.map((dec) => (
            <DecisionCard
              key={dec.id}
              decision={dec}
              selected={selectedId === dec.id}
              onSelect={() => setSelectedId(dec.id === selectedId ? null : dec.id)}
            />
          ))}

          {/* Show resolved decisions too */}
          {state.resolvedDecisions.map((dec) => (
            <DecisionCard
              key={dec.id}
              decision={dec}
              selected={false}
              onSelect={() => {}}
              resolved
              resolution={dec.resolution}
            />
          ))}

          {decisions.length === 0 && (
            <div className="text-center py-8">
              <div className="text-emerald-400 text-lg font-semibold mb-2">
                All Decisions Adjudicated
              </div>
              <p className="text-sm text-slate-500">
                Proceed to adjudicate or view outcomes.
              </p>
            </div>
          )}
        </div>

        {/* Assessment Panel */}
        {selectedDecision && (
          <div className="border-t border-navy-600 p-4 bg-navy-800/50">
            <div className="text-[10px] font-mono text-amber-400 uppercase mb-2">
              Assessment Summary
            </div>
            {selectedDecision.assessment.recommendations.slice(0, 2).map((rec, i) => (
              <p key={i} className="text-xs text-slate-400 mb-1">
                <span className="text-amber-500">&#9654;</span> {rec.message}
              </p>
            ))}
          </div>
        )}

        {/* CTA */}
        <div className="p-4 border-t border-navy-600">
          <Link href="/demo/adjudicate">
            <Button size="lg" className="w-full">
              Proceed to Adjudicate
              <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
