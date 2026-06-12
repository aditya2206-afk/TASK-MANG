import React, { useState } from 'react';
import Button from './Button';
import api from '../services/api';
import { useToast } from './ToastProvider';
import EditTaskModal from './EditTaskModal';

export default function TaskCard({ task, onTasksUpdated }) {
  const [busy, setBusy] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const toast = useToast();

  const handleToggle = async () => {
    setBusy(true);
    try {
      const newStatus = task.status === 'Pending' ? 'Completed' : 'Pending';
      await api.put(`/tasks/${task._id}`, { status: newStatus });
      toast.showToast('Status updated', 'success');
      onTasksUpdated();
    } catch (err) {
      toast.showToast(err.response?.data?.error || 'Error updating task', 'error');
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Delete this task?')) return;
    setBusy(true);
    try {
      await api.delete(`/tasks/${task._id}`);
      toast.showToast('Task deleted', 'success');
      onTasksUpdated();
    } catch (err) {
      toast.showToast(err.response?.data?.error || 'Error deleting task', 'error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className={`card transition transform hover:-translate-y-1 ${task.status === 'Completed' ? 'border-l-4 border-green-500' : 'border-l-4 border-yellow-400'}`}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-slate-800">{task.title}</h3>
          {task.description && <p className="text-sm text-slate-600 mt-2">{task.description}</p>}
          <div className="text-xs text-slate-400 mt-3">Created: {new Date(task.createdAt).toLocaleString()}</div>
        </div>

        <div className="flex flex-col items-end gap-3">
          <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${task.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>
            {task.status}
          </span>

          <div className="flex gap-2">
            <Button variant="ghost" onClick={() => setOpenEdit(true)}>Edit</Button>
            <Button variant={task.status === 'Pending' ? 'primary' : 'warning'} onClick={handleToggle} disabled={busy}>{busy ? '...' : (task.status === 'Pending' ? 'Complete' : 'Pending')}</Button>
            <Button variant="danger" onClick={handleDelete} disabled={busy}>Delete</Button>
          </div>
        </div>
      </div>

      <EditTaskModal open={openEdit} onClose={() => setOpenEdit(false)} task={task} onUpdated={onTasksUpdated} />
    </div>
  );
}
          onClick={handleToggle}
          className="flex-1"
        >
          {task.status === "Pending" ? "Mark Complete" : "Mark Pending"}
        </Button>
        <Button variant="danger" onClick={handleDelete}>
          Delete
        </Button>
      </div>
    </div>
  );
}
