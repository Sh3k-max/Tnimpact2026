import React from "react";
import {
  FileText, Shield, Layers, Scissors, Zap, Play,
  Search, ClipboardList, Rocket
} from "lucide-react";

const FEATURES = [
  {
    icon: <FileText size={18} className="text-accent-500" />,
    title: "Smart Parsing",
    desc: "AI extracts entities, rules, constraints, and validation patterns from natural language requirements.",
    color: "#5c7cfa",
  },
  {
    icon: <Shield size={18} className="text-red-400" />,
    title: "Security Scanning",
    desc: "Automatically discovers SQL injection, XSS, CSRF, and authentication vulnerabilities.",
    color: "#ef4444",
  },
  {
    icon: <Layers size={18} className="text-emerald-500" />,
    title: "Edge Cases",
    desc: "Finds boundary values, Unicode edge cases, overflow conditions, and race scenarios.",
    color: "#20c997",
  },
  {
    icon: <Scissors size={18} className="text-purple-500" />,
    title: "Workflow Pipeline",
    desc: "Visualize the full generation pipeline from input to automation scripts and reports.",
    color: "#8b5cf6",
  },
];

const STATS = [
  { value: "78+", label: "Tests per run", color: "#5c7cfa" },
  { value: "91%", label: "Avg coverage", color: "#20c997" },
  { value: "5s", label: "Generation time", color: "#f59e0b" },
  { value: "4", label: "Export formats", color: "#8b5cf6" },
];

const STEPS = [
  { num: "01", label: "Paste your software requirements", icon: <ClipboardList size={18} className="text-accent-500" /> },
  { num: "02", label: "Click Generate — AI does the rest", icon: <Zap size={18} className="text-amber-500" /> },
  { num: "03", label: "Review test cases, coverage & risks", icon: <Search size={18} className="text-emerald-500" /> },
  { num: "04", label: "Export to Playwright, Cypress & more", icon: <Rocket size={18} className="text-violet-500" /> },
];

export default function WelcomePanel({ onLoadDemo }) {
  return (
    <div className="flex-1 min-w-0 fade-up">
      {/* Hero */}
      <div className="relative bg-gradient-to-br from-navy-900 via-navy-800 to-accent-900 rounded-2xl p-8 mb-5 overflow-hidden">
        {/* Animated background circles */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent-500 rounded-full opacity-[0.07] -translate-y-1/2 translate-x-1/4" style={{ animation: 'float 6s ease-in-out infinite' }} />
        <div className="absolute bottom-0 left-1/3 w-48 h-48 bg-mint-500 rounded-full opacity-[0.05]" style={{ animation: 'float 8s ease-in-out infinite reverse' }} />
        <div className="absolute top-1/2 right-1/4 w-32 h-32 bg-purple-500 rounded-full opacity-[0.06]" style={{ animation: 'float 5s ease-in-out infinite' }} />

        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-400 to-accent-600 flex items-center justify-center shadow-glow">
              <Zap size={16} className="text-white" />
            </div>
            <span className="text-[10px] font-bold text-accent-300 bg-accent-500/20 px-2.5 py-0.5 rounded-full tracking-wider uppercase">AI-Powered</span>
          </div>

          <h2 className="text-2xl font-extrabold text-white mb-2 leading-tight">
            Generate Tests in <span className="gradient-text">Seconds</span>
          </h2>
          <p className="text-sm text-gray-400 max-w-md leading-relaxed mb-5">
            Paste your software requirements and watch AI generate comprehensive test cases,
            edge cases, security scans, and automation scripts — all in one click.
          </p>

          <div className="flex items-center gap-3">
            <button
              onClick={onLoadDemo}
              className="bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-700 text-white text-sm font-bold px-6 py-2.5 rounded-lg transition-all active:scale-[0.97] shadow-glow hover:shadow-glow-lg flex items-center gap-2"
            >
              <Play size={14} className="text-white" />
              Try Demo
            </button>
            <span className="text-xs text-gray-500">or paste requirements on the left</span>
          </div>
        </div>

        {/* Mini floating nodes illustration */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:flex items-center gap-3 opacity-30">
          <div className="w-14 h-10 bg-white/10 rounded-lg border border-white/20 flex items-center justify-center text-white/60 text-[10px] font-bold backdrop-blur-sm">Parse</div>
          <div className="w-6 h-px bg-white/20" />
          <div className="flex flex-col gap-2">
            <div className="w-14 h-8 bg-white/10 rounded-lg border border-white/20 flex items-center justify-center text-white/60 text-[9px] font-bold backdrop-blur-sm">Tests</div>
            <div className="w-14 h-8 bg-white/10 rounded-lg border border-white/20 flex items-center justify-center text-white/60 text-[9px] font-bold backdrop-blur-sm">Scan</div>
          </div>
          <div className="w-6 h-px bg-white/20" />
          <div className="w-14 h-10 bg-white/10 rounded-lg border border-white/20 flex items-center justify-center text-white/60 text-[10px] font-bold backdrop-blur-sm">Report</div>
        </div>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-4 gap-3 mb-5">
        {STATS.map((s) => (
          <div key={s.label} className="bg-white/80 backdrop-blur-sm border border-gray-200/60 rounded-xl p-4 text-center hover-lift">
            <div className="text-2xl font-extrabold" style={{ color: s.color }}>{s.value}</div>
            <div className="text-[10px] text-gray-400 font-semibold mt-1 uppercase tracking-wider">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Features grid */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        {FEATURES.map((f) => (
          <div key={f.title} className="bg-white/80 backdrop-blur-sm border border-gray-200/60 rounded-xl p-4 hover-lift group">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform"
                style={{ background: `${f.color}08` }}>
                {f.icon}
              </div>
              <div>
                <div className="text-sm font-bold text-gray-700 mb-1">{f.title}</div>
                <div className="text-xs text-gray-400 leading-relaxed">{f.desc}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* How it works */}
      <div className="bg-white/80 backdrop-blur-sm border border-gray-200/60 rounded-xl p-5">
        <div className="text-sm font-bold text-gray-700 mb-4 flex items-center gap-2">
          <Rocket size={16} className="text-accent-500" /> How It Works
        </div>
        <div className="grid grid-cols-4 gap-4">
          {STEPS.map((s, i) => (
            <div key={s.num} className="relative">
              <div className="flex items-center gap-2 mb-2">
                {s.icon}
                <span className="text-[10px] font-extrabold text-accent-300 bg-accent-50 px-2 py-0.5 rounded-full">Step {s.num}</span>
              </div>
              <div className="text-xs text-gray-500 leading-relaxed font-medium">{s.label}</div>
              {i < STEPS.length - 1 && (
                <div className="absolute top-4 -right-2 text-gray-200 hidden md:block">→</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
