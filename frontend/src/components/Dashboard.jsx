import { useState, useEffect } from 'react';
import axios from 'axios';

const Dashboard = ({ token, setToken }) => {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({ title: '', description: '', status: 'To Do' });
  const [showNewModal, setShowNewModal] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState({ show: false, taskId: null, taskTitle: '' });

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await axios.get('http://localhost:5000/api/tasks', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTasks(res.data);
      setError('');
    } catch (err) {
      setError('Failed to load tasks');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setError('Task title is required');
      return;
    }

    try {
      await axios.post('http://localhost:5000/api/tasks', form, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSuccessMsg('Task created successfully!');
      setForm({ title: '', description: '', status: 'To Do' });
      setShowNewModal(false);
      setError('');
      setTimeout(() => setSuccessMsg(''), 3000);
      fetchTasks();
    } catch (err) {
      setError(err.response?.data?.msg || 'Failed to save task');
    }
  };

  const showDeleteConfirm = (id, title) => {
    setDeleteConfirm({ show: true, taskId: id, taskTitle: title });
  };

  const confirmDelete = async () => {
    const taskId = deleteConfirm.taskId;
    setDeleteConfirm({ show: false, taskId: null, taskTitle: '' });
    
    try {
      await axios.delete(`http://localhost:5000/api/tasks/${taskId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSuccessMsg('Task deleted successfully!');
      setTimeout(() => setSuccessMsg(''), 3000);
      await fetchTasks();
    } catch (err) {
      console.error('Delete error:', err);
      setError(err.response?.data?.msg || 'Failed to delete task');
    }
  };

  const cancelDelete = () => {
    setDeleteConfirm({ show: false, taskId: null, taskTitle: '' });
  };

  const handleEdit = (task) => {
    setEditTask({ ...task });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    if (!editTask.title.trim()) {
      setError('Task title is required');
      return;
    }

    try {
      await axios.put(`http://localhost:5000/api/tasks/${editTask._id}`, editTask, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSuccessMsg('Task updated successfully!');
      setEditTask(null);
      setError('');
      setTimeout(() => setSuccessMsg(''), 3000);
      fetchTasks();
    } catch (err) {
      setError(err.response?.data?.msg || 'Failed to update task');
    }
  };

  const handleCheckTask = async (task) => {
    if (task.status === 'Done') {
      // Uncheck - move back to To Do
      try {
        await axios.put(`http://localhost:5000/api/tasks/${task._id}`, 
          { ...task, status: 'To Do' },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        fetchTasks();
      } catch (err) {
        setError('Failed to update task');
      }
    } else {
      // Check - move to Done
      try {
        await axios.put(`http://localhost:5000/api/tasks/${task._id}`, 
          { ...task, status: 'Done' },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        fetchTasks();
      } catch (err) {
        setError('Failed to update task');
      }
    }
  };

  const handleLogout = () => {
    setToken(null);
    localStorage.removeItem('token');
  };

  const groupedTasks = {
    'To Do': tasks.filter(t => t.status === 'To Do'),
    'In Progress': tasks.filter(t => t.status === 'In Progress'),
    'Done': tasks.filter(t => t.status === 'Done')
  };

  const statusBorders = {
    'To Do': 'border-l-4 border-orange-400',
    'In Progress': 'border-l-4 border-blue-400',
    'Done': 'border-l-4 border-green-400'
  };

  const statusBadges = {
    'To Do': 'bg-orange-100 text-orange-800',
    'In Progress': 'bg-blue-100 text-blue-800',
    'Done': 'bg-green-100 text-green-800'
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 flex flex-col">
      {/* New Task Modal */}
      {showNewModal && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 max-w-md mx-4 shadow-2xl">
            <h3 className="text-2xl font-bold text-white mb-6">➕ New Task</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-200 mb-2">
                  Title
                </label>
                <input
                  type="text"
                  placeholder="Task title"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-200 mb-2">
                  Description
                </label>
                <textarea
                  placeholder="Add details..."
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  rows="3"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-200 mb-2">
                  Status
                </label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="To Do" className="text-gray-900">📌 To Do</option>
                  <option value="In Progress" className="text-gray-900">⚡ In Progress</option>
                </select>
              </div>

              <div className="flex gap-3">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-2 rounded-lg font-semibold transition"
                >
                  Create
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowNewModal(false);
                    setForm({ title: '', description: '', status: 'To Do' });
                  }}
                  className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-2 rounded-lg font-semibold transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Task Modal */}
      {editTask && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 max-w-md mx-4 shadow-2xl">
            <h3 className="text-2xl font-bold text-white mb-6">✏️ Edit Task</h3>
            <form onSubmit={handleEditSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-200 mb-2">
                  Title
                </label>
                <input
                  type="text"
                  value={editTask.title}
                  onChange={(e) => setEditTask({ ...editTask, title: e.target.value })}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-200 mb-2">
                  Description
                </label>
                <textarea
                  value={editTask.description}
                  onChange={(e) => setEditTask({ ...editTask, description: e.target.value })}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  rows="3"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-200 mb-2">
                  Status
                </label>
                <select
                  value={editTask.status}
                  onChange={(e) => setEditTask({ ...editTask, status: e.target.value })}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="To Do" className="text-gray-900">📌 To Do</option>
                  <option value="In Progress" className="text-gray-900">⚡ In Progress</option>
                  <option value="Done" className="text-gray-900">✅ Done</option>
                </select>
              </div>

              <div className="flex gap-3">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-2 rounded-lg font-semibold transition"
                >
                  Update
                </button>
                <button
                  type="button"
                  onClick={() => setEditTask(null)}
                  className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-2 rounded-lg font-semibold transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirm.show && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 max-w-sm mx-4 shadow-2xl">
            <div className="text-center">
              <div className="text-5xl mb-4">⚠️</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Delete Task?</h3>
              <p className="text-gray-600 mb-4">
                Are you sure you want to delete <span className="font-semibold">"{deleteConfirm.taskTitle}"</span>?
              </p>
              <p className="text-sm text-gray-500 mb-6">This action cannot be undone.</p>
              <div className="flex gap-3">
                <button
                  onClick={cancelDelete}
                  className="flex-1 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-900 font-semibold rounded-lg transition"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDelete}
                  className="flex-1 px-4 py-2 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg transition"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="bg-white/10 backdrop-blur-md border-b border-white/20 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <span className="text-4xl">📋</span>
            <h1 className="text-3xl font-bold text-white">TaskFlow</h1>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setShowNewModal(true)}
              className="px-6 py-2 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white rounded-lg font-medium transition"
            >
              + New Task
            </button>
            <button
              onClick={handleLogout}
              className="px-6 py-2 bg-red-500/80 hover:bg-red-600 text-white rounded-lg font-medium transition"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col max-w-7xl mx-auto px-4 py-6 w-full">
        {/* Messages */}
        {error && (
          <div className="mb-4 p-4 bg-red-500/20 border border-red-400/50 rounded-lg text-red-200">
            {error}
          </div>
        )}
        {successMsg && (
          <div className="mb-4 p-4 bg-green-500/20 border border-green-400/50 rounded-lg text-green-200">
            {successMsg}
          </div>
        )}

        {/* Task Board */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 flex-1">
          {loading ? (
            <div className="md:col-span-2 lg:col-span-3 flex items-center justify-center">
              <p className="text-white text-lg">Loading tasks...</p>
            </div>
          ) : (
            <>
              {Object.entries(groupedTasks).map(([status, statusTasks]) => (
                <div key={status} className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 flex flex-col">
                  {/* Column Header */}
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/20">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">
                        {status === 'To Do' && '📌'}
                        {status === 'In Progress' && '⚡'}
                        {status === 'Done' && '✅'}
                      </span>
                      <h3 className="text-lg font-bold text-white">{status}</h3>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusBadges[status]}`}>
                      {statusTasks.length}
                    </span>
                  </div>

                  {/* Tasks List */}
                  <div className="space-y-2 flex-1 overflow-y-auto">
                    {statusTasks.length === 0 ? (
                      <p className="text-gray-400 text-center py-4 text-xs">No tasks yet</p>
                    ) : (
                      statusTasks.map((task) => (
                        <div
                          key={task._id}
                          className={`p-2 rounded-lg backdrop-blur transition hover:shadow-lg border-l-4 ${statusBorders[status]} ${
                            status === 'Done' 
                              ? 'bg-green-900/20' 
                              : status === 'In Progress' 
                              ? 'bg-blue-900/20' 
                              : 'bg-orange-900/20'
                          }`}
                        >
                          {/* Checkbox, Title, and Buttons in one line */}
                          <div className="flex items-center gap-1.5 mb-0.5">
                            <input
                              type="checkbox"
                              checked={task.status === 'Done'}
                              onChange={() => handleCheckTask(task)}
                              className="w-3.5 h-3.5 cursor-pointer rounded accent-green-500 flex-shrink-0"
                            />
                            <h4 className={`font-semibold text-xs break-words flex-1 ${
                              task.status === 'Done' 
                                ? 'line-through text-gray-400' 
                                : 'text-white'
                            }`}>
                              {task.title}
                            </h4>
                            <div className="flex gap-1 flex-shrink-0">
                              <button
                                onClick={() => handleEdit(task)}
                                className="p-1 bg-blue-500/80 hover:bg-blue-600 text-white rounded text-xs"
                                title="Edit task"
                              >
                                ✏️
                              </button>
                              <button
                                onClick={() => showDeleteConfirm(task._id, task.title)}
                                className="p-1 bg-red-500/80 hover:bg-red-600 text-white rounded text-xs"
                                title="Delete task"
                              >
                                🗑️
                              </button>
                            </div>
                          </div>

                          {/* Description below */}
                          {task.description && (
                            <p className={`text-xs px-4 break-words line-clamp-2 ${
                              task.status === 'Done' 
                                ? 'text-gray-500 line-through' 
                                : 'text-gray-300'
                            }`}>
                              {task.description}
                            </p>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;