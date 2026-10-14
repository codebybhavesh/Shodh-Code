import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import ProtectedRoute from './components/ProtectedRoute';
import './App.css';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import Problems from './pages/Problems';
import AddProblem from './pages/AddProblem';
import Progress from './pages/Progress';
import Recommendations from './pages/Recommendations';
import Login from './pages/Login';
import Register from './pages/Register';
import Bookmarks from './pages/Bookmarks';
import Settings from './pages/Settings';

function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <Router>
          <div className="app">
            <Routes>
              {/* Public routes */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Protected app routes */}
              <Route
                path="/app/*"
                element={
                  <ProtectedRoute>
                    <Navbar />
                    <div className="app-content">
                      <Sidebar />
                      <main className="main-content">
                        <Routes>
                          <Route path="/" element={<Dashboard />} />
                          <Route path="/problems" element={<Problems />} />
                          <Route path="/add-problem" element={<AddProblem />} />
                          <Route path="/bookmarks" element={<Bookmarks />} />
                          <Route path="/progress" element={<Progress />} />
                          <Route path="/recommendations" element={<Recommendations />} />
                          <Route path="/settings" element={<Settings />} />
                        </Routes>
                      </main>
                    </div>
                  </ProtectedRoute>
                }
              />

              {/* Redirect legacy bare paths to /app/ equivalents */}
              <Route path="/dashboard" element={<Navigate to="/app/" replace />} />
              <Route path="/problems" element={<Navigate to="/app/problems" replace />} />
              <Route path="/add-problem" element={<Navigate to="/app/add-problem" replace />} />
              <Route path="/bookmarks" element={<Navigate to="/app/bookmarks" replace />} />
              <Route path="/progress" element={<Navigate to="/app/progress" replace />} />
              <Route path="/recommendations" element={<Navigate to="/app/recommendations" replace />} />
              <Route path="/settings" element={<Navigate to="/app/settings" replace />} />
            </Routes>
          </div>
        </Router>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;