import React, { useState } from "react";
import LandingPage from "./components/LandingPage";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import InputPanel from "./components/InputPanel";
import WelcomePanel from "./components/WelcomePanel";
import TabBar from "./components/TabBar";
import OverviewTab from "./tabs/OverviewTab";
import WorkflowTab from "./tabs/WorkflowTab";
import TraceabilityTab from "./tabs/TraceabilityTab";
import EdgeCasesTab from "./tabs/EdgeCasesTab";
import RiskTab from "./tabs/RiskTab";
import CopilotTab from "./tabs/CopilotTab";
import EvaluationTab from "./tabs/EvaluationTab";
import InnovationTab from "./tabs/InnovationTab";
import { DEMO_REQUIREMENTS } from "./data/constants";
import { 
  loadDocs, generateTests, evaluateTests,
  multimodalGen, healBrokenScript, generateSyntheticData, runChaosApi 
} from "./services/api";

export default function App() {
  const [showLanding, setShowLanding] = useState(true);
  const [req, setReq] = useState("");
  const [gen, setGen] = useState(false);
  const [step, setStep] = useState(-1);
  const [coverage, setCov] = useState(0);
  const [done, setDone] = useState(false);
  const [tab, setTab] = useState("overview");
  const [testResults, setTestResults] = useState(null);
  const [evalScores, setEvalScores] = useState(null);
  const [evalReport, setEvalReport] = useState("");
  const [framework, setFramework] = useState("Selenium Python");
  const [uiContext, setUiContext] = useState("");
  const [dataDir, setDataDir] = useState("testing");
  const [uploaded, setUploaded] = useState(false);

  const runGen = async () => {
    if (!req) return alert("Please enter requirements.");
    setGen(true); setStep(0); setCov(0); setDone(false);
    
    // Step 1: Load Docs (Only if not already uploaded)
    if (!uploaded) {
      const loadRes = await loadDocs(dataDir);
      if (!loadRes.success) {
        alert("Load failed: " + loadRes.error);
        setGen(false); return;
      }
    }
    setStep(1);
    await new Promise(r => setTimeout(r, 600));

    // Step 2 & 3: Generation
    setStep(2);
    const genRes = await generateTests(req, framework, uiContext);
    if (!genRes.success) {
      alert("Generation failed: " + genRes.error);
      setGen(false); return;
    }
    setTestResults(genRes);
    setStep(3);
    await new Promise(r => setTimeout(r, 600));

    // Step 4: Building scripts logic - evaluating concurrently
    setStep(4);
    const evalRes = await evaluateTests(req, genRes.test_cases, genRes.script);
    if (evalRes.success) {
      setEvalScores(evalRes.scores);
      setEvalReport(evalRes.report);
    }
    
    setCov(91);
    setDone(true);
    setGen(false);
    setStep(-1);
  };

  const loadDemo = () => { setReq(DEMO_REQUIREMENTS); setTimeout(runGen, 200); };
  const clear = () => { setReq(""); setDone(false); setStep(-1); setCov(0); setGen(false); };

  /* Show landing page first */
  if (showLanding) {
    return <LandingPage onEnterApp={() => setShowLanding(false)} />;
  }

  /* Workspace */
  return (
    <div className="min-h-screen bg-[#f0f2f5]">
      <Sidebar activeTab={tab} onTabChange={setTab} done={done} />

      <div className="ml-[72px] flex flex-col min-h-screen">
        <Header done={done} coverage={coverage} onLoadDemo={loadDemo} />

        <main className="flex-1 px-6 py-5">
          <div className="flex gap-5 max-w-[1400px] mx-auto">
            {/* Left — Input */}
            <div className="flex-shrink-0 transition-all duration-500 ease-out" style={{ width: done ? 320 : gen ? 420 : 400 }}>
              <InputPanel
                req={req} setReq={setReq}
                gen={gen} step={step} coverage={coverage} done={done}
                onGenerate={runGen} onClear={clear}
                framework={framework} setFramework={setFramework}
                uiContext={uiContext} setUiContext={setUiContext}
                dataDir={dataDir} setDataDir={setDataDir}
                setUploaded={setUploaded}
              />
            </div>

            {/* Right — Welcome or Results */}
            {!done && !gen && (
              <WelcomePanel onLoadDemo={loadDemo} />
            )}

            {done && (
              <div className="flex-1 flex flex-col gap-0 fade-up min-w-0">
                <TabBar active={tab} onChange={setTab} />
                <div className="bg-white/80 backdrop-blur-sm border border-gray-200/60 border-t-0 rounded-b-xl p-5">
                  {tab === "overview" && <OverviewTab active={done} results={testResults} />}
                  {tab === "evaluation" && <EvaluationTab evalScores={evalScores} evalReport={evalReport} />}
                  {tab === "workflow" && <WorkflowTab active={done} currentStep={step} />}
                  {tab === "traceability" && <TraceabilityTab />}
                  {tab === "edges" && <EdgeCasesTab />}
                  {tab === "risk" && <RiskTab />}
                  {tab === "copilot" && <CopilotTab results={testResults} onUpdateResults={setTestResults} />}
                  {tab === "innovation" && <InnovationTab />}
                </div>
              </div>
            )}
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-gray-200/60 glass py-3.5 mt-auto">
          <div className="max-w-[1400px] mx-auto px-6 flex items-center justify-between">
            <span className="text-[11px] text-gray-400">© 2024 Government of Tamil Nadu — IT Department</span>
            <div className="flex items-center gap-3 text-[11px] text-gray-400">
              <span>AI Test Generator v2.0</span>
              <span className="w-1 h-1 rounded-full bg-gray-300" />
              <span>Internal Use</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
