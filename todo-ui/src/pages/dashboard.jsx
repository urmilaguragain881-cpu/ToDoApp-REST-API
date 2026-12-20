import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/authcontext';
import apiClient from '../api/apiClient';
import './dashboard.css';

export default function Dashboard() {
    const { logout } = useContext(AuthContext);

    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [editingId, setEditingId] = useState(null);

    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    // Task summary
    const totalTasks = tasks.length;

    const completedTasks = tasks.filter(
        task => task.isCompleted
    ).length;

    const remainingTasks = totalTasks - completedTasks;

    const fetchTasks = async () => {
        setLoading(true);
        setError('');

        try {
            const response = await apiClient.get('/tasks');
            setTasks(response.data);
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to load tasks.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const resetForm = () => {
        setTitle('');
        setDescription('');
        setDueDate('');
        setEditingId(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError('');
        setSuccess('');

        if (!title.trim()) {
            setError('Please enter a task title.');
            return;
        }

        setSaving(true);

        try {
            const taskData = {
                title: title.trim(),
                description: description.trim(),
                dueDate: dueDate || null
            };

            if (editingId) {
                await apiClient.put(`/tasks/${editingId}`, taskData);
                setSuccess('Task updated successfully.');
            } else {
                await apiClient.post('/tasks', taskData);
                setSuccess('Task added successfully.');
            }

            resetForm();
            await fetchTasks();
        } catch (error) {
            setError(error.response?.data?.message || 'Something went wrong.');
        } finally {
            setSaving(false);
        }
    };

    const handleEdit = (task) => {
        setEditingId(task._id);
        setTitle(task.title);
        setDescription(task.description || '');
        setDueDate(task.dueDate ? task.dueDate.split('T')[0] : '');
        setError('');
        setSuccess('');
    };

    const handleComplete = async (task) => {
        setError('');
        setSuccess('');

        try {
            await apiClient.put(`/tasks/${task._id}`, {
                isCompleted: !task.isCompleted
            });

            setSuccess(
                task.isCompleted
                    ? 'Task marked as pending.'
                    : 'Task marked as completed.'
            );

            await fetchTasks();
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to update task.');
        }
    };

    const handleDelete = async (id) => {
        setError('');
        setSuccess('');

        try {
            await apiClient.delete(`/tasks/${id}`);
            setSuccess('Task deleted successfully.');
            await fetchTasks();
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to delete task.');
        }
    };

    return (
        <div className="dashboard">

            <div className="dashboard-header">
                <h2>My Dashboard</h2>
                <button className="logout-btn" onClick={logout}>
                    Logout
                </button>
            </div>

            {/* Task Summary */}
            <div className="task-summary">

                <div className="summary-card total-card">
                    <h3>Total Tasks</h3>
                    <h2>{totalTasks}</h2>
                </div>

                <div className="summary-card completed-card">
                    <h3>Completed Tasks</h3>
                    <h2>{completedTasks}</h2>
                </div>

                <div className="summary-card remaining-card">
                    <h3>Remaining Tasks</h3>
                    <h2>{remainingTasks}</h2>
                </div>

            </div>

            <h3>{editingId ? 'Edit Task' : 'Add New Task'}</h3>

            {error && <p className="error-message">{error}</p>}
            {success && <p className="success-message">{success}</p>}

            <form className="task-form" onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Enter task title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    maxLength={100}
                    required
                />

                <textarea
                    placeholder="Enter task description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                />

                <button className="add-btn" type="submit" disabled={saving}>
                    {saving
                        ? 'Saving...'
                        : editingId
                            ? 'Update Task'
                            : 'Add Task'}
                </button>

                {editingId && (
                    <button
                        className="cancel-btn"
                        type="button"
                        onClick={resetForm}
                    >
                        Cancel
                    </button>
                )}
            </form>

            <h3>Your Tasks</h3>

            {loading ? (
                <p>Loading tasks...</p>
            ) : tasks.length === 0 ? (
                <p>No tasks found. Add your first task!</p>
            ) : (
                <ul className="task-list">
                    {tasks.map((task) => (
                        <li className="task-card" key={task._id}>
                            <h4>{task.title}</h4>

                            <p>{task.description || 'No description'}</p>

                            <p>
                                Due Date: {task.dueDate
                                    ? new Date(task.dueDate).toLocaleDateString()
                                    : 'Not set'}
                            </p>

                            <p className={`status ${task.isCompleted ? 'completed' : 'pending'}`}>
                                Status: {task.isCompleted ? 'Completed' : 'Pending'}
                            </p>

                            <button
                                className="complete-btn"
                                onClick={() => handleComplete(task)}
                            >
                                {task.isCompleted ? 'Mark as Pending' : 'Mark as Completed'}
                            </button>

                            <button
                                className="edit-btn"
                                onClick={() => handleEdit(task)}
                            >
                                Edit
                            </button>

                            <button
                                className="delete-btn"
                                onClick={() => handleDelete(task._id)}
                            >
                                Delete
                            </button>
                        </li>
                    ))}
                </ul>
            )}

        </div>
    );
}
