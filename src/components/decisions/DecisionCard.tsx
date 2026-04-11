"use client";

import { PendingDecision } from "@/engine/types";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import { cn } from "@/lib/utils";

interface DecisionCardProps {
  decision: PendingDecision;
  selected: boolean;
  onSelect: () => void;
  resolved?: boolean;
  resolution?: string;
}

export default function DecisionCard({
  decision,
  selected,
  onSelect,
  resolved,
  resolution,
}: DecisionCardProps) {
  const riskColors = {
    low: "text-emerald-400",
    medium: "text-amber-400",
    high: "text-red-400",
    critical: "text-red-500",
  };

  return (
    <Card
      onClick={onSelect}
      selected={selected}
      className={cn(resolved && "opacity-70")}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <h4 className="text-sm font-semibold text-slate-100">{decision.title}</h4>
        {resolved && (
          <Badge variant={resolution === "approved" ? "operational" : resolution === "rejected" ? "critical" : "damaged"}>
            {resolution}
          </Badge>
        )}
      </div>

      <div className="flex items-center gap-2 mb-3">
        <Badge variant={decision.domain as any}>{decision.domain}</Badge>
        <Badge variant={decision.assessment.riskLevel as any} dot>
          {decision.assessment.riskLevel} risk
        </Badge>
      </div>

      <p className="text-xs text-slate-400 leading-relaxed mb-3 line-clamp-3">
        {decision.description}
      </p>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="bg-navy-900/50 rounded px-2 py-1.5">
          <div className="text-xs font-mono font-bold text-cyan-400">
            {Math.round(decision.assessment.successProbability * 100)}%
          </div>
          <div className="text-[9px] text-slate-500 uppercase">Success</div>
        </div>
        <div className="bg-navy-900/50 rounded px-2 py-1.5">
          <div className={cn("text-xs font-mono font-bold", riskColors[decision.assessment.riskLevel])}>
            {decision.assessment.expectedCasualties}
          </div>
          <div className="text-[9px] text-slate-500 uppercase">Est. Casualties</div>
        </div>
        <div className="bg-navy-900/50 rounded px-2 py-1.5">
          <div className="text-xs font-mono font-bold text-slate-300">
            {decision.assessment.confidence}
          </div>
          <div className="text-[9px] text-slate-500 uppercase">Confidence</div>
        </div>
      </div>
    </Card>
  );
}
