import React from "react";
import Badge from "../components/Badge";
import { EDGES } from "../data/constants";

export default function EdgeCasesTab() {
  return (
    <div className="space-y-4">

      {/* Info bar */}
      <div className="bg-gradient-to-r from-accent-50 to-violet-50 border border-accent-100 rounded-xl p-4 flex items-start gap-3">
        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-accent-500 to-accent-600 flex items-center justify-center flex-shrink-0 shadow-sm">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M12 2a8 8 0 0 1 8 8c0 3.36-2.07 6.23-5 7.42V19a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-1.58C5.07 16.23 3 13.36 3 10a8 8 0 0 1 8-8z" /></svg>
        </div>
        <div>
          <div className="text-sm font-bold text-accent-700">AI Edge Case Discovery</div>
          <div className="text-xs text-gray-500 mt-0.5">
            Scanned for security vulnerabilities, boundary violations, and unusual scenarios most tools miss.
          </div>
        </div>
      </div>

      {/* Edge case cards */}
      <div className="grid grid-cols-2 gap-3">
        {EDGES.map((e, i) => {
          const borderColor = e.sev === "Critical" ? "#ef4444" : e.sev === "High" ? "#f59e0b" : "#eab308";
          return (
            <div key={i} className="bg-white border border-gray-200/60 rounded-xl p-4 border-l-4 hover-lift"
              style={{ borderLeftColor: borderColor }}>
              <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] bg-gray-50 text-gray-500 px-2 py-0.5 rounded-md font-bold uppercase tracking-wider">{e.type}</span>
                <Badge level={e.sev} />
              </div>
              <div className="text-sm font-medium text-gray-700 mb-3 leading-snug">{e.label}</div>
              <button className="w-full text-xs border border-gray-200/80 hover:border-accent-300 hover:text-accent-600 hover:bg-accent-50 text-gray-400 py-2 rounded-lg transition-all font-semibold">
                + Add to Test Suite
              </button>
            </div>
          );
        })}
      </div>

      {/* Self-healing */}
      <div className="bg-white border border-gray-200/60 rounded-xl p-5 hover-lift">
        <div className="text-sm font-bold text-gray-700 mb-3">Self-Healing Automation</div>
        <div className="bg-red-50/80 border border-red-100 rounded-lg p-4">
          <div className="text-red-600 text-sm font-bold mb-3 flex items-center gap-2">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><line x1="15" y1="9" x2="9" y2="15" /><line x1="9" y1="9" x2="15" y2="15" /></svg>
            Broken Locator Detected
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm mb-4">
            <div className="flex items-center gap-2">
              <span className="text-gray-400 text-xs">Old:</span>
              <code className="bg-white border border-red-200 text-red-500 px-2.5 py-1 rounded-md text-xs font-mono">#login-btn</code>
            </div>
            <span className="text-gray-300">→</span>
            <div className="flex items-center gap-2">
              <span className="text-gray-400 text-xs">Suggested:</span>
              <code className="bg-white border border-emerald-200 text-emerald-600 px-2.5 py-1 rounded-md text-xs font-mono">#signin-btn</code>
            </div>
            <span className="ml-auto text-emerald-600 text-xs font-bold bg-emerald-50 px-2.5 py-0.5 rounded-full">92% confidence</span>
          </div>
          <button className="bg-gradient-to-r from-accent-600 to-accent-700 hover:from-accent-700 hover:to-accent-800 text-white text-sm font-semibold px-5 py-2 rounded-lg transition-all active:scale-[0.97] shadow-md hover:shadow-glow">
            Apply Fix
          </button>
        </div>
      </div>
    </div>
  );
}
