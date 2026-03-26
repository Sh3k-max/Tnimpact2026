import React, { useState } from "react";
import {
  FileText, Search, CheckCircle2, Shield, Zap,
  Link2, Theater, BarChart3, RefreshCw, Activity
} from "lucide-react";

/* ── Workflow node data ─────────────────────────────────── */
const WORKFLOW_NODES = [
  {
    id: "trigger",
    type: "trigger",
    label: "Requirement Input",
    icon: <FileText size={14} />,
    desc: "Parse requirements",
    x: 60,
    y: 40,
    color: "#5c7cfa",
    outputs: ["parse"],
  },
  {
    id: "parse",
    type: "process",
    label: "NLP Parser",
    icon: <Search size={14} />,
    desc: "Extract entities & rules",
    x: 280,
    y: 40,
    color: "#4263eb",
    outputs: ["functional", "security", "edge"],
  },
  {
    id: "functional",
    type: "process",
    label: "Functional Tests",
    icon: <CheckCircle2 size={14} />,
    desc: "Generate positive paths",
    x: 520,
    y: -30,
    color: "#5c7cfa",
    outputs: ["merge"],
  },
  {
    id: "security",
    type: "process",
    label: "Security Scanner",
    icon: <Shield size={14} />,
    desc: "SQL injection, XSS, CSRF",
    x: 520,
    y: 80,
    color: "#ef4444",
    outputs: ["merge"],
  },
  {
    id: "edge",
    type: "process",
    label: "Edge Case Discovery",
    icon: <Zap size={14} />,
    desc: "Boundary & unicode cases",
    x: 520,
    y: 190,
    color: "#f59e0b",
    outputs: ["merge"],
  },
  {
    id: "merge",
    type: "process",
    label: "Test Merger",
    icon: <Link2 size={14} />,
    desc: "Combine & deduplicate",
    x: 760,
    y: 80,
    color: "#364fc7",
    outputs: ["automation", "report"],
  },
  {
    id: "automation",
    type: "output",
    label: "Automation Scripts",
    icon: <Theater size={14} />,
    desc: "Playwright / Cypress",
    x: 1000,
    y: 20,
    color: "#20c997",
    outputs: [],
  },
  {
    id: "report",
    type: "output",
    label: "Test Report",
    icon: <BarChart3 size={14} />,
    desc: "Coverage analysis",
    x: 1000,
    y: 140,
    color: "#5c7cfa",
    outputs: [],
  },
];

/* ── Node positions map ───────────────────────────────── */
function getNodeMap(nodes) {
  const map = {};
  nodes.forEach((n) => { map[n.id] = n; });
  return map;
}

/* ── SVG connector line between two node positions ───── */
function ConnectorLine({ from, to, active }) {
  const NODE_W = 180;
  const NODE_H = 64;
  const x1 = from.x + NODE_W;
  const y1 = from.y + NODE_H / 2;
  const x2 = to.x;
  const y2 = to.y + NODE_H / 2;
  const midX = (x1 + x2) / 2;

  return (
    <path
      d={`M${x1},${y1} C${midX},${y1} ${midX},${y2} ${x2},${y2}`}
      fill="none"
      stroke={active ? "#5c7cfa" : "#d1d5db"}
      strokeWidth={active ? 2.5 : 1.5}
      strokeDasharray={active ? "none" : "6 4"}
      style={{ transition: "stroke 0.5s ease, stroke-width 0.3s ease" }}
    />
  );
}

/* ── Plus connector button ──────────────────────────── */
function PlusButton({ x, y }) {
  return (
    <g>
      <circle cx={x} cy={y} r={10} fill="white" stroke="#d1d5db" strokeWidth={1.5}
        className="cursor-pointer hover:stroke-[#5c7cfa] hover:fill-accent-50" style={{ transition: "all 0.2s" }} />
      <text x={x} y={y + 1} textAnchor="middle" dominantBaseline="middle"
        fill="#9ca3af" fontSize="14" fontWeight="700" className="pointer-events-none">+</text>
    </g>
  );
}

/* ── Workflow Node component ─────────────────────────── */
function WorkflowNode({ node, isActive, isComplete, onClick, selected }) {
  const typeColors = {
    trigger: { bg: "#f0f4ff", border: "#5c7cfa", badge: "Trigger" },
    process: { bg: "#f8f9fc", border: "#cbd5e1", badge: "Process" },
    output:  { bg: "#f0fdf4", border: "#20c997", badge: "Output" },
  };
  const tc = typeColors[node.type];

  return (
    <foreignObject x={node.x} y={node.y} width={180} height={72}>
      <div
        onClick={onClick}
        style={{
          borderColor: selected ? node.color : (isActive ? node.color : isComplete ? "#5c7cfa" : tc.border),
          borderWidth: selected ? 2 : 1.5,
          boxShadow: selected ? `0 0 0 3px ${node.color}22, 0 4px 12px rgba(0,0,0,0.08)` : isActive ? "0 2px 8px rgba(0,0,0,0.08)" : "0 1px 3px rgba(0,0,0,0.04)",
        }}
        className="bg-white rounded-lg border cursor-pointer hover:shadow-md transition-all h-full px-3 py-2.5 flex items-start gap-2.5"
      >
        <div
          className="w-8 h-8 rounded-md flex items-center justify-center text-sm flex-shrink-0 mt-0.5"
          style={{ background: isComplete || isActive ? `${node.color}15` : "#f3f4f6" }}
        >
          {isComplete ? <CheckCircle2 size={12} className="text-accent-500" /> : node.icon}
        </div>
        <div className="min-w-0">
          <div className="text-xs font-semibold text-gray-700 truncate">{node.label}</div>
          <div className="text-[10px] text-gray-400 mt-0.5 leading-tight">{node.desc}</div>
          {(isActive && !isComplete) && (
            <div className="flex items-center gap-1 mt-1">
              <div className="w-1.5 h-1.5 rounded-full bg-accent-500 animate-pulse" />
              <span className="text-[9px] text-accent-600 font-semibold">Running…</span>
            </div>
          )}
        </div>
        <div className="absolute top-1 right-1.5">
          <span className="text-[8px] font-medium px-1.5 py-0.5 rounded"
            style={{ background: `${node.color}10`, color: node.color }}>
            {tc.badge}
          </span>
        </div>
      </div>
    </foreignObject>
  );
}

/* ── Node detail panel (right side) ─────────────────── */
function NodeDetail({ node, onClose }) {
  if (!node) return null;

  const details = {
    trigger:    { tests: 0,  status: "Awaiting Input",  desc: "Receives and validates requirement documents. Supports plain text, markdown, and structured formats." },
    parse:      { tests: 0,  status: "NLP Processing",  desc: "Uses natural language processing to extract entities, business rules, constraints, and validation patterns." },
    functional: { tests: 25, status: "25 Tests Ready",  desc: "Generates positive and negative functional test cases including valid flows, error handling, and state transitions." },
    security:   { tests: 8,  status: "8 Tests Ready",   desc: "Scans for SQL injection, XSS, CSRF, authentication bypass, and authorization vulnerabilities." },
    edge:       { tests: 12, status: "12 Tests Ready",  desc: "Discovers boundary values, Unicode edge cases, overflow conditions, and race conditions." },
    merge:      { tests: 45, status: "45 Tests Merged",  desc: "Combines test cases from all generators, removes duplicates, and assigns priorities based on risk analysis." },
    automation: { tests: 38, status: "38 Scripts Ready", desc: "Generates Playwright and Cypress automation scripts with page objects, fixtures, and CI/CD integration." },
    report:     { tests: 45, status: "Report Ready",    desc: "Produces comprehensive coverage analysis with traceability matrix, risk assessment, and gap identification." },
  };

  const d = details[node.id] || {};

  return (
    <div className="bg-white border border-gray-200/60 rounded-xl p-4 fade-up hover-lift" style={{ width: 280 }}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-lg">{node.icon}</span>
          <span className="text-sm font-semibold text-gray-700">{node.label}</span>
        </div>
        <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-sm">✕</button>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ background: node.color }} />
          <span className="text-xs font-medium" style={{ color: node.color }}>{d.status}</span>
        </div>

        <p className="text-xs text-gray-500 leading-relaxed">{d.desc}</p>

        {d.tests > 0 && (
          <div className="bg-accent-50 border border-accent-100 rounded-lg p-2.5">
            <div className="text-xs font-bold text-accent-600">{d.tests} Test Cases</div>
            <div className="text-[10px] text-gray-500 mt-0.5">Generated from this pipeline stage</div>
          </div>
        )}

        <div className="border-t border-gray-100 pt-2">
          <div className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider mb-1.5">Connections</div>
          {node.outputs.length > 0 ? (
            <div className="flex flex-wrap gap-1">
              {node.outputs.map((o) => (
                <span key={o} className="text-[10px] bg-gray-50 border border-gray-200 text-gray-500 px-2 py-0.5 rounded font-mono">
                  → {o}
                </span>
              ))}
            </div>
          ) : (
            <span className="text-[10px] text-gray-400">End node (no outputs)</span>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Main WorkflowTab ────────────────────────────────── */
export default function WorkflowTab({ active, currentStep }) {
  const [selected, setSelected] = useState(null);
  const [zoom, setZoom] = useState(1);
  const nodeMap = getNodeMap(WORKFLOW_NODES);

  // Determine active/complete status per node based on pipeline step
  const stepToNodes = {
    0: ["trigger"],
    1: ["trigger", "parse"],
    2: ["trigger", "parse", "functional", "security", "edge"],
    3: ["trigger", "parse", "functional", "security", "edge"],
    4: ["trigger", "parse", "functional", "security", "edge", "merge"],
  };

  const completeNodes = new Set();
  const activeNodes = new Set();

  if (active) {
    // All complete when done
    WORKFLOW_NODES.forEach((n) => completeNodes.add(n.id));
  } else if (currentStep >= 0 && stepToNodes[currentStep]) {
    stepToNodes[currentStep].forEach((id) => completeNodes.add(id));
    // The last nodes in the current step are "active" (running)
    const current = stepToNodes[currentStep];
    const prev = currentStep > 0 ? stepToNodes[currentStep - 1] : [];
    current.forEach((id) => {
      if (!prev.includes(id)) activeNodes.add(id);
    });
  }

  const selectedNode = selected ? nodeMap[selected] : null;

  // Collect all edges
  const edges = [];
  WORKFLOW_NODES.forEach((node) => {
    node.outputs.forEach((outId) => {
      const target = nodeMap[outId];
      if (target) {
        edges.push({ from: node, to: target, active: completeNodes.has(node.id) && completeNodes.has(outId) });
      }
    });
  });

  return (
    <div className="flex gap-4">
      {/* Canvas */}
      <div className="flex-1 min-w-0">
        {/* Toolbar */}
        <div className="flex items-center justify-between mb-3">
          <div className="text-sm font-semibold text-gray-700 flex items-center gap-2">
            <RefreshCw size={14} className="text-accent-500" /> Test Generation Workflow
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setZoom(Math.max(0.6, zoom - 0.1))}
              className="w-7 h-7 rounded border border-gray-200 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:border-gray-300 text-sm"
            >−</button>
            <span className="text-xs text-gray-400 w-10 text-center">{Math.round(zoom * 100)}%</span>
            <button
              onClick={() => setZoom(Math.min(1.3, zoom + 0.1))}
              className="w-7 h-7 rounded border border-gray-200 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:border-gray-300 text-sm"
            >+</button>
            <div className="w-px h-5 bg-gray-200 mx-1" />
            <button
              onClick={() => setZoom(1)}
              className="text-xs text-gray-400 hover:text-accent-600 font-medium px-2 py-1 rounded hover:bg-accent-50 transition-colors"
            >Reset</button>
          </div>
        </div>

        {/* Workflow canvas */}
        <div className="bg-white border border-gray-200/60 rounded-xl overflow-hidden" style={{ height: 380 }}>
          <div style={{ overflow: "auto", height: "100%", background: "radial-gradient(circle, #f0f0f0 1px, transparent 1px)", backgroundSize: "20px 20px" }}>
            <svg
              width={1220 * zoom}
              height={340 * zoom}
              viewBox={`0 0 1220 340`}
              style={{ transform: `scale(${zoom})`, transformOrigin: "0 0" }}
            >
              <g transform="translate(20, 50)">
                {/* Connection lines */}
                {edges.map((e, i) => (
                  <ConnectorLine key={i} from={e.from} to={e.to} active={e.active} />
                ))}

                {/* Plus buttons on connections */}
                {edges.map((e, i) => {
                  const NODE_W = 180;
                  const NODE_H = 64;
                  const x1 = e.from.x + NODE_W;
                  const y1 = e.from.y + NODE_H / 2;
                  const x2 = e.to.x;
                  const y2 = e.to.y + NODE_H / 2;
                  const mx = (x1 + x2) / 2;
                  const my = (y1 + y2) / 2;
                  return <PlusButton key={`plus-${i}`} x={mx} y={my} />;
                })}

                {/* Nodes */}
                {WORKFLOW_NODES.map((node) => (
                  <WorkflowNode
                    key={node.id}
                    node={node}
                    isActive={activeNodes.has(node.id)}
                    isComplete={completeNodes.has(node.id)}
                    selected={selected === node.id}
                    onClick={() => setSelected(selected === node.id ? null : node.id)}
                  />
                ))}
              </g>
            </svg>
          </div>
        </div>

        {/* Pipeline stats */}
        {active && (
          <div className="grid grid-cols-4 gap-3 mt-3 fade-up">
            {[
              { label: "Nodes Active", value: WORKFLOW_NODES.length, icon: <RefreshCw size={14} className="text-accent-500" /> },
              { label: "Connections", value: edges.length, icon: <Link2 size={14} className="text-accent-500" /> },
              { label: "Tests Generated", value: 78, icon: <CheckCircle2 size={14} className="text-emerald-500" /> },
              { label: "Pipeline Health", value: "100%", icon: <Activity size={14} className="text-emerald-500" /> },
            ].map((s) => (
              <div key={s.label} className="bg-white border border-gray-200/60 rounded-xl p-3 flex items-center gap-2.5 hover-lift">
                <span>{s.icon}</span>
                <div>
                  <div className="text-sm font-bold text-gray-700">{s.value}</div>
                  <div className="text-[10px] text-gray-400">{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Detail panel */}
      {selectedNode && (
        <NodeDetail node={selectedNode} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
