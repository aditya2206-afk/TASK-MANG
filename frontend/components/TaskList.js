import React from "react";
import TaskCard from "./TaskCard";
import Spinner from "./Spinner";

export default function TaskList({ tasks, onTasksUpdated, loading = false }) {
  if (loading) {
    return (
      <div className="card flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Spinner size={4} />
          <div className="text-sm text-slate-600">Loading tasks...</div>
        </div>
      </div>
    );
  }

  if (!tasks || tasks.length === 0) {
    return (
      <div className="card text-center">
        <p className="text-slate-600">
          No tasks available. Add your first task to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4">
      {tasks.map((task) => (
        <TaskCard key={task._id} task={task} onTasksUpdated={onTasksUpdated} />
      ))}
    </div>
  );
}
