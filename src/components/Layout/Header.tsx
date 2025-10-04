import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Header: React.FC = () => {
  const { token, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="flex">
        <strong>🛳️ User Dashboard</strong>
      </div>
      <nav className="nav">
        {token ? (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <span className="small" style={{ marginRight: 12 }}>
              {user?.email ? `Logged in as ${user.email}` : ''}
            </span>
            <button className="btn danger" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link style={{ marginLeft: 12 }} to="/signup">Signup</Link>
          </>
        )}
      </nav>
    </header>
  );
};

export default Header;