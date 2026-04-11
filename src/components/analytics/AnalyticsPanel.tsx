"use client";

import { useGameStore } from "@/store/gameStore";
import { calculateFleetReadiness } from "@/engine/maritime";
import { calculateForceEffectiveness, calculateUnitEffectiveness } from "@/engine/ground";
import { calculateOverallSupplyStatus } from "@/engine/logistics";
import ReadinessGauge from "./ReadinessGauge";
import ForceRatioChart from "./ForceRatioChart";
import SupplyChart from "./SupplyChart";
import EffectivenessRadar from "./EffectivenessRadar";
import { COLORS } from "@/lib/constants";

export default function AnalyticsPanel() {
  const getActiveState = useGameStore((s) => s.getActiveState);
  const state = getActiveState();

  const blueNaval = state.navalAssets.filter((a) => a.side === "blue");
  const redNaval = state.navalAssets.filter((a) => a.side === "red");
  const blueGround = state.groundUnits.filter((u) => u.side === "blue");
  const redGround = state.groundUnits.filter((u) => u.side === "red");
  const blueDepots = state.depots.filter((d) => d.side === "blue");

  const blueNavalReadiness = calculateFleetReadiness(blueNaval);
  const redNavalReadiness = calculateFleetReadiness(redNaval);
  const blueGroundEff = calculateForceEffectiveness(blueGround);
  const redGroundEff = calculateForceEffectiveness(redGround);
  const supplyStatus = calculateOverallSupplyStatus(blueDepots);

  // Forward depot levels for supply chart
  const forwardDepot = blueDepots.find((d) => d.id === "sd-1");
  const supplyLevels = forwardDepot?.levels ?? {
    ammunition: 0, fuel: 0, food: 0, water: 0, medical: 0,
  };

  // Effectiveness radar data
  const blueRadar = {
    firepower: avg(blueNaval.map((a) => 1 - a.weaponsDamage)),
    mobility: avg(blueNaval.map((a) => 1 - a.propulsionDamage)),
    supply: supplyStatus,
    morale: avg(blueGround.map((u) => u.morale)),
    readiness: blueNavalReadiness,
  };

  const redRadar = {
    firepower: avg(redNaval.map((a) => 1 - a.weaponsDamage)),
    mobility: avg(redNaval.map((a) => 1 - a.propulsionDamage)),
    supply: 0.88, // Red supply is off-screen, use static approximation
    morale: avg(redGround.map((u) => u.morale)),
    readiness: redNavalReadiness,
  };

  return (
    <div className="space-y-5">
      {/* Readiness Gauges Row */}
      <div>
        <div className="text-[10px] font-mono text-slate-500 uppercase mb-3">
          Fleet Readiness
        </div>
        <div className="flex justify-around">
          <ReadinessGauge
            value={blueNavalReadiness}
            label="Blue Fleet"
            size={90}
            color={COLORS.force.blue}
          />
          <ReadinessGauge
            value={redNavalReadiness}
            label="Red Fleet"
            size={90}
            color={COLORS.force.red}
          />
          <ReadinessGauge
            value={blueGroundEff}
            label="Blue Ground"
            size={90}
            color={COLORS.force.blue}
          />
        </div>
      </div>

      {/* Force Ratio */}
      <ForceRatioChart
        blueNaval={blueNaval.filter((a) => a.status !== "destroyed").length}
        redNaval={redNaval.filter((a) => a.status !== "destroyed").length}
        blueGround={blueGround.length}
        redGround={redGround.length}
      />

      {/* Supply Levels */}
      <SupplyChart levels={supplyLevels} label="Fwd Depot Thitu — Supply Levels" />

      {/* Effectiveness Radar */}
      <EffectivenessRadar blue={blueRadar} red={redRadar} />
    </div>
  );
}

function avg(values: number[]): number {
  if (values.length === 0) return 0;
  return values.reduce((a, b) => a + b, 0) / values.length;
}
