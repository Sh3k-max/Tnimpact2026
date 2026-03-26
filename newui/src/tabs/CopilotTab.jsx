import React, { useState, useRef, useEffect } from "react";
import { QUICK_PROMPTS } from "../data/constants";
import { chatWithCopilot } from "../services/api";

export default function CopilotTab({ results, onUpdateResults }) {
  const [msgs, setMsgs] = useState([
    { role: "ai", text: "Hello! I'm your AI QA Copilot. Need to change a requirement? Just tell me, e.g., 'Change password to 10 chars', and I'll adapt your tests." }
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const ref = useRef(null);

  const send = async () => {
    if (!input.trim() || thinking) return;
    const userMsg = input.trim();
    setMsgs((prev) => [...prev, { role: "user", text: userMsg }]);
    setInput("");
    setThinking(true);
    
    try {
      const res = await chatWithCopilot(userMsg, results?.test_cases || "");
      if (res.success) {
        setMsgs((prev) => [...prev, { role: "ai", text: "I've adapted the test suite for you. I've updated the test cases based on your feedback." }]);
        
        // If it looks like test cases (markdown), we can updated the main results
        if (onUpdateResults && res.response.includes('|')) {
          onUpdateResults({ ...results, test_cases: res.response });
        }
      } else {
        setMsgs((prev) => [...prev, { role: "ai", text: "Sorry, I had trouble processing that: " + res.error }]);
      }
    } catch (err) {
      setMsgs((prev) => [...prev, { role: "ai", text: "Connection error. Please try again." }]);
    } finally {
      setThinking(false);
    }
  };

  useEffect(() => {
    ref.current?.scrollTo({ top: ref.current.scrollHeight, behavior: "smooth" });
  }, [msgs, thinking]);

  return (
    <div className="bg-white border border-gray-200/60 rounded-xl p-5 flex flex-col" style={{ height: 490 }}>
      <div className="flex items-center gap-2.5 text-sm font-bold text-gray-700 mb-4">
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-accent-500 to-accent-700 flex items-center justify-center shadow-sm">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
        </div>
        AI QA Copilot
        <span className="text-[9px] font-bold text-mint-600 bg-mint-400/10 px-2 py-0.5 rounded-full ml-1">Online</span>
      </div>

      {/* Messages */}
      <div ref={ref} className="flex-1 overflow-y-auto space-y-3 mb-4">
        {msgs.map((m, i) => (
          <div key={i} className={`flex gap-2.5 ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            {m.role === "ai" && (
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-accent-400 to-accent-600 text-white flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5 shadow-sm">
                AI
              </div>
            )}
            <div className={`max-w-[78%] text-sm leading-relaxed px-4 py-2.5 rounded-2xl
              ${m.role === "user"
                ? "bg-gradient-to-r from-accent-600 to-accent-700 text-white rounded-br-md shadow-md"
                : "bg-gray-50 border border-gray-200/60 text-gray-700 rounded-bl-md"}`}>
              {m.text}
            </div>
          </div>
        ))}
        {thinking && (
          <div className="flex gap-2.5 justify-start">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-accent-400 to-accent-600 text-white flex items-center justify-center text-[10px] font-bold flex-shrink-0 shadow-sm">AI</div>
            <div className="bg-gray-50 border border-gray-200/60 text-gray-400 px-4 py-2.5 rounded-2xl rounded-bl-md text-sm flex items-center gap-1">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent-400 animate-bounce" style={{ animationDelay: '0s' }} />
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent-400 animate-bounce" style={{ animationDelay: '0.15s' }} />
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent-400 animate-bounce" style={{ animationDelay: '0.3s' }} />
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="flex gap-2">
        <input type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Ask the AI Copilot…"
          className="flex-1 border border-gray-200/80 focus:border-accent-400 focus:ring-2 focus:ring-accent-100 rounded-xl px-3.5 py-2.5 text-sm text-gray-700 placeholder-gray-300 transition-all bg-white/50"
        />
        <button onClick={send}
          className="bg-gradient-to-r from-accent-600 to-accent-700 hover:from-accent-700 hover:to-accent-800 text-white text-sm font-semibold px-4 rounded-xl transition-all active:scale-[0.97] shadow-md hover:shadow-glow flex items-center justify-center">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        </button>
      </div>

      {/* Quick prompts */}
      <div className="flex gap-2 mt-2.5 flex-wrap">
        {QUICK_PROMPTS.map((s) => (
          <button key={s} onClick={() => setInput(s)}
            className="text-xs border border-gray-200/80 hover:border-accent-300 hover:text-accent-500 hover:bg-accent-50 text-gray-400 px-3 py-1.5 rounded-full transition-all font-medium">
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
