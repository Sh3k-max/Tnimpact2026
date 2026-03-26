export const DEMO_REQUIREMENTS = `User Authentication System

1. Login Functionality
   - Users must authenticate with email and password
   - Password must be 8–16 characters with special characters
   - Account locks after 5 failed attempts
   - Session expires after 30 minutes of inactivity

2. Payment Processing
   - Support Visa, Mastercard, Amex
   - Validate card number via Luhn algorithm
   - Process refunds within 24 hours
   - Handle network timeouts gracefully

3. User Profile Management
   - Users can update name, email, avatar
   - Email changes require verification
   - Profile picture max size: 5MB`;

export const GEN_STEPS = [
  { label: "Parsing requirement document",  note: "Extracting entities and rules…"           },
  { label: "Identifying business logic",    note: "Mapping validation rules…"                },
  { label: "Generating test scenarios",     note: "Creating positive and negative paths…"    },
  { label: "Discovering edge cases",        note: "Scanning for boundary and security risks…"},
  { label: "Building automation scripts",   note: "Generating Playwright + Cypress code…"    },
];

export const TABS = [
  { id: "overview",     label: "Overview"      },
  { id: "evaluation",   label: "AI Evaluation" },
  { id: "workflow",     label: "Workflow"      },
  { id: "traceability", label: "Traceability"  },
  { id: "edges",        label: "Edge Cases"    },
  { id: "risk",         label: "Risk Radar"    },
  { id: "copilot",      label: "Copilot"       },
  { id: "innovation",   label: "Innovation"    },
];

export const TEST_CASES = [
  { id: "TC001", name: "Valid Credentials Login",       type: "Functional", pri: "Critical" },
  { id: "TC002", name: "Password Minimum Boundary",     type: "Boundary",   pri: "High"     },
  { id: "TC003", name: "SQL Injection Prevention",       type: "Security",   pri: "Critical" },
  { id: "TC004", name: "Session Timeout Validation",     type: "Functional", pri: "High"     },
  { id: "TC005", name: "Payment Network Timeout",        type: "Edge Case",  pri: "Critical" },
  { id: "TC006", name: "Account Lockout After 5 Fails",  type: "Functional", pri: "High"     },
  { id: "TC007", name: "XSS Payload in Username",        type: "Security",   pri: "Critical" },
  { id: "TC008", name: "Avatar File Size Limit (5MB)",   type: "Boundary",   pri: "Medium"   },
];

export const COVERAGE = [
  { label: "Functional", pct: 91, color: "#5c7cfa" },
  { label: "Edge Cases", pct: 74, color: "#f59e0b" },
  { label: "Security",   pct: 62, color: "#ef4444" },
  { label: "API",        pct: 88, color: "#20c997" },
];

export const STRATEGY = [
  { label: "Functional",  count: 25, pct: 100, color: "#5c7cfa" },
  { label: "UI Tests",    count: 18, pct: 72,  color: "#748ffc" },
  { label: "API Tests",   count: 15, pct: 60,  color: "#20c997" },
  { label: "Edge Cases",  count: 12, pct: 48,  color: "#f59e0b" },
  { label: "Security",    count: 8,  pct: 32,  color: "#ef4444" },
];

export const TRACEABILITY = [
  {
    req: "Login Functionality", icon: "🔐",
    scenarios: [
      { name: "Valid Login",   cases: ["TC001: Correct credentials", "TC002: Remember-me flow"] },
      { name: "Invalid Login", cases: ["TC003: Wrong password", "TC004: Account lockout", "TC005: Empty fields"] },
    ],
  },
  {
    req: "Payment Processing", icon: "💳",
    scenarios: [
      { name: "Card Validation", cases: ["TC006: Valid Visa", "TC007: Invalid Luhn", "TC008: Expired card"] },
      { name: "Error Handling",  cases: ["TC009: Network timeout", "TC010: Refund flow"] },
    ],
  },
  {
    req: "User Profile Management", icon: "👤",
    scenarios: [
      { name: "Update Details", cases: ["TC011: Valid name update", "TC012: Email verification", "TC013: Avatar upload"] },
    ],
  },
];

export const EDGES = [
  { type: "Security",  label: "SQL Injection in login email field",         sev: "Critical" },
  { type: "Security",  label: "XSS payload in username field",              sev: "Critical" },
  { type: "Boundary",  label: "Password exactly 8 characters (min)",       sev: "High"     },
  { type: "Boundary",  label: "Password exactly 16 characters (max)",      sev: "High"     },
  { type: "Unicode",   label: "Emoji characters in password field",        sev: "Medium"   },
  { type: "Network",   label: "Payment submitted during connection drop",  sev: "Critical" },
];

export const RISKS = [
  {
    name: "Payment System", level: "Critical", icon: "💳",
    reason: "Complex validation + multiple external dependencies",
    tests: ["Payment timeout handling", "Double-submit prevention", "Network interrupt mid-payment"],
  },
  {
    name: "User Authentication", level: "High", icon: "🔐",
    reason: "Security-critical path with multiple attack surfaces",
    tests: ["Brute force lockout", "Session hijacking prevention", "JWT token expiry"],
  },
  {
    name: "Profile Update", level: "Medium", icon: "👤",
    reason: "Email verification flow with async state changes",
    tests: ["Invalid email format", "Duplicate email conflict", "Avatar size limit"],
  },
];

export const PRIORITY_LIST = [
  { name: "Payment Processing",  level: "Critical", tests: 10, pct: 100 },
  { name: "User Authentication", level: "Critical", tests: 15, pct: 90  },
  { name: "Session Management",  level: "High",     tests: 8,  pct: 65  },
  { name: "Profile Update",      level: "Medium",   tests: 6,  pct: 45  },
  { name: "Dashboard View",      level: "Low",      tests: 4,  pct: 25  },
];

export const EXPORTS = [
  { icon: "playwright", name: "Playwright" },
  { icon: "cypress",    name: "Cypress"    },
  { icon: "selenium",   name: "Selenium"   },
  { icon: "postman",    name: "Postman"    },
];

export const SEV = {
  Critical: { bg: "bg-red-50",     text: "text-red-600",     border: "border-red-200",    dot: "bg-red-500",    bar: "bg-red-500"    },
  High:     { bg: "bg-amber-50",   text: "text-amber-600",   border: "border-amber-200",  dot: "bg-amber-500",  bar: "bg-amber-500"  },
  Medium:   { bg: "bg-yellow-50",  text: "text-yellow-600",  border: "border-yellow-200", dot: "bg-yellow-500", bar: "bg-yellow-400" },
  Low:      { bg: "bg-emerald-50", text: "text-emerald-600", border: "border-emerald-200",dot: "bg-emerald-500",bar: "bg-emerald-500"},
};

export const QUICK_PROMPTS = [
  "Generate security tests",
  "Add boundary cases",
  "Create negative tests",
  "Write API test suite",
];
