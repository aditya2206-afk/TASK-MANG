import React, { useState } from "react";
import Modal from "./Modal";
import InputField from "./InputField";
import Button from "./Button";
import api from "../services/api";
import { useToast } from "./ToastProvider";

export default function EditTaskModal({ open, onClose, task, onUpdated }) {
  const [title, setTitle] = useState(task?.title || "");
  const [description, setDescription] = useState(task?.description || "");
  const [loading, setLoading] = useState(false);
  const toast = useToast();

  React.useEffect(() => {
    setTitle(task?.title || "");
    setDescription(task?.description || "");
  }, [task]);

  const handleSave = async () => {
    setLoading(true);
    try {
      const resp = await api.put(`/tasks/${task._id}`, { title, description });
      if (resp.data.success) {
        toast.showToast("Task updated", "success");
        onUpdated();
        onClose();
      }
    } catch (err) {
      toast.showToast(
        err.response?.data?.error || "Error updating task",
        "error",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title="Edit Task">
      <InputField
        label="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <InputField
        label="Description"
        textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <div className="mt-4 flex justify-end gap-2">
        <Button variant="ghost" onClick={onClose}>
          Cancel
        </Button>
        <Button variant="primary" onClick={handleSave} disabled={loading}>
          {loading ? "Saving..." : "Save"}
        </Button>
      </div>
    </Modal>
  );
}
