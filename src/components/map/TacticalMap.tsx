"use client";

import dynamic from "next/dynamic";
import { COLORS } from "@/lib/constants";

const LeafletMap = dynamic(() => import("./LeafletMap"), {
  ssr: false,
  loading: () => (
    <div className="h-full bg-navy-950 flex items-center justify-center">
      <span className="text-slate-500 font-mono text-sm">Loading tactical map...</span>
    </div>
  ),
});

interface TacticalMapProps {
  className?: string;
  highlightUnitIds?: string[];
  onUnitClick?: (unitId: string) => void;
  flyToPosition?: { lat: number; lng: number } | null;
  flyToZoom?: number;
}

export default function TacticalMap({
  className = "",
  highlightUnitIds = [],
  onUnitClick,
}: TacticalMapProps) {
  return (
    <div className={`relative ${className}`} style={{ minHeight: "400px" }}>
      <LeafletMap
        highlightUnitIds={highlightUnitIds}
        onUnitClick={onUnitClick}
      />

      {/* Map Legend — NPSF branded */}
      <div className="absolute bottom-4 left-4 z-[1000] bg-navy-900/90 border border-navy-600 rounded-brand p-3 text-xs">
        <div className="font-semibold text-slate-300 mb-2">LEGEND</div>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full inline-block" style={{ backgroundColor: COLORS.force.blue }} />
            <span className="text-slate-400">Blue Force</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full inline-block" style={{ backgroundColor: COLORS.force.red }} />
            <span className="text-slate-400">Red Force</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full inline-block" style={{ backgroundColor: COLORS.accent.gold }} />
            <span className="text-slate-400">Supply Depot</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full border border-red-500/50 inline-block" style={{ background: "rgba(239,68,68,0.15)" }} />
            <span className="text-slate-400">Threat Zone</span>
          </div>
        </div>
      </div>
    </div>
  );
}
