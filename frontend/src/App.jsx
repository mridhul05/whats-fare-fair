import { Routes, Route, Link, Navigate, useNavigate } from 'react-router-dom';
import Auth from './pages/Auth.jsx';
import Menu from './pages/Menu.jsx';

export default function App() {
  const navigate = useNavigate();
  const loggedIn = !!localStorage.getItem('token');
  const logout = () => { localStorage.clear(); navigate('/login'); };

  return (
    <>
      <nav className="nav">
        <h2>Restaurant App</h2>
        <div>
          <Link to="/menu">Menu</Link>
          {loggedIn ? (
            <button onClick={logout}>Logout</button>
          ) : (
            <><Link to="/login">Login</Link><Link to="/register">Register</Link></>
          )}
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<Navigate to="/menu" />} />
        <Route path="/login" element={<Auth mode="login" />} />
        <Route path="/register" element={<Auth mode="register" />} />
        <Route path="/menu" element={<Menu />} />
      </Routes>
    </>
  );
}
