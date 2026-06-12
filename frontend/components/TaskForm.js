import React, { useState } from "react";
import api from "../services/api";
import InputField from "./InputField";
import Button from "./Button";
import { useToast } from "./ToastProvider";

export default function TaskForm({ onTaskAdded }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!title.trim()) {
      setError("Title is required");
      return;
    }

    setLoading(true);
    try {
      const response = await api.post("/tasks", {
        title: title.trim(),
        description: description.trim(),
        status: "Pending",
      });

      if (response.data.success) {
        setTitle("");
        setDescription("");
        onTaskAdded(response.data.data);
        toast.showToast("Task added", "success");
      }
    } catch (err) {
      const msg = err.response?.data?.error || "Error creating task";
      setError(msg);
      toast.showToast(msg, "error");
    } finally {
      setLoading(false);
    }
  };

  const toast = useToast();

  return (
    <form onSubmit={handleSubmit} className="card">
      <h2 className="text-lg font-bold mb-3">Add New Task</h2>
      {error && <div className="mb-3 text-sm text-red-600">{error}</div>}

      <InputField
        label="Task Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter task title"
        disabled={loading}
      />

      <InputField
        label="Description"
        textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Enter task description (optional)"
        rows={3}
        disabled={loading}
      />

      <Button
        type="submit"
        className="w-full"
        variant="primary"
        disabled={loading}
      >
        {loading ? "Adding..." : "Add Task"}
      </Button>
    </form>
  );
}
