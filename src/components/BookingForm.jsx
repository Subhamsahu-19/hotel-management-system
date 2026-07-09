import React, { useState } from 'react';
import { Calendar, User, Mail, Phone, CreditCard } from 'lucide-react';

const BookingForm = ({ room, onComplete }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    checkIn: '',
    checkOut: '',
    guests: 1
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onComplete({
      ...formData,
      roomId: room.id,
      roomName: room.name,
      totalPrice: room.price * 1, // simplified
      bookingDate: new Date().toLocaleDateString()
    });
  };

  return (
    <form onSubmit={handleSubmit} className="glass" style={{ padding: '2rem', borderRadius: '20px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>Reserve Your Stay</h2>
      <p style={{ color: 'var(--text-dim)', marginBottom: '1rem' }}>Enter your details to confirm booking for {room?.name}.</p>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label style={{ fontSize: '0.9rem', color: 'var(--text-dim)' }}>Full Name</label>
          <div style={{ position: 'relative' }}>
            <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary)' }}><User size={18}/></span>
            <input 
              required
              type="text" 
              className="glass" 
              style={{ width: '100%', padding: '0.8rem 1rem 0.8rem 2.8rem', borderRadius: '10px', color: '#fff', border: '1px solid var(--glass-border)' }}
              placeholder="John Doe"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label style={{ fontSize: '0.9rem', color: 'var(--text-dim)' }}>Email Address</label>
          <div style={{ position: 'relative' }}>
            <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary)' }}><Mail size={18}/></span>
            <input 
              required
              type="email" 
              className="glass" 
              style={{ width: '100%', padding: '0.8rem 1rem 0.8rem 2.8rem', borderRadius: '10px', color: '#fff', border: '1px solid var(--glass-border)' }}
              placeholder="john@example.com"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label style={{ fontSize: '0.9rem', color: 'var(--text-dim)' }}>Check-in</label>
          <div style={{ position: 'relative' }}>
            <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary)' }}><Calendar size={18}/></span>
            <input 
              required
              type="date" 
              className="glass" 
              style={{ width: '100%', padding: '0.8rem 2.8rem 0.8rem 2.8rem', borderRadius: '10px', color: '#fff', border: '1px solid var(--glass-border)' }}
              value={formData.checkIn}
              onChange={(e) => setFormData({...formData, checkIn: e.target.value})}
            />
          </div>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label style={{ fontSize: '0.9rem', color: 'var(--text-dim)' }}>Check-out</label>
          <div style={{ position: 'relative' }}>
            <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary)' }}><Calendar size={18}/></span>
            <input 
              required
              type="date" 
              className="glass" 
              style={{ width: '100%', padding: '0.8rem 2.8rem 0.8rem 2.8rem', borderRadius: '10px', color: '#fff', border: '1px solid var(--glass-border)' }}
              value={formData.checkOut}
              onChange={(e) => setFormData({...formData, checkOut: e.target.value})}
            />
          </div>
        </div>
      </div>

      <button type="submit" className="btn-primary" style={{ marginTop: '1rem', justifyContent: 'center', gap: '0.8rem' }}>
        <CreditCard size={20}/> Confirm Selection
      </button>
    </form>
  );
};

export default BookingForm;
