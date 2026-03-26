# AI Test Generator — Government of Tamil Nadu
### Information Technology Department

A clean, minimalist AI-powered QA platform built for TN Government internal use.

---

## Quick Start

```bash
npm install
npm install -D tailwindcss postcss autoprefixer
npm start
```

Open http://localhost:3000 and click **Load Demo**.

---

## File Structure

```
src/
├── App.jsx                    # Root layout + generation state
├── index.js / index.css       # Entry + Tailwind + animations
├── data/constants.js          # All data and config
├── hooks/useCountUp.js        # Animated number hook
├── components/
│   ├── Badge.jsx              # Priority/severity badge
│   ├── Ring.jsx               # SVG donut chart
│   ├── Header.jsx             # TN Gov header with green bar
│   ├── InputPanel.jsx         # Requirements textarea + pipeline
│   └── TabBar.jsx             # Tab navigation
└── tabs/
    ├── OverviewTab.jsx        # KPIs, coverage rings, test table
    ├── TraceabilityTab.jsx    # Req → test tree + matrix
    ├── EdgeCasesTab.jsx       # Edge case cards + self-healing
    ├── RiskTab.jsx            # Risk cards + prioritisation
    └── CopilotTab.jsx         # AI chat assistant
```

---

## Design

- **Colours**: TN Green `#1a5c38`, Gold `#b8860b`, Navy `#1a2744`
- **Font**: Plus Jakarta Sans
- **Theme**: Light, clean, government-grade minimal
