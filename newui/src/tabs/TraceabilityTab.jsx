import React from "react";
import { TRACEABILITY } from "../data/constants";

export default function TraceabilityTab() {
  return (
    <div className="grid grid-cols-2 gap-4">

      {/* Tree view */}
      <div className="bg-white border border-gray-200/60 rounded-xl p-5 hover-lift">
        <div className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-4">
          <div className="w-5 h-5 rounded-md bg-accent-50 flex items-center justify-center">
            <div className="w-2.5 h-2.5 rounded-full bg-accent-500" />
          </div>
          Requirement → Test Tree
        </div>
        <div className="space-y-5 text-sm">
          {TRACEABILITY.map((r, i) => (
            <div key={i}>
              <div className="flex items-center gap-2 text-accent-600 font-bold mb-2">
                <span className="text-base">{r.icon}</span> {r.req}
              </div>
              {r.scenarios.map((sc, j) => (
                <div key={j} className="ml-4 mb-2">
                  <div className="text-amber-500 text-xs mb-1.5 font-semibold flex items-center gap-1.5">
                    <div className="w-3 h-px bg-amber-300" />
                    {sc.name}
                  </div>
                  {sc.cases.map((tc, k) => (
                    <div key={k} className="ml-5 text-gray-400 text-xs mb-1 flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-gray-300" />
                      {tc}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Matrix */}
      <div className="bg-white border border-gray-200/60 rounded-xl p-5 hover-lift">
        <div className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-4">
          <div className="w-5 h-5 rounded-md bg-purple-50 flex items-center justify-center">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" strokeWidth="2.5"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg>
          </div>
          Coverage Matrix
        </div>
        <div className="space-y-3">
          {TRACEABILITY.map((r, i) => (
            <div key={i} className="border border-gray-100 rounded-lg p-3.5 hover:border-accent-200 transition-colors">
              <div className="flex justify-between items-center mb-2.5">
                <span className="text-sm font-bold text-accent-600 flex items-center gap-1.5">
                  <span className="text-base">{r.icon}</span> {r.req}
                </span>
                <span className="text-xs text-gray-400 font-semibold bg-gray-50 px-2 py-0.5 rounded-md">
                  {r.scenarios.reduce((a, s) => a + s.cases.length, 0)} tests
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {r.scenarios.flatMap((s) =>
                  s.cases.map((c) => (
                    <span key={c}
                      className="text-[10px] bg-accent-50 border border-accent-100 text-accent-600 px-2 py-0.5 rounded-md font-mono font-semibold">
                      {c.split(":")[0]}
                    </span>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
