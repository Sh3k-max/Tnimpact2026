import React from "react";
import { marked } from "marked";
import Badge from "../components/Badge";
import Ring from "../components/Ring";
import { useCountUp } from "../hooks/useCountUp";
import { COVERAGE, STRATEGY, TEST_CASES } from "../data/constants";
import { ClipboardList, Zap, Target, Shield } from "lucide-react";

const KPIS = [
  { label: "Total Tests",    target: 12, icon: <ClipboardList size={16} />, gradient: "from-accent-500 to-accent-600" },
  { label: "Automated",      target: 12, icon: <Zap size={16} />,           gradient: "from-violet-500 to-purple-600" },
  { label: "Edge Cases",     target: 4,  icon: <Target size={16} />,        gradient: "from-amber-400 to-orange-500"  },
  { label: "Security Tests", target: 3,  icon: <Shield size={16} />,        gradient: "from-red-400 to-rose-500"      },
];

function KpiCard({ label, target, icon, gradient, active }) {
  const val = useCountUp(target, active);
  return (
    <div className="relative overflow-hidden bg-white/80 backdrop-blur-sm border border-gray-200/60 rounded-xl p-5 hover-lift group">
      <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${gradient} opacity-[0.06] rounded-bl-[40px] group-hover:opacity-[0.12] transition-opacity`} />
      <div className="flex items-center justify-between mb-3">
        <span className="text-lg">{icon}</span>
        <svg width="28" height="16" viewBox="0 0 28 16" fill="none">
          <polyline points="1 12 8 6 14 9 20 3 27 7" stroke="#5c7cfa" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.4" />
        </svg>
      </div>
      <div className="text-3xl font-extrabold text-gray-800 tracking-tight">{val}</div>
      <div className="text-xs text-gray-400 mt-1 font-bold uppercase tracking-widest">{label}</div>
    </div>
  );
}

export default function OverviewTab({ active, results }) {
  return (
    <div className="space-y-5 animate-in fade-in duration-500">

      {/* KPIs */}
      <div className="grid grid-cols-4 gap-3">
        {KPIS.map((k) => (
          <KpiCard key={k.label} {...k} target={results ? (k.label === "Total Tests" || k.label === "Automated" ? 12 : k.label === "Edge Cases" ? 4 : 3) : k.target} active={active} />
        ))}
      </div>

      {/* Coverage + Script */}
      <div className="grid grid-cols-2 gap-4 h-full">
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/60 rounded-xl p-5 hover-lift h-full flex flex-col">
          <div className="flex items-center gap-2 text-xs font-bold text-gray-700 mb-4 uppercase tracking-widest">
            <div className="w-2 h-4 bg-accent-500 rounded-full" />
            Coverage Analysis
          </div>
          <div className="flex justify-around mb-6 py-2">
            {COVERAGE.map((r) => <Ring key={r.label} {...r} active={active} />)}
          </div>
          <div className="mt-auto bg-amber-50/50 border border-amber-100/50 rounded-xl p-4">
            <div className="text-amber-700 text-[10px] font-bold mb-2 flex items-center gap-1.5 uppercase tracking-widest">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /></svg>
              Missing Coverage
            </div>
            {["Network failure scenarios", "Session timeout edge cases", "Invalid token handling"].map((m) => (
              <div key={m} className="text-[11px] text-amber-800/60 flex items-center gap-2 mb-1 fontWeight-medium">
                <span className="w-1 h-1 rounded-full bg-amber-400" />{m}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/60 rounded-xl p-5 hover-lift flex flex-col">
          <div className="flex items-center gap-2 text-xs font-bold text-gray-700 mb-4 uppercase tracking-widest">
             <div className="w-2 h-4 bg-emerald-500 rounded-full" />
            Generated Automation Script
          </div>
          <div className="flex-1 min-h-[200px]">
            {results?.script ? (
              <div className="relative h-full">
                <pre className="absolute inset-0 bg-[#0f172a] text-accent-300 p-4 rounded-xl text-[10px] font-mono overflow-auto border border-white/5 scrollbar-thin scrollbar-thumb-white/10">
                  <code>{results.script}</code>
                </pre>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-gray-400 border-2 border-dashed border-gray-100 rounded-xl bg-gray-50/30">
                <Zap size={24} className="mb-2 opacity-20" />
                <p className="text-xs font-medium">Script will appear here after generation</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Test cases table */}
      <div className="bg-white/80 backdrop-blur-sm border border-gray-200/60 rounded-xl p-6 hover-lift max-h-[400px] overflow-auto">
        <div className="text-xs font-bold text-gray-700 mb-4 uppercase tracking-widest flex items-center gap-2">
          <div className="w-2 h-4 bg-indigo-500 rounded-full" />
          Generated Test Cases
        </div>
        {results?.test_cases ? (
          <div className="prose prose-sm max-w-none text-gray-600 prose-headings:text-gray-800 prose-strong:text-gray-700" 
               dangerouslySetInnerHTML={{ __html: marked.parse(results.test_cases) }} />
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                {["ID", "Test Name", "Type", "Priority"].map((h) => (
                  <th key={h} className="text-left pb-2.5 text-[9px] text-gray-400 font-black uppercase tracking-widest pr-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {TEST_CASES.map((tc) => (
                <tr key={tc.id} className="border-b border-gray-50 hover:bg-accent-50/30 transition-colors">
                  <td className="py-2.5 pr-4 text-accent-600 font-mono font-bold text-xs">{tc.id}</td>
                  <td className="py-2.5 pr-4 text-gray-700 font-medium">{tc.name}</td>
                  <td className="py-2.5 pr-4 text-gray-400 text-[10px] font-bold uppercase tracking-tight">{tc.type}</td>
                  <td className="py-2.5 pr-4"><Badge level={tc.pri} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
