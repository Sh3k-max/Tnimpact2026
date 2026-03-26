import React from "react";

export default function Header({ done, coverage, onLoadDemo }) {
  return (
    <header className="glass border-b border-gray-200/60 sticky top-0 z-40">
      <div className="h-14 flex items-center justify-between px-6">
        {/* Left — Breadcrumb */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-gray-800">AI Test Generator</span>
            <span className="text-gray-300">/</span>
            <span className="text-sm text-gray-400 font-medium">Workspace</span>
          </div>
          <span className="text-[9px] font-semibold text-accent-600 bg-accent-50 px-2 py-0.5 rounded-full border border-accent-100">
            v2.0
          </span>
        </div>

        {/* Right — Actions */}
        <div className="flex items-center gap-2.5">
          {done && (
            <div className="flex items-center gap-2 bg-gradient-to-r from-accent-50 to-blue-50 border border-accent-200 text-accent-700 text-xs px-3.5 py-1.5 rounded-full font-semibold" style={{ animation: 'pulseGlow 3s ease infinite' }}>
              <span className="w-2 h-2 rounded-full bg-mint-500 inline-block" />
              {coverage}% Coverage
            </div>
          )}

          <div className="flex items-center gap-1">
            <button className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-all">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
            </button>
            <button className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-all relative">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" /></svg>
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500 border-2 border-white" />
            </button>
          </div>

          <div className="w-px h-6 bg-gray-200 mx-0.5" />

          <button
            onClick={onLoadDemo}
            className="flex items-center gap-1.5 text-gray-600 hover:text-accent-600 text-sm font-medium px-3 py-1.5 rounded-lg hover:bg-accent-50 transition-all"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3" /></svg>
            Demo
          </button>

          <button
            onClick={onLoadDemo}
            className="bg-gradient-to-r from-accent-600 to-accent-700 hover:from-accent-700 hover:to-accent-800 text-white text-sm font-semibold px-5 py-2 rounded-lg transition-all active:scale-95 shadow-md hover:shadow-glow"
          >
            Generate
          </button>
        </div>
      </div>
    </header>
  );
}
