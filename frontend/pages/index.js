import React, { useState, useEffect } from "react";
import axios from "axios";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await axios.get(`${API_URL}/tasks`);

      if (response.data.success) {
        setTasks(response.data.data);
      }
    } catch (err) {
      setError("Failed to fetch tasks. Make sure the backend is running.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleTaskAdded = (newTask) => {
    setTasks([newTask, ...tasks]);
  };

  return (
    <div className="container">
      <header className="header">
        <h1>📝 Task Management App</h1>
        <p>Organize your tasks efficiently</p>
      </header>

      <main className="main-content">
        {error && (
          <div className="error-banner">
            <p>{error}</p>
            <button onClick={fetchTasks} className="btn-retry">
              Retry
            </button>
          </div>
        )}

        {loading ? (
          <div className="loading">
            <p>Loading tasks...</p>
          </div>
        ) : (
          <div className="content-grid">
            <div className="form-section">
              <TaskForm onTaskAdded={handleTaskAdded} />
            </div>

            <div className="list-section">
              <TaskList tasks={tasks} onTasksUpdated={fetchTasks} />
            </div>
          </div>
        )}
      </main>

      <footer className="footer">
        <p>© 2024 Task Management App. Keep your tasks organized!</p>
      </footer>
    </div>
  );
}
