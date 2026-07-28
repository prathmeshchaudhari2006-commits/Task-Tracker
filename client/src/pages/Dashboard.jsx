import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import FilterBar from '../components/FilterBar';
import { LogOut, ClipboardList, CheckCircle2, Clock, CheckSquare, Plus, Sparkles } from 'lucide-react';

const MOCK_DEFAULT_TASKS = [
  {
    _id: 'mock-1',
    title: 'Explore the Task Tracker Dashboard',
    description: 'Try adding, editing, deleting, or completing tasks in this workspace.',
    status: 'completed',
    createdAt: new Date().toISOString(),
  },
  {
    _id: 'mock-2',
    title: 'Deploy project to production server',
    description: 'Setup MongoDB Atlas and host the application on Vercel/Render.',
    status: 'pending',
    createdAt: new Date(Date.now() - 3600000).toISOString(),
  },
];

const Dashboard = () => {
  const { user, logout, demoMode } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');
  const [editingTask, setEditingTask] = useState(null);
  const [formOpen, setFormOpen] = useState(false);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      if (demoMode) {
        // Load from localStorage
        const stored = localStorage.getItem('demo_tasks');
        if (stored) {
          setTasks(JSON.parse(stored));
        } else {
          localStorage.setItem('demo_tasks', JSON.stringify(MOCK_DEFAULT_TASKS));
          setTasks(MOCK_DEFAULT_TASKS);
        }
      } else {
        const res = await api.get('/tasks');
        setTasks(res.data);
      }
      setError(null);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch tasks. Please reload.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [demoMode]);

  const handleCreateOrUpdate = async ({ title, description }) => {
    try {
      if (demoMode) {
        let updatedTasks;
        if (editingTask) {
          updatedTasks = tasks.map(t =>
            t._id === editingTask._id
              ? { ...t, title, description }
              : t
          );
          setEditingTask(null);
        } else {
          const newTask = {
            _id: `demo-${Date.now()}`,
            title,
            description,
            status: 'pending',
            createdAt: new Date().toISOString()
          };
          updatedTasks = [newTask, ...tasks];
        }
        localStorage.setItem('demo_tasks', JSON.stringify(updatedTasks));
        setTasks(updatedTasks);
      } else {
        if (editingTask) {
          const res = await api.put(`/tasks/${editingTask._id}`, { title, description });
          setTasks(tasks.map(t => t._id === editingTask._id ? res.data : t));
          setEditingTask(null);
        } else {
          const res = await api.post('/tasks', { title, description });
          setTasks([res.data, ...tasks]);
        }
      }
      setFormOpen(false);
    } catch (err) {
      console.error(err);
      throw new Error(err.response?.data?.message || 'Failed to save task.');
    }
  };

  const handleToggleStatus = async (task) => {
    const nextStatus = task.status === 'pending' ? 'completed' : 'pending';
    try {
      if (demoMode) {
        const updatedTasks = tasks.map(t =>
          t._id === task._id
            ? { ...t, status: nextStatus }
            : t
        );
        localStorage.setItem('demo_tasks', JSON.stringify(updatedTasks));
        setTasks(updatedTasks);
      } else {
        const res = await api.put(`/tasks/${task._id}`, { status: nextStatus });
        setTasks(tasks.map(t => t._id === task._id ? res.data : t));
      }
    } catch (err) {
      console.error(err);
      alert('Failed to update task status');
    }
  };

  const handleDelete = async (id) => {
    try {
      if (demoMode) {
        const updatedTasks = tasks.filter(t => t._id !== id);
        localStorage.setItem('demo_tasks', JSON.stringify(updatedTasks));
        setTasks(updatedTasks);
        if (editingTask?._id === id) {
          setEditingTask(null);
        }
      } else {
        await api.delete(`/tasks/${id}`);
        setTasks(tasks.filter(t => t._id !== id));
        if (editingTask?._id === id) {
          setEditingTask(null);
        }
      }
    } catch (err) {
      console.error(err);
      alert('Failed to delete task');
    }
  };

  const handleEditClick = (task) => {
    setEditingTask(task);
    setFormOpen(true);
  };

  const handleCancelEdit = () => {
    setEditingTask(null);
    setFormOpen(false);
  };

  // Filter computations
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'pending') return task.status === 'pending';
    if (filter === 'completed') return task.status === 'completed';
    return true;
  });

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'completed').length;
  const pendingTasks = totalTasks - completedTasks;
  const completionPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 relative pb-12">
      {/* Decorative Gradients */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[300px] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[300px] rounded-full bg-violet-600/5 blur-[120px] pointer-events-none" />

      {/* Demo Mode Notice Ribbon */}
      {demoMode && (
        <div className="bg-indigo-600/20 border-b border-indigo-500/30 text-indigo-200 text-center py-2 text-xs font-semibold flex items-center justify-center gap-2 px-4">
          <Sparkles className="w-4 h-4 text-indigo-400 shrink-0" />
          <span>You are currently browsing in <strong>Demo Mode</strong>. Your tasks are stored in your browser session.</span>
        </div>
      )}

      {/* Navigation Header */}
      <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-md border-b border-slate-900">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-gradient-indigo rounded-lg flex items-center justify-center shadow-md shadow-indigo-500/10">
              <CheckSquare className="w-5 h-5 text-white" />
            </div>
            <span className="font-extrabold text-lg tracking-tight text-gradient">Task Tracker</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-semibold text-slate-400">Signed in as</p>
              <p className="text-sm font-bold text-slate-200">{user?.name || 'User'}</p>
            </div>
            <button
              onClick={logout}
              className="px-3.5 py-2 border border-slate-800 hover:border-slate-700 bg-slate-900/40 hover:bg-slate-900 text-slate-300 hover:text-slate-100 text-xs font-bold rounded-xl transition-all flex items-center gap-2 active:scale-95"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Workspace */}
      <main className="max-w-6xl mx-auto px-4 mt-8">
        {/* Welcome Section */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-100 tracking-tight">
              Hello, {user?.name ? user.name.split(' ')[0] : 'User'} 👋
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              Here is an overview of your tasks and workspace status.
            </p>
          </div>
          <button
            onClick={() => {
              setEditingTask(null);
              setFormOpen(!formOpen);
            }}
            className="sm:hidden py-2.5 px-4 bg-gradient-indigo text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>{formOpen ? 'Close Editor' : 'New Task'}</span>
          </button>
        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {/* Stat 1 */}
          <div className="glass-panel border-slate-800/60 p-5 rounded-2xl flex items-center gap-4">
            <div className="w-10 h-10 bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-400">
              <ClipboardList className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Tasks</p>
              <h3 className="text-2xl font-black text-slate-100 mt-1">{totalTasks}</h3>
            </div>
          </div>

          {/* Stat 2 */}
          <div className="glass-panel border-slate-800/60 p-5 rounded-2xl flex items-center gap-4">
            <div className="w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-400">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Pending</p>
              <h3 className="text-2xl font-black text-slate-100 mt-1">{pendingTasks}</h3>
            </div>
          </div>

          {/* Stat 3 */}
          <div className="glass-panel border-slate-800/60 p-5 rounded-2xl flex items-center gap-4">
            <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-400">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Completed</p>
              <h3 className="text-2xl font-black text-slate-100 mt-1">{completedTasks}</h3>
            </div>
          </div>

          {/* Stat 4 */}
          <div className="glass-panel border-slate-800/60 p-5 rounded-2xl flex items-center gap-4">
            <div className="w-10 h-10 bg-violet-500/10 rounded-xl flex items-center justify-center text-violet-400">
              <span className="text-sm font-black">{completionPercentage}%</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Completion</p>
              <div className="w-full bg-slate-800 rounded-full h-1.5 mt-2.5 overflow-hidden">
                <div
                  className="bg-violet-500 h-1.5 rounded-full transition-all duration-500"
                  style={{ width: `${completionPercentage}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Workspace Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Left Column (Create/Edit Form) */}
          <div className={`lg:col-span-1 ${formOpen ? 'block' : 'hidden lg:block'}`}>
            <TaskForm
              onSubmit={handleCreateOrUpdate}
              editingTask={editingTask}
              onCancel={handleCancelEdit}
            />
          </div>

          {/* Right Column (List and Filters) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <h2 className="text-xl font-bold text-slate-200">Tasks Repository</h2>
              <FilterBar
                currentFilter={filter}
                setFilter={setFilter}
                tasks={tasks}
              />
            </div>

            {error && (
              <div className="bg-rose-500/10 border border-rose-500/20 text-rose-200 p-4 rounded-xl text-sm">
                {error}
              </div>
            )}

            <TaskList
              tasks={filteredTasks}
              loading={loading}
              onToggleStatus={handleToggleStatus}
              onEdit={handleEditClick}
              onDelete={handleDelete}
              filter={filter}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
