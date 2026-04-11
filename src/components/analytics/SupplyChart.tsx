"use client";

import { COLORS } from "@/lib/constants";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Cell,
} from "recharts";

interface SupplyChartProps {
  levels: {
    ammunition: number;
    fuel: number;
    food: number;
    water: number;
    medical: number;
  };
  label?: string;
}

export default function SupplyChart({ levels, label = "Forward Depot Supply" }: SupplyChartProps) {
  const data = [
    { name: "Ammo", value: levels.ammunition },
    { name: "Fuel", value: levels.fuel },
    { name: "Food", value: levels.food },
    { name: "Water", value: levels.water },
    { name: "Med", value: levels.medical },
  ];

  return (
    <div>
      <div className="text-[10px] font-mono text-slate-500 uppercase mb-2">
        {label}
      </div>
      <div className="h-28">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 5, left: 5, bottom: 0 }}>
            <XAxis
              dataKey="name"
              tick={{ fill: "#94a3b8", fontSize: 10, fontFamily: "monospace" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              domain={[0, 1]}
              hide
            />
            <Bar dataKey="value" radius={[3, 3, 0, 0]} barSize={20}>
              {data.map((entry, index) => (
                <Cell
                  key={index}
                  fill={
                    entry.value > 0.6
                      ? "#22c55e"
                      : entry.value > 0.3
                      ? COLORS.accent.gold
                      : COLORS.force.red
                  }
                  opacity={0.85}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="flex justify-between px-1 mt-0.5">
        {data.map((d) => (
          <span
            key={d.name}
            className="text-[10px] font-mono"
            style={{
              color:
                d.value > 0.6
                  ? "#22c55e"
                  : d.value > 0.3
                  ? COLORS.accent.gold
                  : COLORS.force.red,
            }}
          >
            {Math.round(d.value * 100)}%
          </span>
        ))}
      </div>
    </div>
  );
}
