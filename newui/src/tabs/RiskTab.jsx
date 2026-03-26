import React, { useState } from "react";
import Badge from "../components/Badge";
import { RISKS, PRIORITY_LIST, SEV } from "../data/constants";

export default function RiskTab() {
  const [open, setOpen] = useState(null);

  return (
    <div className="space-y-4">

      {/* Risk cards */}
      <div className="grid grid-cols-3 gap-3">
        {RISKS.map((r, i) => (
          <div key={i} onClick={() => setOpen(open === i ? null : i)}
            className={`bg-white border rounded-xl p-4 cursor-pointer transition-all hover-lift
              ${open === i ? "border-accent-400 ring-2 ring-accent-100 shadow-glow" : "border-gray-200/60 hover:border-accent-200"}`}>
            <div className="flex justify-between items-start mb-3">
              <span className="text-xl">{r.icon}</span>
              <Badge level={r.level} />
            </div>
            <div className="text-sm font-bold text-gray-700 mb-1">{r.name}</div>
            <div className="text-xs text-gray-400 leading-relaxed">{r.reason}</div>
            {open === i && (
              <div className="mt-3 pt-3 border-t border-gray-100 slide-up">
                <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-2">Recommended Tests</div>
                {r.tests.map((t) => (
                  <div key={t} className="flex items-center gap-2 text-xs text-gray-600 mb-1.5">
                    <span className="text-accent-500 font-bold">›</span>{t}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Prioritisation */}
      <div className="bg-white border border-gray-200/60 rounded-xl p-5 hover-lift">
        <div className="text-sm font-bold text-gray-700 mb-4">Test Prioritisation</div>
        <div className="space-y-3">
          {PRIORITY_LIST.map((p) => {
            const s = SEV[p.level];
            return (
              <div key={p.name} className="flex items-center gap-3">
                <span className={`w-2 h-2 rounded-full flex-shrink-0 ${s.dot}`} />
                <span className="text-sm text-gray-600 w-44 flex-shrink-0 font-medium">{p.name}</span>
                <div className="flex-1 h-2 rounded-full bg-gray-100 overflow-hidden">
                  <div className={`h-full rounded-full ${s.bar} transition-all duration-1000`} style={{ width: `${p.pct}%` }} />
                </div>
                <Badge level={p.level} />
              </div>
            );
          })}
        </div>
      </div>

      {/* Change impact */}
      <div className="bg-white border border-gray-200/60 rounded-xl p-5 hover-lift">
        <div className="text-sm font-bold text-gray-700 mb-3">Requirement Change Impact</div>
        <div className="bg-accent-50/80 border border-accent-100 rounded-lg p-4">
          <div className="text-accent-700 text-sm font-bold mb-3 flex items-center gap-2">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20V10" /><path d="M18 20V4" /><path d="M6 20v-4" /></svg>
            Change Detected: Password Policy
          </div>
          <div className="grid grid-cols-2 gap-4 mb-3">
            <div>
              <div className="text-xs text-gray-400 mb-1 font-semibold">Previous</div>
              <code className="bg-white border border-gray-200 text-gray-600 px-3 py-1.5 rounded-md text-xs block font-mono">min length: 8 characters</code>
            </div>
            <div>
              <div className="text-xs text-gray-400 mb-1 font-semibold">Updated</div>
              <code className="bg-white border border-accent-200 text-accent-600 px-3 py-1.5 rounded-md text-xs block font-mono">min length: 10 characters</code>
            </div>
          </div>
          <div className="flex gap-6 text-sm">
            <span className="text-amber-600 font-bold">4 tests affected</span>
            <span className="text-accent-600 font-bold">2 new tests needed</span>
          </div>
        </div>
      </div>

    </div>
  );
}
