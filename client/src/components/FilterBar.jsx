import React from 'react';

const FilterBar = ({ currentFilter, setFilter, tasks = [] }) => {
  const totalCount = tasks.length;
  const pendingCount = tasks.filter(t => t.status === 'pending').length;
  const completedCount = tasks.filter(t => t.status === 'completed').length;

  const filters = [
    { id: 'all', label: 'All Tasks', count: totalCount },
    { id: 'pending', label: 'Pending', count: pendingCount },
    { id: 'completed', label: 'Completed', count: completedCount }
  ];

  return (
    <div className="flex items-center gap-2 bg-slate-900/40 p-1.5 rounded-xl border border-slate-800/80">
      {filters.map((filter) => {
        const isActive = currentFilter === filter.id;
        return (
          <button
            key={filter.id}
            onClick={() => setFilter(filter.id)}
            className={`px-4 py-2 text-xs font-semibold rounded-lg flex items-center gap-2 transition-all ${
              isActive
                ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/20'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
            }`}
          >
            <span>{filter.label}</span>
            <span
              className={`px-1.5 py-0.5 rounded-md text-[10px] ${
                isActive
                  ? 'bg-indigo-500 text-indigo-100'
                  : 'bg-slate-800 text-slate-400'
              }`}
            >
              {filter.count}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default FilterBar;
