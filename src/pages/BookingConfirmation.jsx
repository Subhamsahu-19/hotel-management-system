import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle, Calendar, CreditCard, Home } from 'lucide-react';
import { motion } from 'framer-motion';

const BookingConfirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { booking } = location.state || {};

  if (!booking) {
    return (
      <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>
        <h2>No booking details found.</h2>
        <button onClick={() => navigate('/')} className="btn-primary" style={{ marginTop: '2rem' }}>Go Home</button>
      </div>
    );
  }

  return (
    <div className="container fade-in" style={{ padding: '6rem 2rem', maxWidth: '700px' }}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass" 
        style={{ padding: '4rem', borderRadius: '32px', textAlign: 'center' }}
      >
        <div style={{ display: 'inline-flex', background: 'rgba(34, 197, 94, 0.2)', padding: '1.5rem', borderRadius: '50%', marginBottom: '2rem' }}>
          <CheckCircle size={60} color="#22c55e" />
        </div>
        
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Booking Confirmed!</h1>
        <p style={{ color: 'var(--text-dim)', fontSize: '1.1rem', marginBottom: '3rem' }}>
          Thank you, {booking.guestName}. Your reservation has been successfully placed and is now being processed.
        </p>

        <div style={{ textAlign: 'left', background: 'rgba(255,255,255,0.05)', padding: '2rem', borderRadius: '20px', marginBottom: '3rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <Calendar size={24} color="var(--primary)" />
            <div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>Stay Dates</div>
              <div style={{ fontWeight: 600 }}>{new Date(booking.checkIn).toLocaleDateString()} - {new Date(booking.checkOut).toLocaleDateString()}</div>
            </div>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <CreditCard size={24} color="var(--primary)" />
            <div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>Total Amount Paid</div>
              <div style={{ fontWeight: 700, fontSize: '1.2rem', color: 'var(--primary)' }}>${booking.totalPrice}</div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <button onClick={() => navigate('/dashboard')} className="glass" style={{ padding: '1rem 2rem', borderRadius: '12px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            View Dashboard
          </button>
          <button onClick={() => navigate('/')} className="btn-primary" style={{ padding: '1rem 2rem', borderRadius: '12px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Home size={18} /> Back to Home
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default BookingConfirmation;
