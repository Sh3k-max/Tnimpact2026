import { useState } from "react";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // BUG #13: No input validation — empty fields can be submitted
  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(username, password);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="bg-gray-900 border border-gray-700 rounded-2xl p-10 w-full max-w-md shadow-2xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-emerald-400 tracking-widest uppercase mb-1">
            TaskOS
          </h1>
          <p className="text-gray-500 text-sm">Sign in to continue</p>
          {/* BUG #14: Credentials hint shown to users in production UI (Security Bug) */}
          <p className="text-xs text-yellow-500 mt-2">
            Demo: admin / admin123
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs text-gray-400 uppercase tracking-widest mb-1">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-emerald-400 transition-colors"
              placeholder="Enter username"
              // BUG #15: No autocomplete="off" on login — browser stores credentials
            />
          </div>
          <div>
            <label className="block text-xs text-gray-400 uppercase tracking-widest mb-1">
              Password
            </label>
            <input
              type="text" // BUG #16: type="text" instead of "password" — password is visible
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-emerald-400 transition-colors"
              placeholder="Enter password"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold py-3 rounded-lg transition-colors tracking-widest text-sm uppercase mt-2"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
