import { useState, useEffect } from "react";

export default function UserProfile({ user, tasks }) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [bio, setBio] = useState("");

  // BUG #33: useEffect not syncing when user prop changes (Stale State Bug)
  // Should have [user] in dependency array

  const handleSave = () => {
    // BUG #34: No email validation — any string accepted as valid email
    // BUG #35: Profile data saved to state only, never persisted anywhere
    console.log("Saving profile:", { name, email, bio });
    setEditing(false);
  };

  // BUG #36: Average calculated incorrectly — should use task count not hardcoded 7
  const avgTasksPerDay = tasks.length / 7;

  // BUG #37: toFixed() called on a number that could be NaN if tasks is undefined
  const formattedAvg = avgTasksPerDay.toFixed(1);

  const completedTasks = tasks.filter((t) => t.completed);
  const pendingTasks = tasks.filter((t) => !t.completed);

  // BUG #38: completionPercentage shown as NaN when no tasks (same division by zero)
  const completionPercentage = Math.round((completedTasks.length / tasks.length) * 100);

  // BUG #39: XSS vulnerability — bio rendered using dangerouslySetInnerHTML with no sanitization
  const renderBio = () => ({ __html: bio });

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Profile Card */}
      <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-gray-400">
            Profile
          </h2>
          <button
            onClick={() => setEditing(!editing)}
            className="text-xs text-emerald-400 hover:text-emerald-300"
          >
            {editing ? "Cancel" : "Edit"}
          </button>
        </div>

        <div className="flex items-center gap-6 mb-6">
          {/* BUG #40: Avatar uses user.name which is undefined — shows broken image fallback */}
          <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-500 flex items-center justify-center text-2xl font-bold text-emerald-400">
            {user?.name?.[0]?.toUpperCase() || "?"}
          </div>
          <div>
            {/* BUG #24 same: user.name is undefined */}
            <h3 className="text-lg font-bold text-white">{user?.name || "Unknown User"}</h3>
            <p className="text-gray-500 text-sm">{user?.role}</p>
          </div>
        </div>

        {editing ? (
          <div className="space-y-4">
            <div>
              <label className="block text-xs text-gray-400 uppercase tracking-widest mb-1">
                Display Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-400"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-400 uppercase tracking-widest mb-1">
                Email
              </label>
              <input
                type="text" // BUG #41: type="text" instead of "email" — no email validation
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-400"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-400 uppercase tracking-widest mb-1">
                Bio
              </label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={3}
                className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-400 resize-none"
                placeholder="Tell us about yourself..."
              />
            </div>
            <button
              onClick={handleSave}
              className="bg-emerald-500 hover:bg-emerald-400 text-black font-bold px-6 py-2 rounded-lg text-sm transition-colors"
            >
              Save Changes
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Username</span>
              <span className="text-white">{user?.username}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Email</span>
              <span className="text-white">{email || "Not set"}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Role</span>
              <span className="text-emerald-400 capitalize">{user?.role}</span>
            </div>
            {bio && (
              <div className="mt-4 pt-4 border-t border-gray-800">
                <p className="text-xs text-gray-400 uppercase tracking-widest mb-2">Bio</p>
                {/* BUG #39: XSS — unsanitized user input rendered as HTML */}
                <p
                  className="text-sm text-gray-300"
                  dangerouslySetInnerHTML={renderBio()}
                />
              </div>
            )}
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6">
        <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-400 mb-4">
          Activity Stats
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-800 rounded-xl p-4">
            <p className="text-xs text-gray-500 mb-1">Total Tasks</p>
            <p className="text-2xl font-bold text-white">{tasks.length}</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <p className="text-xs text-gray-500 mb-1">Completed</p>
            <p className="text-2xl font-bold text-emerald-400">{completedTasks.length}</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <p className="text-xs text-gray-500 mb-1">Completion Rate</p>
            {/* BUG #38 manifests here */}
            <p className="text-2xl font-bold text-blue-400">{completionPercentage}%</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <p className="text-xs text-gray-500 mb-1">Avg / Day</p>
            <p className="text-2xl font-bold text-yellow-400">{formattedAvg}</p>
          </div>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-red-950/30 border border-red-800/40 rounded-2xl p-6">
        <h3 className="text-sm font-semibold uppercase tracking-widest text-red-400 mb-4">
          Danger Zone
        </h3>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-300">Delete all tasks</p>
            <p className="text-xs text-gray-500 mt-0.5">This action cannot be undone</p>
          </div>
          {/* BUG #42: No confirmation dialog — destructive action executes immediately */}
          <button
            onClick={() => {
              // BUG #43: onClearAll prop doesn't exist — silently does nothing
              // Should call a passed-in handler or use window.confirm
            }}
            className="bg-red-500 hover:bg-red-400 text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors"
          >
            Delete All
          </button>
        </div>
      </div>
    </div>
  );
}
