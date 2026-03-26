import { useState } from "react";

export default function TaskManager({ tasks, onAdd, onDelete, onUpdate }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("");
  const [filter, setFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");

  const handleAdd = () => {
    // BUG #26: Whitespace-only titles are accepted as valid (Validation Bug)
    if (!title) return;

    onAdd({
      title,
      description,
      priority,
      // BUG #27: dueDate stored as raw string, not validated or normalized
      dueDate,
      tags: [],
    });

    setTitle("");
    setDescription("");
    setDueDate("");
    // BUG #28: priority NOT reset after adding — keeps previous selection
  };

  // BUG #29: Search is case-sensitive — "task" won't find "Task"
  const filteredTasks = tasks
    .filter((t) => {
      if (filter === "completed") return t.completed;
      if (filter === "pending") return !t.completed;
      return true;
    })
    .filter((t) => t.title.includes(searchQuery));

  const handleToggle = (task) => {
    onUpdate(task.id, { ...task, completed: !task.completed });
  };

  const handleEdit = (task) => {
    setEditingId(task.id);
    setEditTitle(task.title);
  };

  const handleSaveEdit = (task) => {
    // BUG #30: Empty title allowed when editing — task can be saved with no name
    onUpdate(task.id, { ...task, title: editTitle });
    setEditingId(null);
  };

  const isOverdue = (dueDate) => {
    // BUG #31: Comparison off by one day due to timezone — dates may show wrong overdue status
    return new Date(dueDate) < new Date();
  };

  // BUG #32: getDueDateLabel can return undefined and crash the component
  const getDueDateLabel = (dueDate) => {
    if (!dueDate) return null;
    if (isOverdue(dueDate)) return "overdue";
    const days = Math.ceil((new Date(dueDate) - new Date()) / (1000 * 60 * 60 * 24));
    if (days === 0) return "due today";
    if (days === 1) return "due tomorrow";
    if (days < 0) return "overdue"; // BUG: This line is unreachable (isOverdue already catches it)
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Add Task Form */}
      <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6 space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-gray-400">
          New Task
        </h2>
        <div className="flex gap-3">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Task title..."
            className="flex-1 bg-gray-800 border border-gray-600 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-400 transition-colors"
          />
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="bg-gray-800 border border-gray-600 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-400"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description (optional)..."
          rows={2}
          className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-400 transition-colors resize-none"
        />
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="bg-gray-800 border border-gray-600 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-400"
        />
        <button
          onClick={handleAdd}
          className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold py-2.5 rounded-lg transition-colors text-sm tracking-widest uppercase"
        >
          Add Task
        </button>
      </div>

      {/* Filter + Search */}
      <div className="flex gap-3 items-center">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search tasks..."
          className="flex-1 bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-emerald-400"
        />
        <div className="flex gap-1">
          {["all", "completed", "pending"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-2 rounded-lg text-xs uppercase tracking-wider font-semibold transition-colors ${
                filter === f
                  ? "bg-emerald-500 text-black"
                  : "bg-gray-800 text-gray-400 hover:text-white"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Task List */}
      <div className="space-y-3">
        {filteredTasks.length === 0 && (
          <div className="text-center text-gray-600 py-16 text-sm">
            No tasks found
          </div>
        )}
        {filteredTasks.map((task) => (
          <div
            key={task.id}
            className="bg-gray-900 border border-gray-700 rounded-xl p-4 flex items-start gap-4 group"
          >
            {/* Checkbox */}
            <button
              onClick={() => handleToggle(task)}
              className={`mt-0.5 w-5 h-5 rounded border-2 flex-shrink-0 flex items-center justify-center transition-colors ${
                task.completed
                  ? "bg-emerald-500 border-emerald-500"
                  : "border-gray-600 hover:border-emerald-400"
              }`}
            >
              {task.completed && (
                <svg className="w-3 h-3 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              )}
            </button>

            {/* Content */}
            <div className="flex-1 min-w-0">
              {editingId === task.id ? (
                <div className="flex gap-2">
                  <input
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="flex-1 bg-gray-800 border border-emerald-400 rounded px-2 py-1 text-sm text-white focus:outline-none"
                    autoFocus
                  />
                  <button
                    onClick={() => handleSaveEdit(task)}
                    className="text-xs text-emerald-400 hover:text-emerald-300"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditingId(null)}
                    className="text-xs text-gray-500 hover:text-white"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <p className={`text-sm font-medium ${task.completed ? "line-through text-gray-600" : "text-white"}`}>
                  {task.title}
                </p>
              )}
              {task.description && (
                <p className="text-xs text-gray-500 mt-1 truncate">{task.description}</p>
              )}
              <div className="flex items-center gap-3 mt-2">
                <span
                  className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    task.priority === "high"
                      ? "bg-red-400/10 text-red-400"
                      : task.priority === "medium"
                      ? "bg-yellow-400/10 text-yellow-400"
                      : "bg-green-400/10 text-green-400"
                  }`}
                >
                  {task.priority}
                </span>
                {task.dueDate && (
                  <span
                    className={`text-xs ${
                      isOverdue(task.dueDate) ? "text-red-400" : "text-gray-500"
                    }`}
                  >
                    {getDueDateLabel(task.dueDate) || task.dueDate}
                  </span>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={() => handleEdit(task)}
                className="text-xs text-gray-400 hover:text-white px-2 py-1 rounded"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(task.id)}
                className="text-xs text-red-400 hover:text-red-300 px-2 py-1 rounded"
              >
                Del
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
