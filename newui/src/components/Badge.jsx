import React from "react";
import { SEV } from "../data/constants";

export default function Badge({ level }) {
  const s = SEV[level] || SEV.Low;
  return (
    <span className={`inline-flex text-[10px] font-bold px-2 py-0.5 rounded-md border ${s.bg} ${s.text} ${s.border}`}>
      {level}
    </span>
  );
}
