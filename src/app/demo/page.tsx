"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import Button from "@/components/ui/Button";
import SituationBrief from "@/components/scenario/SituationBrief";
import ForceComposition from "@/components/scenario/ForceComposition";
import { useGameStore } from "@/store/gameStore";
import { calculateFleetReadiness } from "@/engine/maritime";
import { calculateForceEffectiveness } from "@/engine/ground";
import { calculateOverallSupplyStatus } from "@/engine/logistics";

const TacticalMap = dynamic(() => import("@/components/map/TacticalMap"), {
  ssr: false,
  loading: () => (
    <div className="h-full bg-navy-900 flex items-center justify-center">
      <span className="text-slate-500 font-mono text-sm">Loading tactical map...</span>
    </div>
  ),
});

export default function SituationalAwarenessPage() {
  const getActiveState = useGameStore((s) => s.getActiveState);
  const state = getActiveState();

  const blueNaval = state.navalAssets.filter((a) => a.side === "blue");
  const redNaval = state.navalAssets.filter((a) => a.side === "red");
  const blueGround = state.groundUnits.filter((u) => u.side === "blue");
  const blueDepots = state.depots.filter((d) => d.side === "blue");

  const blueReadiness = calculateFleetReadiness(blueNaval);
  const redReadiness = calculateFleetReadiness(redNaval);
  const groundEff = calculateForceEffectiveness(blueGround);
  const supplyStatus = calculateOverallSupplyStatus(blueDepots);

  return (
    <div className="h-full flex">
      {/* Map — left 65% */}
      <div className="flex-1 relative">
        <TacticalMap className="h-full" />
      </div>

      {/* Sidebar — right 35% */}
      <div className="w-[380px] xl:w-[420px] border-l border-navy-600 bg-navy-900 overflow-y-auto flex flex-col">
        <div className="flex-1 p-4 space-y-4 overflow-y-auto">
          <SituationBrief />
          <ForceComposition />
        </div>

        {/* Bottom Metrics Bar */}
        <div className="border-t border-navy-600 bg-navy-900/80 p-3">
          <div className="grid grid-cols-4 gap-2 text-center">
            <MetricBox
              label="Blue Readiness"
              value={`${Math.round(blueReadiness * 100)}%`}
              color="cyan"
            />
            <MetricBox
              label="Red Readiness"
              value={`${Math.round(redReadiness * 100)}%`}
              color="red"
            />
            <MetricBox
              label="Ground Eff."
              value={`${Math.round(groundEff * 100)}%`}
              color="cyan"
            />
            <MetricBox
              label="Supply Status"
              value={`${Math.round(supplyStatus * 100)}%`}
              color={supplyStatus > 0.5 ? "emerald" : "amber"}
            />
          </div>

          <div className="mt-3">
            <Link href="/demo/decisions">
              <Button size="lg" className="w-full">
                Continue to Decisions
                <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricBox({
  label,
  value,
  color,
}: {
  label: string;
  value: string;
  color: string;
}) {
  const colorMap: Record<string, string> = {
    cyan: "text-cyan-400",
    red: "text-red-400",
    emerald: "text-emerald-400",
    amber: "text-amber-400",
  };

  return (
    <div className="bg-navy-800/50 rounded px-2 py-2">
      <div className={`text-lg font-bold font-mono ${colorMap[color]}`}>
        {value}
      </div>
      <div className="text-[9px] text-slate-500 uppercase">{label}</div>
    </div>
  );
}
