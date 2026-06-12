import React from "react";

import Icon from "./Icons";

export default function Sidebar({
  onNavigate,
  active = "dashboard",
  className = "",
}) {
  const Item = ({ id, icon: IconComp, label }) => (
    <button
      onClick={() => onNavigate(id)}
      className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition ${active === id ? "bg-primary/10 text-primary" : "text-slate-700 hover:bg-slate-100"}`}
    >
      <IconComp className="w-5 h-5" />
      <span>{label}</span>
    </button>
  );

  return (
    <aside className={`bg-white border-r w-64 p-6 min-h-screen ${className}`}>
      <div className="mb-8">
        <h1 className="text-2xl font-extrabold text-slate-800">Task Manager</h1>
        <p className="text-sm text-slate-500 mt-1">
          A modern dashboard to manage tasks
        </p>
      </div>

      <nav className="flex flex-col gap-2">
        <Item id="dashboard" icon={Icon.Home} label="Dashboard" />
        <Item id="add" icon={Icon.Plus} label="Add Task" />
        <Item id="tasks" icon={Icon.List} label="All Tasks" />
        <div className="border-t my-4" />
        <Item id="logout" icon={Icon.Logout} label="Logout" />
      </nav>
    </aside>
  );
}
