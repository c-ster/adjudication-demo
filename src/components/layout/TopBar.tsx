"use client";

import { SCENARIO_NAME } from "@/lib/constants";

export default function TopBar() {
  return (
    <header className="h-14 bg-navy-900 border-b border-navy-600 flex items-center justify-between px-4 shrink-0">
      {/* NPSF Logo */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-cyan-600 flex items-center justify-center text-xs font-bold text-white">
            NPS
          </div>
          <span className="text-xs font-medium text-slate-400 hidden sm:block">
            Naval Postgraduate School Foundation
          </span>
        </div>
      </div>

      {/* Scenario Name */}
      <div className="text-center">
        <h1 className="text-sm font-semibold text-slate-100 tracking-wide uppercase">
          {SCENARIO_NAME}
        </h1>
        <p className="text-[10px] text-slate-500 font-mono">
          ADJUDICATION WAR GAMING SYSTEM
        </p>
      </div>

      {/* Scenario Clock */}
      <div className="text-right">
        <div className="text-xs font-mono text-cyan-400">
          TURN 3 — DAY 2
        </div>
        <div className="text-[10px] font-mono text-slate-500">
          0847Z 15 APR 2026
        </div>
      </div>
    </header>
  );
}
