import React, { useState, useEffect } from "react";
import {
  Search, Shield, Layers, MessageSquare,
  Zap, Link2, ClipboardList, Brain, CheckCircle2, Rocket,
  Menu, ChevronRight, Check
} from "lucide-react";

/* ── Animated counter hook ──────────────────── */
function useCounter(end, duration = 2000, active = true) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = 0;
    const step = end / (duration / 16);
    const id = setInterval(() => {
      start += step;
      if (start >= end) { setVal(end); clearInterval(id); }
      else setVal(Math.floor(start));
    }, 16);
    return () => clearInterval(id);
  }, [end, duration, active]);
  return val;
}

/* ── Feature data ───────────────────────────── */
const FEATURES = [
  {
    icon: <Zap size={20} />,
    title: "AI-Powered Generation",
    desc: "Paste requirements — our AI produces comprehensive functional, security, and edge-case tests in seconds.",
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    icon: <Search size={20} />,
    title: "Smart Edge Case Discovery",
    desc: "Automatically finds boundary conditions, Unicode edge cases, SQL injection vectors, and race conditions.",
    gradient: "from-amber-400 to-orange-500",
  },
  {
    icon: <Shield size={20} />,
    title: "Security Scanning",
    desc: "Built-in vulnerability scanner detects XSS, CSRF, authentication bypass, and authorization flaws.",
    gradient: "from-red-400 to-rose-500",
  },
  {
    icon: <Link2 size={20} />,
    title: "Traceability Matrix",
    desc: "Every test maps back to its source requirement with full lineage — no blind spots in coverage.",
    gradient: "from-emerald-400 to-teal-500",
  },
  {
    icon: <Layers size={20} />,
    title: "Export Anywhere",
    desc: "One-click export to Playwright, Cypress, Selenium, and Postman — ready for CI/CD integration.",
    gradient: "from-violet-400 to-purple-500",
  },
  {
    icon: <MessageSquare size={20} />,
    title: "AI Copilot Chat",
    desc: "Ask the AI copilot to refine tests, add boundary cases, or generate entirely new test strategies.",
    gradient: "from-cyan-400 to-sky-500",
  },
];

const STATS = [
  { value: 10000, suffix: "+", label: "Tests Generated" },
  { value: 91, suffix: "%", label: "Avg Coverage" },
  { value: 5, suffix: "x", label: "Faster Than Manual" },
  { value: 200, suffix: "+", label: "Projects Tested" },
];

const TESTIMONIALS = [
  {
    name: "Priya R.",
    role: "QA Lead, Infosys",
    quote: "TestGenius Cut our test planning time by 80%. The edge case discovery alone found 12 critical bugs we missed manually.",
    avatar: "PR",
  },
  {
    name: "Karthik S.",
    role: "Engineering Manager, TCS",
    quote: "The AI copilot is a game-changer. We generate and iterate on test suites in minutes instead of days.",
    avatar: "KS",
  },
  {
    name: "Ananya M.",
    role: "SDET, Zoho",
    quote: "Exporting directly to Playwright saved us weeks. The traceability matrix keeps auditors happy.",
    avatar: "AM",
  },
];

const WORKFLOW_STEPS = [
  { num: "01", title: "Paste Requirements", desc: "Drop in your PRDs, user stories, or specs in plain text.", icon: <ClipboardList size={24} className="text-accent-500" /> },
  { num: "02", title: "AI Analyses", desc: "NLP engine extracts entities, business rules, and validation logic.", icon: <Brain size={24} className="text-accent-500" /> },
  { num: "03", title: "Tests Generated", desc: "Functional, security, boundary, and edge-case tests created.", icon: <CheckCircle2 size={24} className="text-accent-500" /> },
  { num: "04", title: "Export & Ship", desc: "Download Playwright, Cypress, or Selenium scripts instantly.", icon: <Rocket size={24} className="text-accent-500" /> },
];

/* ── Stat card (to use hooks properly) ────── */
function StatCard({ value, suffix, label }) {
  const v = useCounter(value);
  return (
    <div className="text-center">
      <div className="text-4xl md:text-5xl font-extrabold text-white mb-2">{v}{suffix}</div>
      <div className="text-sm text-gray-400 font-medium">{label}</div>
    </div>
  );
}

/* ── Main Landing Page ──────────────────────── */
export default function LandingPage({ onEnterApp }) {
  const [email, setEmail] = useState("");
  const [visible, setVisible] = useState(false);

  useEffect(() => { setVisible(true); }, []);

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">

      {/* ─── NAVBAR ────────────────────────── */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2.5 cursor-pointer">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-500 to-accent-700 flex items-center justify-center text-white font-black text-[11px] shadow-md">
                TG
              </div>
              <span className="text-xl font-bold tracking-tight text-gray-900">TestGenius</span>
              <span className="text-[9px] font-bold text-accent-600 bg-accent-50 px-2 py-0.5 rounded-full border border-accent-100 ml-1">AI</span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">Features</a>
              <a href="#how" className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">How It Works</a>
              <a href="#testimonials" className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">Reviews</a>
            </div>

            <div className="hidden md:flex items-center gap-4">
              <button className="text-sm font-semibold text-accent-600 hover:text-accent-700 transition-colors">
                Sign in
              </button>
              <button
                onClick={onEnterApp}
                className="bg-gradient-to-r from-accent-600 to-accent-700 hover:from-accent-700 hover:to-accent-800 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-all active:scale-[0.97] shadow-md hover:shadow-glow"
              >
                Get Started Free
              </button>
            </div>

            <button className="md:hidden text-gray-500">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* ─── HERO ──────────────────────────── */}
      <section className="relative bg-gradient-to-b from-[#f4f7ff] to-[#e8eeff] pt-20 pb-32 overflow-hidden">
        <div className="absolute top-10 left-10 w-72 h-72 bg-accent-400 rounded-full opacity-[0.06] blur-3xl" style={{ animation: 'float 8s ease-in-out infinite' }} />
        <div className="absolute bottom-0 right-10 w-96 h-96 bg-purple-400 rounded-full opacity-[0.05] blur-3xl" style={{ animation: 'float 10s ease-in-out infinite reverse' }} />
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-mint-400 rounded-full opacity-[0.04] blur-3xl" style={{ animation: 'float 6s ease-in-out infinite' }} />

        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className={`max-w-xl transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <div className="flex items-center gap-2 mb-5">
                <span className="text-xs font-bold text-white bg-gradient-to-r from-accent-500 to-accent-600 px-3 py-1 rounded-full shadow-sm">NEW</span>
                <span className="text-xs font-semibold text-gray-500">AI Copilot & Workflow Canvas now live</span>
              </div>

              <h1 className="text-5xl lg:text-[56px] font-extrabold tracking-tight text-gray-900 leading-[1.08] mb-6">
                Meet your AI<br />
                <span className="bg-gradient-to-r from-accent-600 via-accent-500 to-mint-500 bg-clip-text text-transparent">Test Engineer</span>
              </h1>

              <p className="text-lg text-gray-500 leading-relaxed mb-8 max-w-md">
                Paste requirements. Get comprehensive test cases, security scans, edge cases &amp; automation scripts — in seconds.
              </p>

              <div className="flex gap-2 mb-4 max-w-md">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="flex-1 border-2 border-gray-200 focus:border-accent-400 rounded-lg px-4 py-3 text-sm text-gray-700 bg-white focus:ring-4 focus:ring-accent-100 transition-all outline-none"
                />
                <button
                  onClick={onEnterApp}
                  className="bg-gradient-to-r from-accent-600 to-accent-700 hover:from-accent-700 hover:to-accent-800 text-white font-bold px-6 py-3 rounded-lg transition-all active:scale-[0.97] shadow-md hover:shadow-glow whitespace-nowrap text-sm flex items-center gap-1.5"
                >
                  Start Free <ChevronRight size={14} />
                </button>
              </div>

              <div className="flex items-center gap-6">
                {["No credit card", "Free forever plan", "Setup in 30 seconds"].map((t) => (
                  <div key={t} className="flex items-center gap-1.5 text-xs text-gray-400">
                    <Check size={14} className="text-accent-500" />
                    {t}
                  </div>
                ))}
              </div>
            </div>

            {/* Hero visual */}
            <div className={`relative transition-all duration-1000 delay-300 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
              <div className="bg-white rounded-2xl shadow-2xl border border-gray-200/60 p-1 relative" style={{ animation: 'float 6s ease-in-out infinite' }}>
                <div className="bg-navy-900 rounded-t-xl px-4 py-3 flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <div className="flex-1 bg-white/10 rounded h-5 mx-8" />
                </div>
                <div className="bg-gray-50 rounded-b-xl p-4">
                  <div className="grid grid-cols-4 gap-2 mb-3">
                    {[
                      { v: "78", l: "Tests", c: "#5c7cfa" },
                      { v: "91%", l: "Coverage", c: "#20c997" },
                      { v: "12", l: "Edge Cases", c: "#f59e0b" },
                      { v: "8", l: "Security", c: "#ef4444" },
                    ].map((k) => (
                      <div key={k.l} className="bg-white rounded-lg p-2.5 border border-gray-100 text-center">
                        <div className="text-lg font-extrabold" style={{ color: k.c }}>{k.v}</div>
                        <div className="text-[8px] text-gray-400 font-semibold">{k.l}</div>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-1.5">
                    {["TC001 · Valid Login Flow", "TC002 · SQL Injection Prevention", "TC003 · Password Boundary Check"].map((t, i) => (
                      <div key={i} className="bg-white rounded-md px-3 py-2 border border-gray-100 flex items-center gap-2">
                        <div className="w-5 h-5 rounded bg-accent-50 flex items-center justify-center">
                          <Check size={10} className="text-accent-500" />
                        </div>
                        <span className="text-xs text-gray-600 font-medium">{t}</span>
                        <span className={`ml-auto text-[8px] font-bold px-1.5 py-0.5 rounded ${i === 1 ? 'bg-red-50 text-red-500' : 'bg-emerald-50 text-emerald-500'}`}>
                          {i === 1 ? 'Critical' : 'Pass'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="absolute -inset-4 bg-gradient-to-r from-accent-400/20 to-purple-400/20 rounded-3xl blur-2xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* ─── TRUSTED BY ────────────────────── */}
      <section className="py-12 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-center text-xs font-bold text-gray-300 uppercase tracking-[0.2em] mb-8">Trusted by teams at</p>
          <div className="flex justify-center items-center gap-12 flex-wrap opacity-30">
            {["TCS", "Infosys", "Wipro", "Zoho", "Freshworks", "HCL"].map((name) => (
              <span key={name} className="text-xl font-bold text-gray-400 tracking-tight">{name}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── STATS ─────────────────────────── */}
      <section className="py-20 bg-gradient-to-r from-navy-900 via-navy-800 to-accent-900">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((s) => (
              <StatCard key={s.label} {...s} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── FEATURES ──────────────────────── */}
      <section id="features" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-xs font-bold text-accent-600 bg-accent-50 px-3 py-1 rounded-full">FEATURES</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-4 mb-4">
              Everything you need to ship <span className="gradient-text">quality software</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-xl mx-auto">
              From requirement parsing to automation scripts — TestGenius handles the entire QA lifecycle.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((f) => (
              <div key={f.title} className="bg-white rounded-2xl border border-gray-200/60 p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.gradient} flex items-center justify-center text-white mb-4 shadow-md group-hover:scale-110 transition-transform`}>
                  {f.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ──────────────────── */}
      <section id="how" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">WORKFLOW</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-4 mb-4">
              From requirements to tests in <span className="gradient-text">4 steps</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {WORKFLOW_STEPS.map((s, i) => (
              <div key={s.num} className="relative text-center group">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-50 to-blue-50 border-2 border-accent-100 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:border-accent-300 transition-all shadow-sm">
                  {s.icon}
                </div>
                <div className="text-[10px] font-extrabold text-accent-400 mb-1">STEP {s.num}</div>
                <h4 className="text-base font-bold text-gray-800 mb-2">{s.title}</h4>
                <p className="text-xs text-gray-400 leading-relaxed">{s.desc}</p>
                {i < WORKFLOW_STEPS.length - 1 && (
                  <div className="hidden md:block absolute top-8 -right-3 text-accent-200">
                    <ChevronRight size={20} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── INTERACTIVE DEMO PREVIEW ──────── */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-violet-600 bg-violet-50 px-3 py-1 rounded-full">LIVE PREVIEW</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-4 mb-4">
              See the <span className="gradient-text">magic</span> in action
            </h2>
            <p className="text-lg text-gray-400">A glimpse of the pipeline workflow canvas</p>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200/60 shadow-xl overflow-hidden max-w-4xl mx-auto">
            <div className="bg-navy-900 px-5 py-3 flex items-center gap-3">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-emerald-400" />
              </div>
              <div className="text-xs text-gray-400 font-medium">TestGenius — Workflow Pipeline</div>
            </div>
            <div className="p-8" style={{ background: "radial-gradient(circle, #f5f5f5 1px, transparent 1px)", backgroundSize: "20px 20px" }}>
              <svg width="100%" height="200" viewBox="0 0 800 200">
                <path d="M155,100 C220,100 220,60 285,60" fill="none" stroke="#bac8ff" strokeWidth="2" strokeDasharray="6 4" />
                <path d="M155,100 C220,100 220,100 285,100" fill="none" stroke="#bac8ff" strokeWidth="2" strokeDasharray="6 4" />
                <path d="M155,100 C220,100 220,140 285,140" fill="none" stroke="#bac8ff" strokeWidth="2" strokeDasharray="6 4" />
                <path d="M415,60 C480,60 480,100 545,100" fill="none" stroke="#bac8ff" strokeWidth="2" strokeDasharray="6 4" />
                <path d="M415,100 C480,100 480,100 545,100" fill="none" stroke="#bac8ff" strokeWidth="2" strokeDasharray="6 4" />
                <path d="M415,140 C480,140 480,100 545,100" fill="none" stroke="#bac8ff" strokeWidth="2" strokeDasharray="6 4" />
                <path d="M675,100 C720,100 720,100 740,100" fill="none" stroke="#bac8ff" strokeWidth="2" strokeDasharray="6 4" />
                {[
                  { x: 25, y: 78, w: 130, label: "Requirements", sub: "Input", color: "#5c7cfa" },
                  { x: 285, y: 38, w: 130, label: "Functional", sub: "25 tests", color: "#5c7cfa" },
                  { x: 285, y: 78, w: 130, label: "Security", sub: "8 tests", color: "#ef4444" },
                  { x: 285, y: 118, w: 130, label: "Edge Cases", sub: "12 tests", color: "#f59e0b" },
                  { x: 545, y: 78, w: 130, label: "Merger", sub: "45 tests", color: "#364fc7" },
                  { x: 740, y: 78, w: 130, label: "Report", sub: "91% coverage", color: "#20c997" },
                ].map((n, i) => (
                  <g key={i}>
                    <rect x={n.x} y={n.y} width={n.w} height={44} rx={10} fill="white" stroke={n.color} strokeWidth={1.5} />
                    <text x={n.x + 12} y={n.y + 18} fontSize="11" fontWeight="600" fill="#374151" fontFamily="Inter, sans-serif">{n.label}</text>
                    <text x={n.x + 12} y={n.y + 33} fontSize="9" fill="#9ca3af" fontFamily="Inter, sans-serif">{n.sub}</text>
                  </g>
                ))}
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ──────────────────── */}
      <section id="testimonials" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-xs font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-full">REVIEWS</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-4 mb-4">
              Loved by QA teams <span className="gradient-text">everywhere</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="bg-gray-50 rounded-2xl border border-gray-200/60 p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#f59e0b" stroke="none">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm text-gray-600 leading-relaxed mb-5 italic">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-400 to-accent-600 flex items-center justify-center text-white text-xs font-bold shadow-sm">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-gray-800">{t.name}</div>
                    <div className="text-xs text-gray-400">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FINAL CTA ─────────────────────── */}
      <section className="py-24 bg-gradient-to-r from-navy-900 via-navy-800 to-accent-900 relative overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent-500 rounded-full opacity-[0.06] blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-purple-500 rounded-full opacity-[0.08] blur-3xl" />

        <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Ready to automate your QA?
          </h2>
          <p className="text-lg text-gray-400 mb-8 max-w-md mx-auto">
            Join thousands of teams generating tests with AI. Start free — no credit card required.
          </p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={onEnterApp}
              className="bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-700 text-white font-bold px-8 py-3.5 rounded-xl transition-all active:scale-[0.97] shadow-glow hover:shadow-glow-lg text-sm flex items-center gap-1.5"
            >
              Get Started Free <ChevronRight size={14} />
            </button>
            <button
              onClick={onEnterApp}
              className="bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold px-8 py-3.5 rounded-xl hover:bg-white/20 transition-all text-sm"
            >
              Try Live Demo
            </button>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ────────────────────────── */}
      <footer className="bg-navy-950 py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 rounded-md bg-gradient-to-br from-accent-500 to-accent-600 flex items-center justify-center text-white text-[9px] font-black">TG</div>
                <span className="text-lg font-bold text-white">TestGenius</span>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">AI-powered test generation platform by the Government of Tamil Nadu, IT Department.</p>
            </div>
            {[
              { title: "Product", links: ["Features", "Pricing", "Integrations", "Changelog"] },
              { title: "Resources", links: ["Documentation", "API Reference", "Blog", "Community"] },
              { title: "Company", links: ["About", "Careers", "Contact", "Privacy Policy"] },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">{col.title}</h4>
                <ul className="space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l}><button className="text-sm text-gray-500 hover:text-white transition-colors">{l}</button></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <span className="text-xs text-gray-600">© 2024 Government of Tamil Nadu — Information Technology Department</span>
            <div className="flex gap-4">
              {["Twitter", "GitHub", "LinkedIn"].map((s) => (
                <button key={s} className="text-xs text-gray-600 hover:text-white transition-colors">{s}</button>
              ))}
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
