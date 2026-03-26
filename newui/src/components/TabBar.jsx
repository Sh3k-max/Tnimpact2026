import React from "react";
import { TABS } from "../data/constants";

export default function TabBar({ active, onChange }) {
  return (
    <div className="flex border-b border-gray-200/60 bg-white/80 backdrop-blur-sm rounded-t-xl overflow-hidden">
      {TABS.map((t) => (
        <button
          key={t.id}
          onClick={() => onChange(t.id)}
          className={`px-5 py-3 text-sm font-semibold border-b-2 transition-all
            ${active === t.id
              ? "border-accent-500 text-accent-700 bg-accent-50/50"
              : "border-transparent text-gray-400 hover:text-gray-600 hover:bg-gray-50/80"
            }`}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}
