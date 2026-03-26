import React from "react";
import { useCountUp } from "../hooks/useCountUp";

export default function Ring({ label, pct, color, active }) {
  const R = 28, C = 2 * Math.PI * R;
  const val = useCountUp(pct, active);
  const offset = C - (val / 100) * C;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative">
        <svg width="68" height="68" viewBox="0 0 68 68">
          <circle cx="34" cy="34" r={R} fill="none" stroke="#f0f2f5" strokeWidth="5" />
          <circle cx="34" cy="34" r={R} fill="none" stroke={color} strokeWidth="5"
            strokeDasharray={C} strokeDashoffset={offset}
            strokeLinecap="round" transform="rotate(-90 34 34)"
            style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(0.23, 1, 0.32, 1)" }} />
          <text x="34" y="39" textAnchor="middle" fill={color} fontSize="12" fontWeight="800"
            fontFamily="'Inter', sans-serif">{pct}%</text>
        </svg>
      </div>
      <span className="text-[11px] text-gray-400 font-semibold text-center">{label}</span>
    </div>
  );
}
