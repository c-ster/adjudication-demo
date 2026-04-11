"use client";

import { COLORS } from "@/lib/constants";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Cell,
  LabelList,
} from "recharts";

interface ForceRatioChartProps {
  blueNaval: number;
  redNaval: number;
  blueGround: number;
  redGround: number;
}

export default function ForceRatioChart({
  blueNaval,
  redNaval,
  blueGround,
  redGround,
}: ForceRatioChartProps) {
  const data = [
    { name: "Naval", blue: blueNaval, red: redNaval },
    { name: "Ground", blue: blueGround, red: redGround },
  ];

  return (
    <div>
      <div className="text-[10px] font-mono text-slate-500 uppercase mb-2">
        Force Strength by Domain
      </div>
      <div className="h-32">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 0, right: 40, left: 10, bottom: 0 }}
            barGap={2}
          >
            <XAxis type="number" hide domain={[0, "auto"]} />
            <YAxis
              type="category"
              dataKey="name"
              tick={{ fill: "#94a3b8", fontSize: 11, fontFamily: "monospace" }}
              width={50}
              axisLine={false}
              tickLine={false}
            />
            <Bar dataKey="blue" fill={COLORS.force.blue} radius={[0, 3, 3, 0]} barSize={14}>
              <LabelList
                dataKey="blue"
                position="right"
                style={{ fill: COLORS.force.blue, fontSize: 11, fontFamily: "monospace" }}
              />
            </Bar>
            <Bar dataKey="red" fill={COLORS.force.red} radius={[0, 3, 3, 0]} barSize={14}>
              <LabelList
                dataKey="red"
                position="right"
                style={{ fill: COLORS.force.red, fontSize: 11, fontFamily: "monospace" }}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="flex justify-center gap-4 mt-1 text-[10px]">
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full" style={{ background: COLORS.force.blue }} />
          <span className="text-slate-400">Blue</span>
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full" style={{ background: COLORS.force.red }} />
          <span className="text-slate-400">Red</span>
        </span>
      </div>
    </div>
  );
}
