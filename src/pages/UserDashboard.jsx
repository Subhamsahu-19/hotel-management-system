import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Star, MapPin, Receipt, Clock, User as UserIcon, Heart } from 'lucide-react';

const UserDashboard = () => {
  const [myBookings, setMyBookings] = useState([]);

  useEffect(() => {
    // In a real app, we'd filter by the currently logged-in user's ID
    const savedBookings = JSON.parse(localStorage.getItem('hotel-bookings')) || [];
    setMyBookings(savedBookings);
  }, []);

  return (
    <div className="container fade-in" style={{ padding: '4rem 2rem' }}>
      {/* User Hero Section */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4rem' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Welcome back, <span style={{ color: 'var(--primary)' }}>Guest</span></h1>
          <p style={{ color: 'var(--text-dim)' }}>Manage your personal reservations and luxury preferences.</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <div className="glass" style={{ padding: '1rem 1.5rem', borderRadius: '16px', textAlign: 'center' }}>
            <div style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '1.2rem' }}>250</div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>Loyalty Points</div>
          </div>
          <div className="glass" style={{ padding: '1rem 1.5rem', borderRadius: '16px', textAlign: 'center' }}>
            <div style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '1.2rem' }}>Gold</div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>Membership</div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '3rem' }}>
        {/* Left Side: My Stays */}
        <div>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '2rem' }}>
            <Calendar size={24} color="var(--primary)" /> My Recent Stays
          </h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {myBookings.length > 0 ? myBookings.map((booking, i) => (
              <motion.div 
                key={booking._id} 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass" 
                style={{ padding: '2rem', borderRadius: '24px', display: 'flex', gap: '2rem' }}
              >
                <div style={{ width: '150px', height: '100px', borderRadius: '16px', overflow: 'hidden' }}>
                  <img src={booking.room?.image} alt={booking.room?.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <h4 style={{ fontSize: '1.2rem' }}>{booking.room?.name}</h4>
                    <span style={{ padding: '0.3rem 0.8rem', background: 'rgba(34, 197, 94, 0.2)', color: '#22c55e', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 600 }}>CONFIRMED</span>
                  </div>
                  <div style={{ display: 'flex', gap: '1.5rem', color: 'var(--text-dim)', fontSize: '0.9rem' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <Clock size={16}/> {new Date(booking.checkIn).toLocaleDateString()}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <Receipt size={16}/> Paid ${booking.totalPrice}
                    </span>
                  </div>
                </div>
              </motion.div>
            )) : (
              <div className="glass" style={{ padding: '4rem', borderRadius: '24px', textAlign: 'center', color: 'var(--text-dim)' }}>
                You haven't made any reservations yet.
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="glass" style={{ padding: '2rem', borderRadius: '24px' }}>
            <h4 style={{ marginBottom: '1.5rem' }}>Guest Services</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                { icon: <Star size={18}/>, text: 'Special Requests' },
                { icon: <MapPin size={18}/>, text: 'Location Guide' },
                { icon: <UserIcon size={18}/>, text: 'Profile Settings' },
                { icon: <Heart size={18}/>, text: 'Saved Preferences' }
              ].map((item, i) => (
                <div 
                  key={i} 
                  className="glass-hover"
                  style={{ padding: '1rem', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer' }}
                >
                  <span style={{ color: 'var(--primary)' }}>{item.icon}</span>
                  <span style={{ fontSize: '0.9rem' }}>{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="btn-primary" style={{ height: '56px', justifyContent: 'center', cursor: 'pointer' }}>
            Upgrade Membership
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
