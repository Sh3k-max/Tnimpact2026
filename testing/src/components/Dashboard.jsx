import { useState, useEffect } from "react";

// BUG #17: API URL hardcoded to localhost — will fail in production
const API_URL = "http://localhost:3001/api";

export default function Dashboard({ tasks, completedCount, pendingCount, user }) {
  const [stats, setStats] = useState(null);
  const [recentActivity, setRecentActivity] = useState([]);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      // BUG #18: No error handling for failed network request — app breaks silently
      const res = await fetch(`${API_URL}/stats`);
      const data = await res.json();
      setStats(data);
    } catch (e) {
      // BUG #19: Error swallowed — no user feedback, no logging
    }
  };

  // BUG #20: Division by zero not handled — crashes when tasks.length === 0
  const completionRate = Math.round((completedCount / tasks.length) * 100);

  // BUG #21: Date formatted incorrectly using toLocaleDateString with wrong locale string
  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString("en-XY"); // 'en-XY' is not a valid locale
  };

  const getPriorityColor = (priority) => {
    // BUG #22: Switch missing default case — returns undefined for unknown priorities
    switch (priority) {
      case "high": return "text-red-400";
      case "medium": return "text-yellow-400";
      case "low": return "text-green-400";
    }
  };

  // BUG #23: Sorting mutates original array — side effect on props
  const sortedTasks = tasks.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">
            {/* BUG #24: user.name used but user object only has user.username */}
            Welcome back, {user?.name} 👋
          </h2>
          <p className="text-gray-400 text-sm mt-1">Here's your task overview</p>
        </div>
        <div className="text-right text-xs text-gray-500">
          {new Date().toDateString()}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          label="Total Tasks"
          value={tasks.length}
          color="text-blue-400"
          bg="bg-blue-400/10"
          border="border-blue-400/20"
        />
        <StatCard
          label="Completed"
          value={completedCount}
          color="text-emerald-400"
          bg="bg-emerald-400/10"
          border="border-emerald-400/20"
        />
        <StatCard
          label="Pending"
          value={pendingCount}
          color="text-yellow-400"
          bg="bg-yellow-400/10"
          border="border-yellow-400/20"
        />
      </div>

      {/* Completion Rate */}
      <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6">
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm text-gray-400 uppercase tracking-widest">
            Completion Rate
          </span>
          <span className="text-2xl font-bold text-emerald-400">
            {/* BUG #20 manifests here — shows NaN% when tasks is empty */}
            {completionRate}%
          </span>
        </div>
        <div className="w-full bg-gray-800 rounded-full h-2">
          <div
            className="bg-emerald-400 h-2 rounded-full transition-all"
            style={{ width: `${completionRate}%` }}
          />
        </div>
      </div>

      {/* Recent Tasks */}
      <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6">
        <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-400 mb-4">
          Recent Tasks
        </h3>
        {sortedTasks.length === 0 ? (
          <p className="text-gray-600 text-sm text-center py-8">No tasks yet</p>
        ) : (
          <div className="space-y-3">
            {/* BUG #25: No slice limit — renders ALL tasks instead of recent 5 */}
            {sortedTasks.map((task) => (
              <div
                key={task.id}
                className="flex items-center justify-between py-2 border-b border-gray-800 last:border-0"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      task.completed ? "bg-emerald-400" : "bg-yellow-400"
                    }`}
                  />
                  <span
                    className={`text-sm ${
                      task.completed ? "line-through text-gray-600" : "text-gray-200"
                    }`}
                  >
                    {task.title}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`text-xs ${getPriorityColor(task.priority)}`}>
                    {task.priority}
                  </span>
                  <span className="text-xs text-gray-600">
                    {task.createdAt ? formatDate(task.createdAt) : "—"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ label, value, color, bg, border }) {
  return (
    <div className={`${bg} border ${border} rounded-2xl p-5`}>
      <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">{label}</p>
      <p className={`text-4xl font-bold ${color}`}>{value}</p>
    </div>
  );
}
