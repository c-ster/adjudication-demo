"use client";

import { useGameStore } from "@/store/gameStore";
import ProgressBar from "@/components/ui/ProgressBar";
import Badge from "@/components/ui/Badge";

export default function ForceComposition() {
  const getActiveState = useGameStore((s) => s.getActiveState);
  const state = getActiveState();

  const blueNaval = state.navalAssets.filter((a) => a.side === "blue");
  const redNaval = state.navalAssets.filter((a) => a.side === "red");
  const blueGround = state.groundUnits.filter((u) => u.side === "blue");
  const redGround = state.groundUnits.filter((u) => u.side === "red");

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-tech-cyan uppercase tracking-wide">
        Force Composition
      </h3>

      {/* Blue Forces */}
      <div>
        <div className="text-[10px] font-mono text-tech-cyan uppercase mb-2 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Blue Force — {blueNaval.length + blueGround.length} units
        </div>
        <div className="space-y-1.5">
          {blueNaval.map((a) => (
            <UnitRow
              key={a.id}
              name={a.name}
              type={a.className}
              readiness={a.readiness}
              status={a.status}
              side="blue"
            />
          ))}
          {blueGround.map((u) => (
            <UnitRow
              key={u.id}
              name={u.name}
              type={u.type}
              readiness={u.combatPower}
              status={u.status}
              side="blue"
            />
          ))}
        </div>
      </div>

      {/* Red Forces */}
      <div>
        <div className="text-[10px] font-mono text-red-400 uppercase mb-2 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-red-500" />
          Red Force — {redNaval.length + redGround.length} units
        </div>
        <div className="space-y-1.5">
          {redNaval.map((a) => (
            <UnitRow
              key={a.id}
              name={a.name}
              type={a.className}
              readiness={a.readiness}
              status={a.status}
              side="red"
            />
          ))}
          {redGround.map((u) => (
            <UnitRow
              key={u.id}
              name={u.name}
              type={u.type}
              readiness={u.combatPower}
              status={u.status}
              side="red"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function UnitRow({
  name,
  type,
  readiness,
  status,
  side,
}: {
  name: string;
  type: string;
  readiness: number;
  status: string;
  side: "blue" | "red";
}) {
  return (
    <div className="flex items-center gap-2 px-2 py-1.5 rounded bg-navy-900/40 hover:bg-navy-800/50 transition-colors">
      <span
        className="w-1.5 h-1.5 rounded-full shrink-0"
        style={{
          backgroundColor:
            status === "operational"
              ? "#22c55e"
              : status === "damaged"
              ? "#f59e0b"
              : status === "critical"
              ? "#ef4444"
              : "#6b7280",
        }}
      />
      <div className="flex-1 min-w-0">
        <div className="text-xs text-slate-200 truncate">{name}</div>
        <div className="text-[10px] text-slate-500 truncate">{type}</div>
      </div>
      <div className="w-16 shrink-0">
        <ProgressBar value={readiness} size="sm" showPercent={false} />
      </div>
    </div>
  );
}
