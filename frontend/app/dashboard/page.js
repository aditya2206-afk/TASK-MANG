"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "../../services/api";

export default function DashboardPage() {
  const router = useRouter();
  const [tasks, setTasks] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [error, setError] = useState("");

  const fetchTasks = async () => {
    try {
      const profileResponse = await api.get("/auth/profile");
      const tasksResponse = await api.get("/tasks");
      setName(profileResponse.data.data.name);
      setTasks(tasksResponse.data.data);
    } catch (err) {
      localStorage.removeItem("authToken");
      router.replace("/login");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (typeof window !== "undefined" && !localStorage.getItem("authToken")) {
      router.replace("/login");
      return;
    }
    fetchTasks();
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    router.push("/login");
  };

  const handleAddTask = async (e) => {
    e.preventDefault();
    setError("");
    if (!taskTitle.trim()) {
      setError("Task title is required");
      return;
    }

    try {
      const response = await api.post("/tasks", {
        title: taskTitle.trim(),
        description: taskDescription.trim(),
      });
      setTasks((prev) => [response.data.data, ...prev]);
      setTaskTitle("");
      setTaskDescription("");
    } catch (err) {
      setError(err.response?.data?.error || "Could not create task");
    }
  };

  const handleToggleStatus = async (task) => {
    try {
      const response = await api.put(`/tasks/${task._id}`, {
        status: task.status === "Pending" ? "Completed" : "Pending",
      });
      setTasks((prev) =>
        prev.map((item) => (item._id === task._id ? response.data.data : item)),
      );
    } catch (err) {
      setError(err.response?.data?.error || "Could not update task");
    }
  };

  const handleDelete = async (taskId) => {
    try {
      await api.delete(`/tasks/${taskId}`);
      setTasks((prev) => prev.filter((task) => task._id !== taskId));
    } catch (err) {
      setError(err.response?.data?.error || "Could not delete task");
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8 rounded-3xl bg-white p-6 shadow-2xl flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="text-sm text-slate-500">Welcome back,</p>
            <h1 className="text-3xl font-bold text-slate-900">
              {name || "User"}
            </h1>
          </div>
          <button
            onClick={handleLogout}
            className="rounded-2xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 transition"
          >
            Logout
          </button>
        </header>

        <div className="grid gap-6 xl:grid-cols-[320px_1fr]">
          <section className="rounded-3xl bg-white p-6 shadow-2xl">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">
              Create Task
            </h2>
            {error && (
              <div className="mb-4 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            )}
            <form onSubmit={handleAddTask} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Title
                </label>
                <input
                  value={taskTitle}
                  onChange={(e) => setTaskTitle(e.target.value)}
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/30"
                  placeholder="Task title"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Description
                </label>
                <textarea
                  value={taskDescription}
                  onChange={(e) => setTaskDescription(e.target.value)}
                  rows={4}
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/30"
                  placeholder="Optional description"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-2xl bg-primary px-4 py-3 text-white font-semibold hover:bg-blue-700 transition"
              >
                Add Task
              </button>
            </form>
          </section>

          <section className="rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-sm text-slate-500">Your tasks</p>
                <h2 className="text-xl font-semibold text-slate-900">
                  Dashboard
                </h2>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">
                {tasks.length} tasks
              </span>
            </div>

            {loading ? (
              <div className="rounded-3xl border border-slate-200 p-8 text-center text-slate-500">
                Loading tasks...
              </div>
            ) : tasks.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-slate-200 p-8 text-center text-slate-500">
                No tasks yet.
              </div>
            ) : (
              <div className="space-y-4">
                {tasks.map((task) => (
                  <div
                    key={task._id}
                    className="rounded-3xl border border-slate-200 p-5 shadow-sm"
                  >
                    <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-slate-900">
                          {task.title}
                        </h3>
                        <p className="mt-2 text-slate-600">
                          {task.description || "No description"}
                        </p>
                      </div>
                      <span
                        className={`rounded-2xl px-3 py-1 text-sm font-semibold ${task.status === "Completed" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}`}
                      >
                        {task.status}
                      </span>
                    </div>

                    <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
                      <button
                        type="button"
                        onClick={() => handleToggleStatus(task)}
                        className="rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800 transition"
                      >
                        {task.status === "Pending"
                          ? "Mark Completed"
                          : "Mark Pending"}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(task._id)}
                        className="rounded-2xl border border-red-200 px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-50 transition"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
