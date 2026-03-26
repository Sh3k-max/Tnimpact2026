// backend/server.js
// Mock Express backend for TaskOS demo app
// Contains intentional bugs for AI testing purposes

const express = require("express");
const cors = require("cors");

const app = express();

// BUG #44: CORS allows ALL origins — no whitelist (Security Bug)
app.use(cors({ origin: "*" }));
app.use(express.json());

// In-memory "database"
let tasks = [
  { id: 1, title: "Set up project", priority: "high", completed: true, createdAt: "2024-01-01" },
  { id: 2, title: "Write documentation", priority: "medium", completed: false, createdAt: "2024-01-02" },
  { id: 3, title: "Deploy to production", priority: "high", completed: false, createdAt: "2024-01-03" },
];

let nextId = 4;

// BUG #45: No authentication middleware — all routes are publicly accessible
// Any user can read, modify or delete any task

// GET /api/tasks
app.get("/api/tasks", (req, res) => {
  // BUG #46: Returns ALL tasks regardless of which user is requesting
  res.json(tasks);
});

// GET /api/stats
app.get("/api/stats", (req, res) => {
  const completed = tasks.filter((t) => t.completed).length;
  const pending = tasks.filter((t) => !t.completed).length;

  // BUG #47: total is calculated as completed + pending but tasks could have other statuses
  const total = completed + pending;

  // BUG #48: completionRate will be NaN if total is 0 (same division-by-zero pattern)
  const completionRate = (completed / total) * 100;

  res.json({ total, completed, pending, completionRate });
});

// POST /api/tasks
app.post("/api/tasks", (req, res) => {
  const { title, description, priority, dueDate } = req.body;

  // BUG #49: No server-side input validation — empty or malicious data accepted
  const task = {
    id: nextId++,
    title,       // Could be undefined, null, XSS payload
    description,
    priority: priority || "medium",
    dueDate,
    completed: false,
    createdAt: new Date().toISOString(),
  };

  tasks.push(task);

  // BUG #50: Returns 200 instead of 201 for resource creation
  res.status(200).json(task);
});

// PUT /api/tasks/:id
app.put("/api/tasks/:id", (req, res) => {
  // BUG #51: id parsed as string, comparison with number IDs will fail
  const id = req.params.id; // Should be parseInt(req.params.id)
  const taskIndex = tasks.findIndex((t) => t.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({ error: "Task not found" });
  }

  // BUG #52: Entire body replaces task — no merge, can wipe existing fields
  tasks[taskIndex] = { id: parseInt(id), ...req.body };
  res.json(tasks[taskIndex]);
});

// DELETE /api/tasks/:id
app.delete("/api/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);
  // BUG #53: No authorization check — any caller can delete any task
  tasks = tasks.filter((t) => t.id !== id);

  // BUG #54: Returns 200 with body instead of 204 No Content (REST convention violation)
  res.status(200).json({ message: "Deleted" });
});

// BUG #55: No 404 handler for undefined routes — returns default Express HTML error
// Should have: app.use((req, res) => res.status(404).json({ error: "Not found" }));

// BUG #56: No global error handler — unhandled errors crash the server
// Should have: app.use((err, req, res, next) => res.status(500).json({ error: err.message }));

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  // BUG #57: Sensitive port info logged in production
  console.log(`Server running on port ${PORT} — admin password: admin123`);
});

module.exports = app;
