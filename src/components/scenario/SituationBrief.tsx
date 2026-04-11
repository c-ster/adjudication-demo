"use client";

import { SCENARIO_BRIEF, SCENARIO_ENVIRONMENT } from "@/data/geography";
import Badge from "@/components/ui/Badge";

export default function SituationBrief() {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-semibold text-tech-cyan uppercase tracking-wide mb-2">
          Situation Brief
        </h3>
        <p className="text-sm text-slate-300 leading-relaxed">
          {SCENARIO_BRIEF.overview}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-navy-900/50 rounded-lg p-3 border border-tech-cyan/20">
          <div className="text-[10px] font-mono text-tech-cyan uppercase mb-1">
            Blue Objective
          </div>
          <p className="text-xs text-slate-300">{SCENARIO_BRIEF.blueObjective}</p>
        </div>
        <div className="bg-navy-900/50 rounded-lg p-3 border border-red-500/20">
          <div className="text-[10px] font-mono text-red-400 uppercase mb-1">
            Red Objective
          </div>
          <p className="text-xs text-slate-300">{SCENARIO_BRIEF.redObjective}</p>
        </div>
      </div>

      <div>
        <div className="text-[10px] font-mono text-amber-400 uppercase mb-2">
          Key Developments
        </div>
        <ul className="space-y-1.5">
          {SCENARIO_BRIEF.keyDevelopments.map((item, i) => (
            <li key={i} className="flex gap-2 text-xs text-slate-400">
              <span className="text-amber-500 shrink-0">&#9654;</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-navy-900/50 rounded-lg p-3 border border-navy-600">
        <div className="text-[10px] font-mono text-slate-500 uppercase mb-2">
          Environment
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
          <div className="text-slate-500">Weather</div>
          <div className="text-slate-300">{SCENARIO_ENVIRONMENT.weather.general}</div>
          <div className="text-slate-500">Sea State</div>
          <div className="text-slate-300">{SCENARIO_ENVIRONMENT.weather.seaState}</div>
          <div className="text-slate-500">Visibility</div>
          <div className="text-slate-300">{SCENARIO_ENVIRONMENT.weather.visibility}</div>
          <div className="text-slate-500">Wind</div>
          <div className="text-slate-300">{SCENARIO_ENVIRONMENT.weather.wind}</div>
        </div>
      </div>
    </div>
  );
}
