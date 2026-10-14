import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

const Settings = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="container" style={{ padding: '1rem' }}>
      <h1 className="page-title">Settings</h1>
      <p className="page-subtitle">Customize your preferences</p>

      <div className="card" style={{ marginTop: '1rem' }}>
        <h3>Appearance</h3>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 12 }}>
          <div>
            <div style={{ fontWeight: 600 }}>Theme</div>
            <div style={{ color: 'var(--text-secondary)' }}>Switch between light and dark mode</div>
          </div>
          <label className="switch">
            <input type="checkbox" checked={theme === 'dark'} onChange={toggleTheme} />
            <span className="slider round"></span>
          </label>
        </div>
      </div>
    </div>
  );
};

export default Settings;


