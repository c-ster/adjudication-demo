"use client";

import { COLORS } from "@/lib/constants";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  ResponsiveContainer,
  Legend,
} from "recharts";

interface EffectivenessRadarProps {
  blue: {
    firepower: number;
    mobility: number;
    supply: number;
    morale: number;
    readiness: number;
  };
  red: {
    firepower: number;
    mobility: number;
    supply: number;
    morale: number;
    readiness: number;
  };
}

export default function EffectivenessRadar({ blue, red }: EffectivenessRadarProps) {
  const data = [
    { axis: "Firepower", blue: blue.firepower, red: red.firepower },
    { axis: "Mobility", blue: blue.mobility, red: red.mobility },
    { axis: "Supply", blue: blue.supply, red: red.supply },
    { axis: "Morale", blue: blue.morale, red: red.morale },
    { axis: "Readiness", blue: blue.readiness, red: red.readiness },
  ];

  return (
    <div>
      <div className="text-[10px] font-mono text-slate-500 uppercase mb-2">
        Force Effectiveness Comparison
      </div>
      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={data} cx="50%" cy="50%" outerRadius="70%">
            <PolarGrid stroke="#1e2d56" />
            <PolarAngleAxis
              dataKey="axis"
              tick={{ fill: "#94a3b8", fontSize: 10, fontFamily: "monospace" }}
            />
            <Radar
              name="Blue"
              dataKey="blue"
              stroke={COLORS.force.blue}
              fill={COLORS.force.blue}
              fillOpacity={0.2}
              strokeWidth={2}
            />
            <Radar
              name="Red"
              dataKey="red"
              stroke={COLORS.force.red}
              fill={COLORS.force.red}
              fillOpacity={0.15}
              strokeWidth={2}
            />
            <Legend
              wrapperStyle={{ fontSize: 10, fontFamily: "monospace" }}
              iconSize={8}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
