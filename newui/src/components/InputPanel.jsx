import React, { useRef, useState } from "react";
import { GEN_STEPS, EXPORTS } from "../data/constants";
import { Theater, TreePine, Wrench, Send, Upload, FileCheck, Loader2 } from "lucide-react";
import { uploadDocs } from "../services/api";

const EXPORT_ICONS = {
  playwright: <Theater size={14} className="text-accent-500" />,
  cypress:    <TreePine size={14} className="text-emerald-500" />,
  selenium:   <Wrench size={14} className="text-amber-500" />,
  postman:    <Send size={14} className="text-orange-500" />,
};

export default function InputPanel({ 
  req, setReq, gen, step, coverage, done, onGenerate, onClear,
  framework, setFramework, uiContext, setUiContext, dataDir, setDataDir,
  setUploaded
}) {
  const fileInputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    try {
      const res = await uploadDocs(file);
      if (res.success) {
        setUploadedFile(file.name);
        setUploaded(true);
        // Optionally auto-fill requirement if it's small, or just set context
        setReq(`Uploaded: ${file.name}\n\nAnalyzing business requirements from document...`);
      } else {
        alert("Upload failed: " + res.error);
      }
    } catch (err) {
      alert("Error: " + err.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="flex flex-col gap-4">

      {/* Textarea card */}
      <div className="bg-white/80 backdrop-blur-sm border border-gray-200/60 rounded-xl p-5 hover-lift">
        <label className="flex items-center justify-between gap-2 text-sm font-bold text-gray-700 mb-3">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-accent-500 to-accent-600 flex items-center justify-center">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
            </div>
            Requirements
          </div>
          <button 
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="flex items-center gap-1.5 px-2 py-1 rounded bg-accent-50 text-[10px] text-accent-600 hover:bg-accent-100 transition-colors"
          >
            {uploading ? <Loader2 size={12} className="animate-spin" /> : <Upload size={12} />}
            {uploadedFile ? "Change File" : "Upload SRS"}
          </button>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileUpload} 
            className="hidden" 
            accept=".pdf,.docx,.txt"
          />
        </label>
        
        {uploadedFile && (
          <div className="mb-3 px-3 py-2 bg-emerald-50 border border-emerald-100 rounded-lg flex items-center gap-2 text-[11px] text-emerald-700 animate-in fade-in slide-in-from-top-1">
            <FileCheck size={14} />
            Active Document: <span className="font-bold">{uploadedFile}</span>
          </div>
        )}

        <textarea
          value={req}
          onChange={(e) => setReq(e.target.value)}
          rows={done ? 4 : 8}
          placeholder={"Paste your requirements here or upload an SRS document above…"}
          className="w-full border border-gray-200/80 rounded-lg p-3.5 text-sm text-gray-700 leading-relaxed resize-none placeholder-gray-300 bg-white/50 focus:border-accent-400 focus:ring-2 focus:ring-accent-100 transition-all"
        />

        <div className="mt-4 space-y-3">
          <div>
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1.5 ml-1">Testing Framework</label>
            <div className="grid grid-cols-2 gap-2">
              {["Selenium Python", "Playwright JS", "Cypress", "Postman"].map((f) => (
                <button
                  key={f}
                  onClick={() => setFramework(f)}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-all ${
                    framework === f
                      ? "bg-accent-50 border-accent-200 text-accent-700 shadow-sm"
                      : "bg-white border-gray-100 text-gray-500 hover:bg-gray-50"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1.5 ml-1 flex items-center gap-1.5">
              UI Context 
              <span className="text-[9px] font-medium text-accent-500 bg-accent-50 px-1.5 py-0.5 rounded uppercase tracking-normal normal-case">Optional</span>
            </label>
            <input
              type="text"
              value={uiContext}
              onChange={(e) => setUiContext(e.target.value)}
              placeholder="e.g. login.html or <div>...</div>"
              className="w-full border border-gray-100 rounded-lg px-3 py-2 text-xs text-gray-600 bg-white/50 focus:border-accent-300 focus:ring-2 focus:ring-accent-50 transition-all"
            />
          </div>
        </div>
        <div className="flex gap-2 mt-3">
          <button
            onClick={onGenerate}
            disabled={gen}
            className="flex-1 bg-gradient-to-r from-accent-600 to-accent-700 hover:from-accent-700 hover:to-accent-800 disabled:opacity-50 disabled:cursor-not-allowed
              text-white text-sm font-semibold py-2.5 rounded-lg transition-all active:scale-[0.97] shadow-md hover:shadow-glow"
          >
            {gen ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <circle cx="12" cy="12" r="10" opacity="0.25" />
                  <path d="M12 2a10 10 0 0 1 10 10" />
                </svg>
                Generating…
              </span>
            ) : "Generate Tests"}
          </button>
          <button
            onClick={onClear}
            className="bg-gray-100 hover:bg-gray-200 text-gray-500 text-sm font-medium px-4 rounded-lg transition-colors"
          >
            Clear
          </button>
        </div>
      </div>

      {/* Generation pipeline */}
      {gen && (
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/60 rounded-xl p-5 fade-up">
          <div className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-4">
            <div className="w-5 h-5 rounded-md bg-accent-50 flex items-center justify-center">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="#5c7cfa"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" /></svg>
            </div>
            Pipeline
          </div>
          <div className="space-y-2.5">
            {GEN_STEPS.map((s, i) => (
              <div key={i} className={`flex items-start gap-3 transition-all duration-400 ${i <= step ? "opacity-100" : "opacity-20"}`}>
                <div className="flex flex-col items-center">
                  <div className={`w-7 h-7 rounded-lg flex-shrink-0 flex items-center justify-center text-[11px] font-bold border-2 transition-all
                    ${i < step  ? "bg-gradient-to-br from-accent-500 to-accent-600 border-accent-500 text-white shadow-sm"
                    : i === step ? "border-accent-400 text-accent-600 bg-accent-50"
                    : "border-gray-200 text-gray-300 bg-white"}`}>
                    {i < step ? "✓" : i + 1}
                  </div>
                  {i < GEN_STEPS.length - 1 && (
                    <div className={`w-0.5 h-3 mt-0.5 rounded-full transition-all ${i < step ? "bg-accent-300" : "bg-gray-200"}`} />
                  )}
                </div>
                <div className="pt-0.5">
                  <div className={`text-sm font-medium ${i === step ? "text-accent-700" : i < step ? "text-gray-500" : "text-gray-300"}`}>{s.label}</div>
                  {i === step && <div className="text-xs text-gray-400 mt-0.5">{s.note}</div>}
                </div>
              </div>
            ))}
          </div>

          {coverage > 0 && (
            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-gray-400">Coverage building…</span>
                <span className="font-bold text-accent-600">{coverage}%</span>
              </div>
              <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-accent-500 to-mint-500 transition-all duration-100"
                  style={{ width: `${coverage}%` }}
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* Export */}
      {done && (
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/60 rounded-xl p-5 fade-up hover-lift">
          <div className="text-sm font-bold text-gray-700 mb-3">Export Test Suite</div>
          <div className="grid grid-cols-2 gap-2">
            {EXPORTS.map(({ icon, name }) => (
              <button key={name}
                className="flex items-center gap-2 border border-gray-200/80 hover:border-accent-300 hover:bg-accent-50 text-gray-500 hover:text-accent-600 text-sm font-medium px-3 py-2.5 rounded-lg transition-all active:scale-[0.97]">
                <span>{EXPORT_ICONS[icon] || icon}</span> {name}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
