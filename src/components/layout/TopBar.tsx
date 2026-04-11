"use client";

import Image from "next/image";
import { SCENARIO_NAME } from "@/lib/constants";

export default function TopBar() {
  return (
    <header className="h-14 bg-gradient-navy border-b border-navy-600 flex items-center justify-between px-4 shrink-0">
      {/* NPSF Logo — Extreme Horizontal Reversed for dark bg */}
      <div className="flex items-center">
        <Image
          src="/npsf-logo-exh-rev.png"
          alt="Naval Postgraduate School Foundation"
          width={200}
          height={40}
          className="h-9 w-auto"
          priority
        />
      </div>

      {/* Scenario Name */}
      <div className="text-center">
        <h1 className="text-sm font-semibold text-white tracking-wide uppercase">
          {SCENARIO_NAME}
        </h1>
        <p className="text-[10px] text-nps-gold font-mono tracking-wider">
          ADJUDICATION WAR GAMING SYSTEM
        </p>
      </div>

      {/* Scenario Clock */}
      <div className="text-right">
        <div className="text-xs font-mono text-tech-cyan">
          TURN 3 &mdash; DAY 2
        </div>
        <div className="text-[10px] font-mono text-slate-400">
          0847Z 15 APR 2026
        </div>
      </div>
    </header>
  );
}
