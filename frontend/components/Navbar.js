import React from "react";
import Button from "./Button";
import Icon from "./Icons";

export default function Navbar({ user, onLogout, onToggleSidebar }) {
  const initials =
    user?.name
      ?.split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() || "U";

  return (
    <div className="w-full flex items-center justify-between py-3 px-4 bg-white border-b">
      <div className="flex items-center gap-4">
        <button
          className="md:hidden p-2 rounded-md hover:bg-slate-100"
          onClick={onToggleSidebar}
          aria-label="Toggle sidebar"
        >
          <Icon.Menu className="w-5 h-5" />
        </button>
        <h2 className="text-xl font-bold text-slate-800">Task Manager</h2>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center gap-3 bg-slate-50 px-3 py-1 rounded-md">
          <svg
            className="w-4 h-4 text-slate-400"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
          >
            <path
              d="M21 21l-6-6"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <input
            className="bg-transparent outline-none text-sm"
            placeholder="Search tasks..."
          />
        </div>

        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center font-semibold">
            {initials}
          </div>
          <div className="text-sm text-slate-600">{user?.name}</div>
          <Button variant="ghost" onClick={onLogout} leftIcon={<Icon.Logout />}>
            Logout
          </Button>
        </div>
      </div>
    </div>
  );
}
