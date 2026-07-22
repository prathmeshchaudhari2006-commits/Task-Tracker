import React from 'react';
import TaskItem from './TaskItem';
import { ClipboardList, Sparkles } from 'lucide-react';

const TaskList = ({ tasks, loading, onToggleStatus, onEdit, onDelete, filter }) => {
  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className="glass-panel border-slate-800/60 rounded-2xl p-5 animate-pulse flex gap-4"
          >
            <div className="w-5 h-5 bg-slate-800 rounded-full shrink-0 mt-1" />
            <div className="flex-1 space-y-3">
              <div className="h-4 bg-slate-800 rounded w-1/3" />
              <div className="h-3 bg-slate-800 rounded w-2/3" />
              <div className="flex gap-2">
                <div className="h-3 bg-slate-800 rounded w-12" />
                <div className="h-3 bg-slate-800 rounded w-16" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="glass-panel border-slate-800/40 rounded-2xl p-10 text-center flex flex-col items-center justify-center">
        <div className="w-12 h-12 bg-slate-900 border border-slate-850 rounded-xl flex items-center justify-center text-slate-500 mb-4">
          <ClipboardList className="w-6 h-6 text-indigo-400/80" />
        </div>
        <h4 className="text-base font-bold text-slate-200">
          {filter === 'all'
            ? 'No tasks created'
            : filter === 'pending'
            ? 'No pending tasks'
            : 'No completed tasks'}
        </h4>
        <p className="text-slate-400 text-xs mt-1.5 max-w-xs leading-relaxed">
          {filter === 'all'
            ? 'Create your first task using the workspace form to get organized.'
            : filter === 'pending'
            ? 'Nice work! You have completed all tasks in this view.'
            : 'Tasks you mark as completed will appear in this workspace.'}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {tasks.map((task) => (
        <TaskItem
          key={task._id}
          task={task}
          onToggleStatus={onToggleStatus}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default TaskList;
