import { useState } from "react";

export default function Header({ user, onLogout }) {
  const [open, setOpen] = useState(true);

  return (
    <header className="w-full bg-slate-900 text-white px-6 py-3 flex items-center justify-between shadow-md">
      
      {/* Logo */}
      <div className="text-2xl font-bold tracking-wide">
        Taskii
      </div>

      {/* Navigation */}
      <nav className="hidden md:flex gap-6 text-sm font-medium">
        <a href="#" className="hover:text-slate-300">Dashboard</a>
        <a href="#" className="hover:text-slate-300">My Tasks</a>
        <a href="#" className="hover:text-slate-300">Completed</a>
      </nav>

      {/* Right Section */}
      <div className="relative">
        {user ? (
          <>
            {/* Profile */}
            <div
              className="flex items-center gap-3 cursor-pointer select-none"
              onClick={() => setOpen(!open)}
            >
              <img
                src={user.avatar}
                alt="profile"
                className="w-9 h-9 rounded-full border"
              />
              <span className="hidden sm:block text-sm font-medium">
                {user.name}
              </span>
            </div>

            {/* Dropdown */}
            {open && (
              <div className="absolute right-0 mt-3 w-44 bg-white text-slate-800 rounded-lg shadow-lg border overflow-hidden">
                <button className="w-full text-left px-4 py-2 hover:bg-slate-100">
                  Account
                </button>
                <button className="w-full text-left px-4 py-2 hover:bg-slate-100">
                  Settings
                </button>
                <div className="border-t" />
                <button
                  onClick={onLogout}
                  className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50"
                >
                  Logout
                </button>
              </div>
            )}
          </>
        ) : (
          <a
            href="/login"
            className="bg-indigo-600 px-4 py-2 rounded-lg text-sm hover:bg-indigo-500"
          >
            Login
          </a>
        )}
      </div>

    </header>
  );
}
