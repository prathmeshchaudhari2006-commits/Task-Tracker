import React, { useState } from 'react';
import { Calendar, Trash2, Edit2, CheckCircle, Circle, Loader2 } from 'lucide-react';

const TaskItem = ({ task, onToggleStatus, onEdit, onDelete }) => {
  const [loadingAction, setLoadingAction] = useState(null); // 'status' | 'delete' | null

  const handleToggle = async () => {
    setLoadingAction('status');
    await onToggleStatus(task);
    setLoadingAction(null);
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      setLoadingAction('delete');
      await onDelete(task._id);
      setLoadingAction(null);
    }
  };

  const formatDate = (dateString) => {
    const options = { day: 'numeric', month: 'short', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const isCompleted = task.status === 'completed';

  return (
    <div
      className={`glass-card rounded-2xl p-5 relative overflow-hidden transition-all duration-300 ${
        isCompleted
          ? 'border-emerald-500/10 bg-slate-900/20 opacity-70'
          : 'border-slate-800/60 bg-slate-900/40'
      }`}
    >
      <div className="flex gap-4 items-start">
        {/* Checkbox Icon */}
        <button
          onClick={handleToggle}
          disabled={loadingAction !== null}
          className="mt-1 text-slate-500 hover:text-indigo-400 focus:outline-none transition-colors shrink-0 disabled:opacity-50"
        >
          {loadingAction === 'status' ? (
            <Loader2 className="w-5 h-5 animate-spin text-indigo-400" />
          ) : isCompleted ? (
            <CheckCircle className="w-5 h-5 text-emerald-500 fill-emerald-500/10" />
          ) : (
            <Circle className="w-5 h-5 text-slate-600 hover:text-indigo-500" />
          )}
        </button>

        {/* Task Details */}
        <div className="flex-1 min-w-0">
          <h4
            className={`font-semibold text-base transition-all duration-200 ${
              isCompleted
                ? 'line-through text-slate-500'
                : 'text-slate-100 hover:text-white'
            }`}
          >
            {task.title}
          </h4>

          {task.description && (
            <p
              className={`mt-1.5 text-sm leading-relaxed break-words whitespace-pre-line ${
                isCompleted ? 'text-slate-600' : 'text-slate-400'
              }`}
            >
              {task.description}
            </p>
          )}

          {/* Footer Metadata */}
          <div className="flex flex-wrap items-center gap-3 mt-4 text-[11px] text-slate-500 font-medium">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              <span>{formatDate(task.createdAt)}</span>
            </span>

            {/* Status Badge */}
            <span
              className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                isCompleted
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                  : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
              }`}
            >
              {task.status}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-1 shrink-0 self-start">
          <button
            onClick={() => onEdit(task)}
            disabled={loadingAction !== null}
            className="p-2 text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-xl transition-all disabled:opacity-50"
            title="Edit Task"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={handleDelete}
            disabled={loadingAction !== null}
            className="p-2 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-xl transition-all disabled:opacity-50"
            title="Delete Task"
          >
            {loadingAction === 'delete' ? (
              <Loader2 className="w-4 h-4 animate-spin text-rose-400" />
            ) : (
              <Trash2 className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;
