import React, { useState } from "react";
import { Sparkles, Image, Zap, Database, Construction, Loader2, PlayCircle, ShieldAlert, Code } from "lucide-react";
import { multimodalGen, healBrokenScript, generateSyntheticData, runChaosApi } from "../services/api";

export default function InnovationTab() {
  const [activeTool, setActiveTool] = useState("multimodal");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState("");

  // Multimodal State
  const [visionQuery, setVisionQuery] = useState("Generate Playwright script for this login screen");
  const [visionFile, setVisionFile] = useState(null);

  // Self-Healing State
  const [brokenScript, setBrokenScript] = useState("");
  const [errorLog, setErrorLog] = useState("");
  const [newDom, setNewDom] = useState("");

  // Data Generation State
  const [dataRules, setDataRules] = useState("Generate 5 user records with random names, unique emails, and age between 18-65.");

  // Chaos State
  const [apiSpec, setApiSpec] = useState("paths:\n  /login:\n    post:\n      summary: Login user");

  const handleMultimodal = async () => {
    if (!visionFile) return alert("Please upload an image mockup.");
    setLoading(true);
    try {
      const res = await multimodalGen(visionQuery, visionFile);
      if (res.success) setResults(res.script);
      else alert(res.error);
    } catch (e) { alert(e.message); }
    finally { setLoading(false); }
  };

  const handleHealing = async () => {
    if (!brokenScript || !errorLog || !newDom) return alert("All fields are required for healing.");
    setLoading(true);
    try {
      const res = await healBrokenScript(brokenScript, errorLog, newDom);
      if (res.success) setResults(res.script);
      else alert(res.error);
    } catch (e) { alert(e.message); }
    finally { setLoading(false); }
  };

  const handleDataGen = async () => {
    setLoading(true);
    try {
      const res = await generateSyntheticData(dataRules);
      if (res.success) setResults(res.data);
      else alert(res.error);
    } catch (e) { alert(e.message); }
    finally { setLoading(false); }
  };

  const handleChaos = async () => {
    setLoading(true);
    try {
      const res = await runChaosApi(apiSpec);
      if (res.success) setResults(res.script);
      else alert(res.error);
    } catch (e) { alert(e.message); }
    finally { setLoading(false); }
  };

  return (
    <div className="flex gap-6 h-[520px]">
      {/* Sidebar Tool Selector */}
      <div className="w-56 flex flex-col gap-2">
        <ToolButton 
          id="multimodal" icon={<Image size={16} />} title="Multimodal Vision"
          desc="Code from Mockups" active={activeTool === "multimodal"}
          onClick={() => setActiveTool("multimodal")}
        />
        <ToolButton 
          id="healing" icon={<Zap size={16} />} title="Self-Healing"
          desc="Auto-fix broken scripts" active={activeTool === "healing"}
          onClick={() => setActiveTool("healing")}
        />
        <ToolButton 
          id="data" icon={<Database size={16} />} title="Synthetic Data"
          desc="Rule-based data gen" active={activeTool === "data"}
          onClick={() => setActiveTool("data")}
        />
        <ToolButton 
          id="chaos" icon={<ShieldAlert size={16} />} title="Chaos API"
          desc="Security Fuzzing" active={activeTool === "chaos"}
          onClick={() => setActiveTool("chaos")}
        />

        <div className="mt-auto p-4 bg-accent-50 rounded-xl border border-accent-100">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles size={14} className="text-accent-600" />
            <span className="text-xs font-bold text-accent-700">Lab Note</span>
          </div>
          <p className="text-[10px] text-accent-600 leading-relaxed">
            These features are in beta. They use experimental agentic models to solve high-complexity QA challenges.
          </p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col gap-4 bg-gray-50/50 rounded-xl p-5 border border-gray-200/60 overflow-hidden">
        <div className="flex-1 overflow-y-auto pr-2 space-y-4">
          {activeTool === "multimodal" && (
            <div className="space-y-4">
              <Header title="Multimodal (Vision) Generator" subtitle="Generate automation scripts directly from UI mockups or screenshots." />
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-600">UI Mockup / Screenshot</label>
                <input type="file" onChange={(e) => setVisionFile(e.target.files[0])} 
                       className="block w-full text-xs text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-accent-50 file:text-accent-700 hover:file:bg-accent-100" />
              </div>
              <TextArea label="Instruction Query" value={visionQuery} onChange={setVisionQuery} placeholder="e.g. Generate login tests for this screen..." />
              <SubmitButton onClick={handleMultimodal} loading={loading} text="Generate from Image" />
            </div>
          )}

          {activeTool === "healing" && (
            <div className="space-y-4">
              <Header title="Self-Healing Engine" subtitle="Automatically repair broken locators and logic using AI-driven root cause analysis." />
              <TextArea label="Broken Script" value={brokenScript} onChange={setBrokenScript} placeholder="Paste your failing code here..." rows={4} />
              <div className="grid grid-cols-2 gap-4">
                <TextArea label="Error Log" value={errorLog} onChange={setErrorLog} placeholder="failing trace..." rows={3} />
                <TextArea label="Current DOM / Layout" value={newDom} onChange={setNewDom} placeholder="paste raw HTML or UI JSON..." rows={3} />
              </div>
              <SubmitButton onClick={handleHealing} loading={loading} icon={<Construction size={16} />} text="Heal Broken Script" />
            </div>
          )}

          {activeTool === "data" && (
            <div className="space-y-4">
              <Header title="Synthetic Data Architect" subtitle="Generate rule-compliant test data sets for performance and functional testing." />
              <TextArea label="Business Rules" value={dataRules} onChange={setDataRules} placeholder="Describe the data you need..." />
              <SubmitButton onClick={handleDataGen} loading={loading} icon={<Database size={16} />} text="Generate Data Set" />
            </div>
          )}

          {activeTool === "chaos" && (
            <div className="space-y-4">
              <Header title="API Chaos Monkey" subtitle="Generate security-focused fuzzing and failure scenarios from API specifications." />
              <TextArea label="Swagger / OpenAPI Spec" value={apiSpec} onChange={setApiSpec} placeholder="Paste spec in YAML or JSON..." rows={6} />
              <SubmitButton onClick={handleChaos} loading={loading} icon={<ShieldAlert size={16} />} text="Generate Chaos Tests" />
            </div>
          )}
        </div>

        {/* Results Preview */}
        {results && (
          <div className="h-48 border-t border-gray-200 pt-4 flex flex-col gap-2 animate-in slide-in-from-bottom-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-gray-700">
                <Code size={14} className="text-emerald-500" />
                Innovation Suite Result
              </div>
              <button onClick={() => setResults("")} className="text-[10px] text-gray-400 hover:text-gray-600">Clear</button>
            </div>
            <pre className="flex-1 bg-navy-900 text-mint-400 p-3 rounded-lg text-[10px] font-mono overflow-auto leading-relaxed shadow-inner">
              {results}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}

function ToolButton({ icon, title, desc, active, onClick }) {
  return (
    <button onClick={onClick} className={`text-left p-3.5 rounded-xl border transition-all hover-lift
      ${active ? "bg-white border-accent-200 shadow-sm" : "bg-transparent border-transparent text-gray-400 hover:bg-gray-100/50"}`}>
      <div className="flex items-center gap-3">
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center
          ${active ? "bg-accent-500 text-white shadow-glow" : "bg-gray-100 text-gray-400"}`}>
          {icon}
        </div>
        <div>
          <div className={`text-xs font-bold leading-none mb-1 ${active ? "text-gray-800" : "text-gray-500"}`}>{title}</div>
          <div className="text-[9px] text-gray-400">{desc}</div>
        </div>
      </div>
    </button>
  );
}

function Header({ title, subtitle }) {
  return (
    <div className="mb-4">
      <h3 className="text-sm font-bold text-gray-800">{title}</h3>
      <p className="text-[10px] text-gray-500 mt-0.5">{subtitle}</p>
    </div>
  );
}

function TextArea({ label, value, onChange, placeholder, rows = 4 }) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-bold text-gray-600 ml-1">{label}</label>
      <textarea 
        value={value} onChange={(e) => onChange(e.target.value)} 
        rows={rows} placeholder={placeholder}
        className="w-full border border-gray-200 rounded-xl p-3 text-xs text-gray-700 resize-none focus:border-accent-400 focus:ring-2 focus:ring-accent-100 transition-all bg-white"
      />
    </div>
  );
}

function SubmitButton({ onClick, loading, text, icon = <PlayCircle size={16} /> }) {
  return (
    <button onClick={onClick} disabled={loading}
      className="w-full py-2.5 bg-navy-900 hover:bg-navy-800 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all active:scale-[0.98] shadow-md hover:shadow-glow-navy">
      {loading ? <Loader2 size={16} className="animate-spin" /> : icon}
      {text}
    </button>
  );
}
