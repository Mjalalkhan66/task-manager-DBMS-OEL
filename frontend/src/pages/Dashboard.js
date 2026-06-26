import { useState, useEffect, useCallback } from 'react';
import API from '../utils/api';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';
import Navbar from '../components/Navbar';
import toast from 'react-hot-toast';

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [filters, setFilters] = useState({ status: '', priority: '', search: '' });

  // Fetch tasks from API
  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      const params = {};
      if (filters.status) params.status = filters.status;
      if (filters.priority) params.priority = filters.priority;
      if (filters.search) params.search = filters.search;

      const { data } = await API.get('/tasks', { params });
      setTasks(data);
    } catch (err) {
      toast.error('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  // Stats for summary cards
  const stats = {
    total: tasks.length,
    todo: tasks.filter((t) => t.status === 'todo').length,
    inProgress: tasks.filter((t) => t.status === 'in-progress').length,
    completed: tasks.filter((t) => t.status === 'completed').length,
  };

  // Create or update task
  const handleSave = async (formData) => {
    try {
      if (editTask) {
        await API.put(`/tasks/${editTask._id}`, formData);
        toast.success('Task updated!');
      } else {
        await API.post('/tasks', formData);
        toast.success('Task created!');
      }
      setShowModal(false);
      setEditTask(null);
      fetchTasks();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    }
  };

  // Delete task
  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    try {
      await API.delete(`/tasks/${id}`);
      toast.success('Task deleted');
      fetchTasks();
    } catch (err) {
      toast.error('Failed to delete task');
    }
  };

  // Quick status change from dropdown on card
  const handleStatusChange = async (id, newStatus) => {
    try {
      await API.put(`/tasks/${id}`, { status: newStatus });
      fetchTasks();
    } catch {
      toast.error('Failed to update status');
    }
  };

  const openAdd = () => { setEditTask(null); setShowModal(true); };
  const openEdit = (task) => { setEditTask(task); setShowModal(true); };

  return (
    <div className="app">
      <Navbar />
      <main className="dashboard">
        {/* Stats Row */}
        <div className="stats-row">
          <div className="stat-card total"><span className="stat-num">{stats.total}</span><span className="stat-label">Total Tasks</span></div>
          <div className="stat-card todo"><span className="stat-num">{stats.todo}</span><span className="stat-label">To Do</span></div>
          <div className="stat-card progress"><span className="stat-num">{stats.inProgress}</span><span className="stat-label">In Progress</span></div>
          <div className="stat-card done"><span className="stat-num">{stats.completed}</span><span className="stat-label">Completed</span></div>
        </div>

        {/* Toolbar */}
        <div className="toolbar">
          <div className="filters">
            <input
              type="text"
              placeholder="🔍 Search tasks..."
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              className="search-input"
            />
            <select value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value })}>
              <option value="">All Status</option>
              <option value="todo">To Do</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
            <select value={filters.priority} onChange={(e) => setFilters({ ...filters, priority: e.target.value })}>
              <option value="">All Priority</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
          <button className="btn-primary" onClick={openAdd}>+ Add Task</button>
        </div>

        {/* Task Grid */}
        {loading ? (
          <div className="loading-state">Loading tasks...</div>
        ) : tasks.length === 0 ? (
          <div className="empty-state">
            <p>📋 No tasks found.</p>
            <button className="btn-primary" onClick={openAdd}>Create your first task</button>
          </div>
        ) : (
          <div className="task-grid">
            {tasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onEdit={openEdit}
                onDelete={handleDelete}
                onStatusChange={handleStatusChange}
              />
            ))}
          </div>
        )}
      </main>

      {showModal && (
        <TaskModal
          task={editTask}
          onSave={handleSave}
          onClose={() => { setShowModal(false); setEditTask(null); }}
        />
      )}
    </div>
  );
}
