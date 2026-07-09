import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, DollarSign, Bed, Calendar, 
  TrendingUp, Settings, Bell, Search,
  CheckCircle, AlertCircle, XCircle
} from 'lucide-react';

const AdminDashboard = () => {
  const [allBookings, setAllBookings] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [stats, setStats] = useState({ revenue: 0, guests: 0, occupancy: 0 });
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminPass, setAdminPass] = useState('');

  useEffect(() => {
    // Check if already logged in as admin in this session
    const activeUser = JSON.parse(localStorage.getItem('active-user'));
    if (activeUser?.role === 'admin') {
      setIsAdminAuthenticated(true);
    }

    const bookings = JSON.parse(localStorage.getItem('hotel-bookings')) || [];
    const savedRooms = JSON.parse(localStorage.getItem('hotel-rooms')) || [];
    
    setAllBookings(bookings);
    setRooms(savedRooms);

    const rev = bookings.reduce((acc, curr) => acc + (curr.totalPrice || 0), 0);
    const occ = savedRooms.length > 0 ? Math.round((bookings.length / savedRooms.length) * 100) : 0;
    
    setStats({
      revenue: rev,
      guests: bookings.length * 2,
      occupancy: Math.min(occ, 100)
    });
  }, []);

  const handleAdminAuth = (e) => {
    e.preventDefault();
    if (adminPass === 'admin123') {
      setIsAdminAuthenticated(true);
    } else {
      alert("Invalid Admin Security Code!");
    }
  };

  if (!isAdminAuthenticated) {
    return (
      <div className="container" style={{ height: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass" 
          style={{ padding: '3rem', borderRadius: '32px', maxWidth: '400px', width: '100%', textAlign: 'center' }}
        >
          <div style={{ background: 'var(--primary)', padding: '1rem', borderRadius: '16px', display: 'inline-block', marginBottom: '1.5rem' }}>
            <Settings size={32} color="#000" />
          </div>
          <h2 style={{ marginBottom: '1rem' }}>Admin Security Gate</h2>
          <p style={{ color: 'var(--text-dim)', marginBottom: '2rem', fontSize: '0.9rem' }}>Please enter the administrator access code to proceed.</p>
          
          <form onSubmit={handleAdminAuth} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <input 
              type="password" 
              className="glass" 
              placeholder="Enter Admin Code" 
              style={{ width: '100%', padding: '1rem', borderRadius: '12px', border: '1px solid var(--glass-border)', color: '#fff', textAlign: 'center' }}
              value={adminPass}
              onChange={(e) => setAdminPass(e.target.value)}
            />
            <button className="btn-primary" style={{ height: '56px', justifyContent: 'center' }}>Verify & Unlock</button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="container fade-in" style={{ padding: '4rem 2rem' }}>
      {/* Admin Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Hotel <span style={{ color: 'var(--primary)' }}>Command Center</span></h1>
          <p style={{ color: 'var(--text-dim)' }}>Managed by Administrator | System Online</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <div className="glass-hover" style={{ padding: '0.8rem', borderRadius: '12px', cursor: 'pointer' }}><Search size={20}/></div>
          <div className="glass-hover" style={{ padding: '0.8rem', borderRadius: '12px', cursor: 'pointer', position: 'relative' }}>
            <Bell size={20}/>
            <span style={{ position: 'absolute', top: '5px', right: '5px', width: '8px', height: '8px', background: 'var(--primary)', borderRadius: '50%' }}></span>
          </div>
          <div className="glass-hover" style={{ padding: '0.8rem', borderRadius: '12px', cursor: 'pointer' }}><Settings size={20}/></div>
        </div>
      </div>

      {/* Analytics Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
        {[
          { label: 'Total Revenue', value: `$${stats.revenue.toLocaleString()}`, icon: <DollarSign/>, color: '#22c55e', trend: '+12.5%' },
          { label: 'Total Bookings', value: allBookings.length, icon: <Calendar/>, color: 'var(--primary)', trend: '+5.2%' },
          { label: 'Active Guests', value: stats.guests, icon: <Users/>, color: '#3b82f6', trend: '+8.1%' },
          { label: 'Occupancy Rate', value: `${stats.occupancy}%`, icon: <TrendingUp/>, color: '#a855f7', trend: '+2.4%' }
        ].map((item, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -5 }}
            className="glass" 
            style={{ padding: '2rem', borderRadius: '24px', borderLeft: `4px solid ${item.color}` }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <div style={{ color: item.color, background: `${item.color}22`, padding: '0.8rem', borderRadius: '12px' }}>{item.icon}</div>
              <span style={{ color: '#22c55e', fontSize: '0.8rem', fontWeight: 600 }}>{item.trend}</span>
            </div>
            <h3 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '0.3rem' }}>{item.value}</h3>
            <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>{item.label}</p>
          </motion.div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '3rem' }}>
        {/* Recent Operations */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <h3>Recent Booking Operations</h3>
            <button className="btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}>View All Reports</button>
          </div>
          <div className="glass" style={{ borderRadius: '24px', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead style={{ background: 'rgba(255,255,255,0.03)' }}>
                <tr>
                  <th style={{ padding: '1.5rem', color: 'var(--text-dim)', fontSize: '0.85rem' }}>GUEST</th>
                  <th style={{ padding: '1.5rem', color: 'var(--text-dim)', fontSize: '0.85rem' }}>ROOM TYPE</th>
                  <th style={{ padding: '1.5rem', color: 'var(--text-dim)', fontSize: '0.85rem' }}>AMOUNT</th>
                  <th style={{ padding: '1.5rem', color: 'var(--text-dim)', fontSize: '0.85rem' }}>STATUS</th>
                </tr>
              </thead>
              <tbody>
                {allBookings.length > 0 ? allBookings.slice(-5).reverse().map((booking) => (
                  <tr key={booking._id || Math.random()} style={{ borderTop: '1px solid var(--glass-border)' }}>
                    <td style={{ padding: '1.5rem' }}>
                      <div style={{ fontWeight: 600 }}>{booking.guestName || booking.name || 'Unknown Guest'}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--primary)' }}>Booked by: {booking.user?.name || 'Guest User'}</div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>ID: #{String(booking._id || '').slice(-6)}</div>
                    </td>
                    <td style={{ padding: '1.5rem' }}>{booking.room?.name || 'Hotel Room'}</td>
                    <td style={{ padding: '1.5rem', fontWeight: 600, color: 'var(--primary)' }}>${booking.totalPrice || 0}</td>
                    <td style={{ padding: '1.5rem' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#22c55e', fontSize: '0.85rem' }}>
                        <CheckCircle size={14}/> Paid & Confirmed
                      </span>
                    </td>
                  </tr>
                )) : (
                  <tr><td colSpan="4" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-dim)' }}>No operational data available.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Room Status Monitoring */}
        <div>
          <h3 style={{ marginBottom: '2rem' }}>Room Status Monitoring</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {rooms.slice(0, 6).map((room, i) => (
              <div key={room._id} className="glass" style={{ padding: '1.2rem', borderRadius: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '10px', overflow: 'hidden' }}>
                    <img src={room.image} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt=""/>
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{room.name}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>{room.type} Class</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.75rem', fontWeight: 600 }}>
                  {i % 3 === 0 ? (
                    <span style={{ color: '#f59e0b', display: 'flex', alignItems: 'center', gap: '3px' }}><AlertCircle size={14}/> Cleaning</span>
                  ) : (
                    <span style={{ color: '#22c55e', display: 'flex', alignItems: 'center', gap: '3px' }}><CheckCircle size={14}/> Ready</span>
                  )}
                </div>
              </div>
            ))}
          </div>
          <button className="btn-primary" style={{ width: '100%', marginTop: '2rem', height: '50px', fontSize: '0.9rem' }}>
            Modify Inventory Logic
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
