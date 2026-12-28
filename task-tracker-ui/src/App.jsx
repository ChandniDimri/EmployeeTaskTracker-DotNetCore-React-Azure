import { useEffect, useState } from 'react';
import './App.css';

// Make sure this port (5082) matches your Visual Studio 2022 Swagger URL
const API_URL = 'https://tasktracker-api-chandni-axb6axdmfkh3enbg.centralindia-01.azurewebsites.net/api/tasks';
//const API_URL = 'https://azurewebsites.net';



function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [assignedTo, setAssignedTo] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // 1. GET: Fetch tasks (with optional ?status= filter)
  const fetchTasks = async (filter = statusFilter) => {
    setLoading(true);
    setError('');
    try {
      const url = filter ? `${API_URL}?status=${encodeURIComponent(filter)}` : API_URL;
      const response = await fetch(url);
      if (!response.ok) throw new Error('Failed to fetch tasks');
      const data = await response.json();
      setTasks(data);
    } catch (err) {
      setError('Could not connect to API. Make sure Visual Studio 2022 is running on port 5082.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks(statusFilter);
  }, [statusFilter]);

  // 2. POST: Create a new task
  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!title.trim() || !assignedTo.trim()) return;

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          assignedTo,
          status: 'Pending',
        }),
      });

      if (response.ok) {
        setTitle('');
        setAssignedTo('');
        fetchTasks();
      }
    } catch (err) {
      setError('Error creating task.');
    }
  };

  // 3. PUT: Update task status
  const handleStatusChange = async (task, newStatus) => {
    try {
      const updatedTask = { ...task, status: newStatus };
      const response = await fetch(`${API_URL}/${task.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedTask),
      });

      if (response.ok) {
        fetchTasks();
      }
    } catch (err) {
      setError('Error updating status.');
    }
  };

  // 4. DELETE: Remove a task
  const handleDelete = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (response.ok) {
        fetchTasks();
      }
    } catch (err) {
      setError('Error deleting task.');
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '40px auto', padding: '0 20px', fontFamily: 'sans-serif' }}>
      <h1>Employee Task Tracker</h1>
      <p style={{ color: '#555' }}>Full-Stack ASP.NET Core 9 + SQL Server + ReactJS</p>

      {/* Add Task Form */}
      <form onSubmit={handleAddTask} style={{ display: 'flex', gap: '10px', marginBottom: '24px' }}>
        <input
          type="text"
          placeholder="Task title (e.g., Deploy to Azure)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          style={{ flex: 2, padding: '10px' }}
        />
        <input
          type="text"
          placeholder="Assigned to (e.g., Chandni)"
          value={assignedTo}
          onChange={(e) => setAssignedTo(e.target.value)}
          required
          style={{ flex: 1, padding: '10px' }}
        />
        <button type="submit" style={{ padding: '10px 20px', cursor: 'pointer' }}>
          Add Task
        </button>
      </form>

      {/* Filter Dropdown */}
      <div style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <label><strong>Filter by Status:</strong></label>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          style={{ padding: '6px 12px' }}
        >
          <option value="">All Tasks</option>
          <option value="Pending">Pending</option>
          <option value="InProgress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      {error && <p style={{ color: 'red' }}>{error}</p>}
      {loading ? (
        <p>Loading tasks...</p>
      ) : (
        <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#f4f4f4', textAlign: 'left' }}>
              <th>ID</th>
              <th>Title</th>
              <th>Assigned To</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {tasks.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center' }}>No tasks found.</td>
              </tr>
            ) : (
              tasks.map((task) => (
                <tr key={task.id}>
                  <td>{task.id}</td>
                  <td>{task.title}</td>
                  <td>{task.assignedTo}</td>
                  <td>
                    <select
                      value={task.status}
                      onChange={(e) => handleStatusChange(task, e.target.value)}
                    >
                      <option value="Pending">Pending</option>
                      <option value="InProgress">In Progress</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </td>
                  <td>
                    <button
                      onClick={() => handleDelete(task.id)}
                      style={{ color: 'red', cursor: 'pointer' }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;