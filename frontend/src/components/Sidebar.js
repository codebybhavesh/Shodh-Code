import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  FiHome, 
  FiList, 
  FiPlus, 
  FiTrendingUp, 
  FiBarChart, 
  FiSettings,
  FiBookmark
} from 'react-icons/fi';
import './Sidebar.css';

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    {
      path: '/app/',
      icon: FiHome,
      label: 'Dashboard',
      description: 'Overview and statistics'
    },
    {
      path: '/app/problems',
      icon: FiList,
      label: 'Problems',
      description: 'View all saved problems'
    },
    {
      path: '/app/add-problem',
      icon: FiPlus,
      label: 'Add Problem',
      description: 'Save a new problem'
    },
    {
      path: '/app/recommendations',
      icon: FiTrendingUp,
      label: 'Recommendations',
      description: 'AI-powered suggestions'
    },
    {
      path: '/app/progress',
      icon: FiBarChart,
      label: 'Progress',
      description: 'Track your learning'
    },
    {
      path: '/app/settings',
      icon: FiSettings,
      label: 'Settings',
      description: 'Preferences'
    }
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-content">
        <nav className="sidebar-nav">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path ||
              (item.path !== '/app/' && location.pathname.startsWith(item.path));
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`sidebar-item ${isActive ? 'active' : ''}`}
              >
                <div className="sidebar-item-icon">
                  <Icon />
                </div>
                <div className="sidebar-item-content">
                  <span className="sidebar-item-label">{item.label}</span>
                  <span className="sidebar-item-description">{item.description}</span>
                </div>
              </Link>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-section">
            <h3 className="sidebar-section-title">Quick Actions</h3>
            <div className="quick-actions">
              <Link to="/app/bookmarks" className="quick-action-btn">
                <FiBookmark />
                <span>Bookmarks</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;