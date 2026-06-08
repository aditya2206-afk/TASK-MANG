import React from "react";
import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function TaskList({ tasks, onTasksUpdated }) {
  const handleToggleStatus = async (taskId, currentStatus) => {
    try {
      const newStatus = currentStatus === "Pending" ? "Completed" : "Pending";
      const response = await axios.put(`${API_URL}/tasks/${taskId}`, {
        status: newStatus,
      });

      if (response.data.success) {
        onTasksUpdated();
      }
    } catch (err) {
      alert("Error updating task");
    }
  };

  const handleDelete = async (taskId) => {
    if (!confirm("Are you sure you want to delete this task?")) return;

    try {
      const response = await axios.delete(`${API_URL}/tasks/${taskId}`);

      if (response.data.success) {
        onTasksUpdated();
      }
    } catch (err) {
      alert("Error deleting task");
    }
  };

  if (tasks.length === 0) {
    return (
      <div className="no-tasks">
        <p>No tasks yet. Create one to get started!</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      <h2>Your Tasks</h2>
      <div className="tasks-container">
        {tasks.map((task) => (
          <div key={task._id} className={`task-card status-${task.status}`}>
            <div className="task-header">
              <h3>{task.title}</h3>
              <span className={`status-badge status-${task.status}`}>
                {task.status}
              </span>
            </div>

            {task.description && (
              <p className="task-description">{task.description}</p>
            )}

            <div className="task-meta">
              <small>
                Created: {new Date(task.createdAt).toLocaleDateString()}
              </small>
            </div>

            <div className="task-actions">
              <button
                onClick={() => handleToggleStatus(task._id, task.status)}
                className={`btn-toggle status-${task.status}`}
              >
                {task.status === "Pending" ? "Mark Complete" : "Mark Pending"}
              </button>
              <button
                onClick={() => handleDelete(task._id)}
                className="btn-delete"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
