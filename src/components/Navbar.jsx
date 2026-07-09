import React from 'react';
import { NavLink } from 'react-router-dom';
import { Hotel, Home, Bed, PlusSquare, LayoutDashboard, LogOut, Sun, Moon } from 'lucide-react';

const Navbar = ({ onLogout, theme, toggleTheme }) => {
  return (
    <nav className="glass sticky-nav" style={{ position: 'sticky', top: 0, zIndex: 1000, padding: '1rem 0' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
          <div style={{ background: 'var(--primary)', padding: '0.5rem', borderRadius: '8px' }}>
            <Hotel color="#000" size={24} />
          </div>
          <span style={{ fontSize: '1.4rem', fontWeight: 700, color: '#fff' }}>Luxe<span style={{ color: 'var(--primary)' }}>Stay</span></span>
        </div>
        
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Home size={18} /> Home
          </NavLink>
          <NavLink to="/rooms" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Bed size={18} /> Rooms
          </NavLink>
          <NavLink to="/add-room" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <PlusSquare size={18} /> Add Room
          </NavLink>
          <NavLink to="/dashboard" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <LayoutDashboard size={18} /> Dashboard
          </NavLink>
          <NavLink to="/admin" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <LayoutDashboard size={18} color="var(--primary)" /> Admin
          </NavLink>

          <button 
            onClick={toggleTheme}
            style={{ 
              background: 'var(--glass-bg)', 
              border: '1px solid var(--glass-border)', 
              color: 'var(--primary)', 
              padding: '0.6rem', 
              borderRadius: '10px', 
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'var(--transition)' 
            }}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          
          <button 
            onClick={onLogout}
            style={{ 
              marginLeft: '1rem', 
              padding: '0.5rem 1rem', 
              borderRadius: '8px', 
              border: '1px solid rgba(255,77,77,0.3)', 
              color: '#ff4d4d',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.9rem',
              fontWeight: 600,
              transition: 'var(--transition)'
            }}
            onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,77,77,0.1)'}
            onMouseOut={(e) => e.currentTarget.style.background = 'none'}
          >
            <LogOut size={16} /> Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
