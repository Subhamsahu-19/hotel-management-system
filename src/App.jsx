import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Rooms from './pages/Rooms';
import AddRoom from './pages/AddRoom';
import BookRoom from './pages/BookRoom';
import AdminDashboard from './pages/AdminDashboard';
import Login from './pages/Login';
import Signup from './pages/Signup';
import BookingConfirmation from './pages/BookingConfirmation';
import Payment from './pages/Payment';
import UserDashboard from './pages/UserDashboard';
import './App.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(localStorage.getItem('isLoggedIn') === 'true');
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const handleLogin = () => {
    setIsAuthenticated(true);
    localStorage.setItem('isLoggedIn', 'true');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('isLoggedIn');
  };

  return (
    <Router>
      <div className="App">
        {isAuthenticated && <Navbar onLogout={handleLogout} theme={theme} toggleTheme={toggleTheme} />}
        <main>
          <Routes>
            <Route 
              path="/login" 
              element={!isAuthenticated ? <Login onLogin={handleLogin} /> : <Navigate to="/" />} 
            />
            <Route 
              path="/signup" 
              element={!isAuthenticated ? <Signup /> : <Navigate to="/" />} 
            />
            
            <Route 
              path="/" 
              element={isAuthenticated ? <Home /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/rooms" 
              element={isAuthenticated ? <Rooms /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/add-room" 
              element={isAuthenticated ? <AddRoom /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/book/:id" 
              element={isAuthenticated ? <BookRoom /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/dashboard" 
              element={isAuthenticated ? <UserDashboard /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/admin" 
              element={isAuthenticated ? <AdminDashboard /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/booking-confirmation" 
              element={isAuthenticated ? <BookingConfirmation /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/payment" 
              element={isAuthenticated ? <Payment /> : <Navigate to="/login" />} 
            />
          </Routes>
        </main>
        
        {isAuthenticated && (
          <footer className="glass" style={{ marginTop: '5rem', padding: '4rem 0', borderTop: '1px solid var(--glass-border)' }}>
            <div className="container" style={{ textAlign: 'center' }}>
              <span style={{ fontSize: '1.4rem', fontWeight: 700, color: '#fff', marginBottom: '1rem', display: 'block' }}>Luxe<span style={{ color: 'var(--primary)' }}>Stay</span></span>
              <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>© 2026 LuxeStay Hotels & Resorts. All rights reserved.</p>
            </div>
          </footer>
        )}
      </div>
    </Router>
  );
}

export default App;
