import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiLogOut, FiSettings } from 'react-icons/fi';
import { useAuth } from '../contexts/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();
  const { user, logout, isAdmin } = useAuth();
  const [showUserMenu, setShowUserMenu] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <Link to="/app/" className="navbar-logo">
            <span className="logo-icon">⚡</span>
            <span className="logo-text">Shodhcode</span>
          </Link>
        </div>

        <div className="navbar-actions">
          <div className="user-menu">
            <button 
              className="navbar-btn"
              onClick={() => setShowUserMenu(!showUserMenu)}
            >
              <div className="user-avatar">
                {user?.avatarUrl ? (
                  <img src={user.avatarUrl} alt="avatar" />
                ) : (
                  (user?.username || 'U').charAt(0).toUpperCase()
                )}
              </div>
              <span className="user-name">{user?.username}</span>
              {isAdmin && <span className="admin-badge">Admin</span>}
            </button>
            
            {showUserMenu && (
              <div className="user-dropdown">
                <div className="user-info">
                  <div className="user-email">{user?.email}</div>
                  <div className="user-role">{user?.role}</div>
                </div>
                <div className="dropdown-divider"></div>
                <Link
                  to="/app/settings"
                  className="dropdown-item"
                  onClick={() => setShowUserMenu(false)}
                >
                  <FiSettings />
                  Settings
                </Link>
                <button className="dropdown-item" onClick={handleLogout}>
                  <FiLogOut />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;