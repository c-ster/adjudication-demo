"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useGameStore } from "@/store/gameStore";
import AdjudicationPanel from "@/components/adjudication/AdjudicationPanel";
import DecisionCard from "@/components/decisions/DecisionCard";
import Button from "@/components/ui/Button";

const TacticalMap = dynamic(() => import("@/components/map/TacticalMap"), {
  ssr: false,
  loading: () => (
    <div className="h-full bg-navy-900 flex items-center justify-center">
      <span className="text-slate-500 font-mono text-sm">Loading tactical map...</span>
    </div>
  ),
});

export default function AdjudicatePage() {
  const getActiveState = useGameStore((s) => s.getActiveState);
  const state = getActiveState();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const pending = state.pendingDecisions;
  const resolved = state.resolvedDecisions;

  // Auto-select first pending decision
  useEffect(() => {
    if (!selectedId && pending.length > 0) {
      setSelectedId(pending[0].id);
    }
  }, [pending, selectedId]);

  const selectedDecision = pending.find((d) => d.id === selectedId);
  const allDone = pending.length === 0;
  const highlightUnits = selectedDecision?.involvedUnits ?? [];

  const handleAdjudicated = () => {
    // Select next pending decision
    const remaining = pending.filter((d) => d.id !== selectedId);
    setSelectedId(remaining.length > 0 ? remaining[0].id : null);
  };

  return (
    <div className="h-full flex">
      {/* Map — left 55% */}
      <div className="flex-[55] relative">
        <TacticalMap className="h-full" highlightUnitIds={highlightUnits} />

        {/* Mini decision selector overlay */}
        <div className="absolute top-4 left-4 z-[1000] space-y-2 max-w-xs">
          {pending.map((dec) => (
            <button
              key={dec.id}
              onClick={() => setSelectedId(dec.id)}
              className={`block w-full text-left px-3 py-2 rounded-lg text-xs transition-all ${
                selectedId === dec.id
                  ? "bg-cyan-600/30 border border-cyan-500/50 text-cyan-300"
                  : "bg-navy-800/80 border border-navy-600 text-slate-400 hover:border-navy-500"
              }`}
            >
              <span className="font-semibold">{dec.title}</span>
              <span className="block text-[10px] text-slate-500 mt-0.5">
                {dec.domain} | {dec.assessment.riskLevel} risk
              </span>
            </button>
          ))}
          {resolved.map((dec) => (
            <div
              key={dec.id}
              className="px-3 py-2 rounded-lg text-xs bg-navy-800/50 border border-navy-700 text-slate-600"
            >
              <span className="line-through">{dec.title}</span>
              <span className="ml-2 text-emerald-500 no-underline">
                {dec.resolution === "approved" ? "APPROVED" : dec.resolution === "rejected" ? "REJECTED" : "MODIFIED"}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Adjudication Panel — right 45% */}
      <div className="flex-[45] border-l border-navy-600 bg-navy-900 flex flex-col">
        {selectedDecision ? (
          <AdjudicationPanel
            decision={selectedDecision}
            onAdjudicated={handleAdjudicated}
          />
        ) : allDone ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8">
            <div className="text-4xl mb-4">&#9989;</div>
            <h3 className="text-xl font-semibold text-emerald-400 mb-2">
              All Decisions Adjudicated
            </h3>
            <p className="text-sm text-slate-400 text-center mb-6 max-w-sm">
              {resolved.length} decision{resolved.length !== 1 ? "s" : ""} have
              been processed. View the outcomes and explore what-if scenarios.
            </p>
            <div className="space-y-2 w-full max-w-xs">
              {resolved.map((dec) => (
                <div
                  key={dec.id}
                  className="flex items-center justify-between text-xs px-3 py-2 bg-navy-800/50 rounded-lg"
                >
                  <span className="text-slate-300">{dec.title}</span>
                  <span
                    className={
                      dec.resolution === "approved"
                        ? "text-emerald-400"
                        : dec.resolution === "rejected"
                        ? "text-red-400"
                        : "text-amber-400"
                    }
                  >
                    {dec.resolution.toUpperCase()}
                  </span>
                </div>
              ))}
            </div>
            <Link href="/demo/outcomes" className="mt-6">
              <Button size="lg">
                View Outcomes &amp; What-If
                <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </Button>
            </Link>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <p className="text-slate-500">Select a decision to adjudicate</p>
          </div>
        )}
      </div>
    </div>
  );
}
