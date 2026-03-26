import React from "react";
import { marked } from "marked";

export default function EvaluationTab({ evalScores, evalReport }) {
  if (!evalScores) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-gray-400">
        <div className="text-5xl mb-4 text-accent-200">📊</div>
        <p className="text-lg font-medium text-gray-500">No evaluation data available yet.</p>
        <p className="text-sm text-gray-400">Generate tests to trigger the AI quality pipeline.</p>
      </div>
    );
  }

  const scoreColor = (score) => {
    if (score >= 80) return "text-emerald-600";
    if (score >= 60) return "text-amber-600";
    return "text-red-600";
  };


  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Header Section */}
      <div className="flex justify-between items-end border-b border-gray-100 pb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 tracking-tight">AI Quality Pipeline</h2>
          <p className="text-gray-500 text-sm mt-1 font-medium">Groundedness, Coverage, and Accuracy analysis of generated assets.</p>
        </div>
        <div className="text-right">
          <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Overall Quality</div>
          <div className={`text-5xl font-black ${scoreColor(evalScores.overall)}`}>
            {evalScores.overall}<span className="text-2xl text-gray-300 font-medium">/100</span>
          </div>
        </div>
      </div>

      {/* Main Metrics Grid */}
      <div className="grid grid-cols-4 gap-4">
        <MetricGage label="Groundedness" value={evalScores.groundedness} max={5} color="#5c7cfa" icon="⚓" />
        <MetricGage label="Coverage" value={evalScores.coverage} max={5} color="#20c997" icon="🛡️" />
        <MetricGage label="Clarity" value={evalScores.clarity} max={5} color="#f59e0b" icon="✨" />
        <MetricGage label="Traceability" value={evalScores.traceability} max={100} color="#6366f1" icon="🔗" isPercent />
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Left Column: Detailed Logic */}
        <div className="col-span-2 space-y-6">
          <div className="bg-white/80 backdrop-blur-sm border border-gray-200/60 rounded-xl overflow-hidden shadow-sm hover-lift">
            <div className="bg-gray-50/50 px-5 py-3 border-b border-gray-100 flex items-center justify-between">
              <span className="text-xs font-bold text-gray-700 flex items-center gap-2">
                <span className="w-1.5 h-4 bg-accent-500 rounded-full"></span>
                DETAILED JUDGE ANALYSIS
              </span>
              <span className="text-[9px] bg-accent-50 text-accent-600 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">Live Evaluation</span>
            </div>
            <div className="p-6 prose prose-sm max-w-none text-gray-600 prose-headings:text-gray-800 prose-strong:text-gray-700 prose-a:text-accent-600 prose-code:text-accent-700 prose-code:bg-accent-50/50 prose-code:px-1 prose-code:rounded prose-code:before:content-none prose-code:after:content-none">
              {evalReport ? (
                <div dangerouslySetInnerHTML={{ __html: marked.parse(evalReport) }} />
              ) : (
                <p className="italic text-gray-400">Analysis summary being compiled...</p>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Health Checks */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-white rounded-xl p-6 shadow-xl relative overflow-hidden group">
            <div className="relative z-10 transition-transform duration-500 group-hover:scale-[1.02]">
              <h3 className="text-sm font-bold mb-4 flex items-center gap-2 uppercase tracking-widest text-gray-400">
                System Health
              </h3>
              <div className="space-y-4">
                <HealthItem label="Syntax Integrity" status={evalScores.syntax === "Pass" || evalScores.syntax === true} />
                <HealthItem label="Context Grounding" status={evalScores.groundedness > 3} />
                <HealthItem label="Boundary Coverage" status={evalScores.coverage > 3} />
                <HealthItem label="Script Executability" status={evalScores.syntax === "Pass" || evalScores.syntax === true} />
              </div>
            </div>
            {/* Decorative background element */}
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-accent-500/10 rounded-full blur-3xl group-hover:bg-accent-500/20 transition-all duration-700"></div>
          </div>

          <div className="bg-amber-50/50 border border-amber-200/50 rounded-xl p-5 backdrop-blur-sm">
            <h4 className="text-amber-800 font-bold text-xs mb-2 flex items-center gap-2">
              <span className="text-base">💡</span> AI SUGGESTION
            </h4>
            <p className="text-amber-700/80 text-[11px] leading-relaxed font-medium">
              {evalScores.overall < 70 
                ? "The score is lower than expected. Consider providing more UI context or detailed requirement documents to improve groundedness and coverage." 
                : "Excellent quality! The generated test suite is highly grounded and has a solid logical structure. The script is ready for deployment."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricGage({ label, value, max, color, icon, isPercent }) {
  const percent = isPercent ? value : (value / max) * 100;
  return (
    <div className="bg-white/80 backdrop-blur-sm border border-gray-200/60 rounded-xl p-5 shadow-sm hover-lift group">
      <div className="flex items-center justify-between mb-4">
        <span className="text-xl group-hover:scale-110 transition-transform">{icon}</span>
        <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{label}</span>
      </div>
      <div className="flex items-end gap-1 mb-2">
        <span className="text-3xl font-black text-gray-800 tracking-tight">{value}</span>
        {!isPercent && <span className="text-gray-300 font-bold mb-1.5 text-xs">/ {max}</span>}
        {isPercent && <span className="text-gray-400 font-bold mb-1.5 text-sm">%</span>}
      </div>
      <div className="w-full bg-gray-100/50 h-1.5 rounded-full overflow-hidden mb-1">
        <div 
          className="h-full rounded-full transition-all duration-1000 ease-out shadow-sm" 
          style={{ width: `${percent}%`, backgroundColor: color }}
        ></div>
      </div>
    </div>
  );
}

function HealthItem({ label, status }) {
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-white/5 last:border-0 hover:bg-white/5 px-1 rounded-sm transition-colors">
      <span className="text-xs font-medium text-gray-300">{label}</span>
      <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-tighter ${status ? "bg-emerald-500/20 text-emerald-400" : "bg-red-500/20 text-red-400"}`}>
        {status ? "Stable" : "Critical"}
      </span>
    </div>
  );
}
