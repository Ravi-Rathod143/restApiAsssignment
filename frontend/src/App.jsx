import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api/v1';

function App() {
  const [page, setPage] = useState('login');
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [user, setUser] = useState(null);
  const [msg, setMsg] = useState('');
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [taskForm, setTaskForm] = useState({ title: '', description: '' });

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
      axios.defaults.headers.common['Authorization'] = 'Bearer ' + token;
    } else {
      delete axios.defaults.headers.common['Authorization'];
      localStorage.removeItem('token');
    }
  }, [token]);

  // Register
  const register = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(API_BASE + '/auth/register', { name: form.name, email: form.email, password: form.password });
      setToken(res.data.token);
      setUser(res.data.user);
      setPage('dashboard');
      setMsg('Registered and logged in');
    } catch (err) {
      console.error(err);
      setMsg(err.response?.data?.message || 'Registration failed');
    }
  };

  // Login
  const login = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(API_BASE + '/auth/login', { email: form.email, password: form.password });
      setToken(res.data.token);
      setUser(res.data.user);
      setPage('dashboard');
      setMsg('Logged in');
    } catch (err) {
      console.error(err);
      setMsg(err.response?.data?.message || 'Login failed');
    }
  };

  // Load tasks
  const loadTasks = async () => {
    try {
      const res = await axios.get(API_BASE + '/tasks');
      setTasks(res.data);
    } catch (err) {
      console.error(err);
      setMsg('Failed to load tasks');
    }
  };

  // Create task
  const createTask = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(API_BASE + '/tasks', taskForm);
      setTasks(prev => [res.data, ...prev]);
      setTaskForm({ title: '', description: '' });
      setMsg('Task created');
    } catch (err) {
      console.error(err);
      setMsg('Create failed');
    }
  };

  // Toggle completed
  const toggleComplete = async (taskId, current) => {
    try {
      const res = await axios.put(`${API_BASE}/tasks/${taskId}`, { completed: !current });
      setTasks(prev => prev.map(t => t._id === taskId ? res.data : t));
    } catch (err) {
      console.error(err);
      setMsg('Failed to update task');
    }
  };

  // Logout
  const logout = () => {
    setToken('');
    setUser(null);
    setPage('login');
  };

  return (
    <div style={{ maxWidth: 800, margin: '30px auto', fontFamily: 'Arial, Helvetica, sans-serif', padding: 20, backgroundColor: '#f5f5f5', borderRadius: 10, boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
      <h2 style={{ textAlign: 'center', color: '#333' }}>📝 Scalable Notes App</h2>
      {msg && <div style={{ marginBottom: 15, padding: 10, borderRadius: 5, backgroundColor: '#d1e7dd', color: '#0f5132', fontWeight: 'bold' }}>{msg}</div>}

      {!token && page === 'login' && (
        <div style={{ background: '#fff', padding: 20, borderRadius: 8, boxShadow: '0 2px 6px rgba(0,0,0,0.1)' }}>
          <h3 style={{ color: '#444', marginBottom: 15 }}>Login</h3>
          <form onSubmit={login} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <input placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} style={{ padding: 10, borderRadius: 5, border: '1px solid #ccc' }} />
            <input type="password" placeholder="Password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} style={{ padding: 10, borderRadius: 5, border: '1px solid #ccc' }} />
            <button style={{ padding: 10, borderRadius: 5, border: 'none', backgroundColor: '#0d6efd', color: '#fff', fontWeight: 'bold', cursor: 'pointer' }}>Login</button>
          </form>
          <p style={{ marginTop: 10, textAlign: 'center' }}>Or <button onClick={() => setPage('register')} style={{ background: 'none', border: 'none', color: '#0d6efd', cursor: 'pointer', fontWeight: 'bold' }}>Register</button></p>
        </div>
      )}

      {!token && page === 'register' && (
        <div style={{ background: '#fff', padding: 20, borderRadius: 8, boxShadow: '0 2px 6px rgba(0,0,0,0.1)' }}>
          <h3 style={{ color: '#444', marginBottom: 15 }}>Register</h3>
          <form onSubmit={register} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={{ padding: 10, borderRadius: 5, border: '1px solid #ccc' }} />
            <input placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} style={{ padding: 10, borderRadius: 5, border: '1px solid #ccc' }} />
            <input type="password" placeholder="Password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} style={{ padding: 10, borderRadius: 5, border: '1px solid #ccc' }} />
            <button style={{ padding: 10, borderRadius: 5, border: 'none', backgroundColor: '#198754', color: '#fff', fontWeight: 'bold', cursor: 'pointer' }}>Register</button>
          </form>
          <p style={{ marginTop: 10, textAlign: 'center' }}>Or <button onClick={() => setPage('login')} style={{ background: 'none', border: 'none', color: '#0d6efd', cursor: 'pointer', fontWeight: 'bold' }}>Login</button></p>
        </div>
      )}

      {token && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <div>
              <strong style={{ color: '#333' }}>{user?.name || 'User'}</strong> • <span style={{ color: '#555' }}>{user?.email}</span>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={loadTasks} style={{ padding: 8, borderRadius: 5, border: 'none', backgroundColor: '#0d6efd', color: '#fff', cursor: 'pointer' }}>Load Tasks</button>
              <button onClick={logout} style={{ padding: 8, borderRadius: 5, border: 'none', backgroundColor: '#dc3545', color: '#fff', cursor: 'pointer' }}>Logout</button>
            </div>
          </div>

          <div style={{ background: '#fff', padding: 15, borderRadius: 8, boxShadow: '0 2px 6px rgba(0,0,0,0.05)', marginBottom: 20 }}>
            <h3 style={{ marginBottom: 10 }}>New Task</h3>
            <form onSubmit={createTask} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <input placeholder="Title" value={taskForm.title} onChange={e => setTaskForm({ ...taskForm, title: e.target.value })} style={{ padding: 10, borderRadius: 5, border: '1px solid #ccc' }} />
              <textarea placeholder="Description" value={taskForm.description} onChange={e => setTaskForm({ ...taskForm, description: e.target.value })} style={{ padding: 10, borderRadius: 5, border: '1px solid #ccc', minHeight: 60 }} />
              <button style={{ padding: 10, borderRadius: 5, border: 'none', backgroundColor: '#198754', color: '#fff', fontWeight: 'bold', cursor: 'pointer' }}>Create</button>
            </form>
          </div>

          <div>
            <h3>Tasks</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {tasks.map(t => (
                <li key={t._id} style={{ background: '#fff', padding: 10, borderRadius: 5, marginBottom: 8, boxShadow: '0 1px 3px rgba(0,0,0,0.05)', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                  <div>
                    <strong>{t.title}</strong> — {t.description} — {t.completed ? '✅' : '❌'}
                  </div>
                  <button onClick={() => toggleComplete(t._id, t.completed)} style={{ cursor:'pointer', border:'none', background:'#0d6efd', color:'#fff', padding:'2px 6px', borderRadius:4 }}>
                    Toggle
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
