import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api.js';

export default function Auth({ mode }) {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const isRegister = mode === 'register';

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post(`/api/auth/${mode}`, form);
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', data.user.name);
      navigate('/menu');
      window.location.reload();
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    }
  };

  return (
    <form className="card" onSubmit={submit}>
      <h3>{isRegister ? 'Create account' : 'Login'}</h3>
      {error && <p className="error">{error}</p>}
      {isRegister && <input name="name" placeholder="Name" onChange={change} required />}
      <input name="email" type="email" placeholder="Email" onChange={change} required />
      <input name="password" type="password" placeholder="Password" minLength={6} onChange={change} required />
      <button type="submit">{isRegister ? 'Register' : 'Login'}</button>
    </form>
  );
}
