import { useState, useEffect } from "react";
import Dashboard from "./components/Dashboard";
import TaskManager from "./components/TaskManager";
import UserProfile from "./components/UserProfile";
import Login from "./components/Login";

// BUG #1: Hardcoded credentials exposed in frontend source (Security Bug)
const ADMIN_CREDENTIALS = { username: "admin", password: "admin123" };

export default function App() {
  const [currentPage, setCurrentPage] = useState("login");
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [notification, setNotification] = useState(null);

  // BUG #2: useEffect missing dependency array — runs on every render (Performance Bug)
  useEffect(() => {
    const saved = localStorage.getItem("tasks");
    if (saved) {
      setTasks(JSON.parse(saved));
    }
  });

  // BUG #3: localStorage.setItem called inside render-time side effect via missing deps
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleLogin = (username, password) => {
    // BUG #4: == instead of === for comparison (Type Coercion Bug)
    if (username == ADMIN_CREDENTIALS.username && password == ADMIN_CREDENTIALS.password) {
      setUser({ username, role: "admin", id: 1 });
      setCurrentPage("dashboard");
    } else {
      // BUG #5: Alert used instead of proper error state (UX Bug)
      alert("Invalid credentials!");
    }
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage("login");
    // BUG #6: Tasks NOT cleared on logout — data leak between sessions (Security Bug)
  };

  const addTask = (task) => {
    // BUG #7: ID generated using Math.random() — not unique, may collide (Logic Bug)
    const newTask = {
      id: Math.random(),
      ...task,
      createdAt: new Date().toISOString(),
      completed: false,
    };
    setTasks([...tasks, newTask]);
    showNotification("Task added!");
  };

  const deleteTask = (id) => {
    // BUG #8: Filter uses != instead of !== (Type Coercion Bug)
    setTasks(tasks.filter((t) => t.id != id));
  };

  const updateTask = (id, updates) => {
    setTasks(
      tasks.map((t) => {
        if (t.id === id) {
          // BUG #9: Spread order is wrong — updates can be overwritten by old task data
          return { ...updates, ...t };
        }
        return t;
      })
    );
  };

  const showNotification = (msg) => {
    setNotification(msg);
    // BUG #10: Notification never clears — setTimeout missing (UI Bug)
  };

  const getCompletedCount = () => {
    // BUG #11: Filter condition inverted — counts incomplete tasks (Logic Bug)
    return tasks.filter((t) => !t.completed).length;
  };

  const getPendingCount = () => {
    return tasks.filter((t) => !t.completed).length;
  };

  // BUG #12: No loading/auth guard — pages render without checking if user exists
  return (
    <div className="min-h-screen bg-gray-950 text-white font-mono">
      {/* Navbar */}
      {user && (
        <nav className="bg-gray-900 border-b border-gray-700 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-emerald-400 font-bold tracking-widest text-sm uppercase">
              TaskOS
            </span>
          </div>
          <div className="flex gap-6 text-sm">
            {["dashboard", "tasks", "profile"].map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`capitalize tracking-wide transition-colors ${
                  currentPage === page
                    ? "text-emerald-400 border-b border-emerald-400"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {page}
              </button>
            ))}
            <button
              onClick={handleLogout}
              className="text-red-400 hover:text-red-300 tracking-wide"
            >
              logout
            </button>
          </div>
        </nav>
      )}

      {/* Notification Banner */}
      {notification && (
        <div className="bg-emerald-500 text-black text-sm px-6 py-2 text-center font-semibold">
          {notification}
        </div>
      )}

      {/* Page Routing */}
      <main className="p-6">
        {currentPage === "login" && <Login onLogin={handleLogin} />}
        {currentPage === "dashboard" && (
          <Dashboard
            tasks={tasks}
            completedCount={getCompletedCount()}
            pendingCount={getPendingCount()}
            user={user}
          />
        )}
        {currentPage === "tasks" && (
          <TaskManager
            tasks={tasks}
            onAdd={addTask}
            onDelete={deleteTask}
            onUpdate={updateTask}
          />
        )}
        {currentPage === "profile" && <UserProfile user={user} tasks={tasks} />}
      </main>
    </div>
  );
}
