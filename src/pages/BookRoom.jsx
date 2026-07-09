import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import BookingForm from '../components/BookingForm';
import LoadingScreen from '../components/LoadingScreen';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';

const BookRoom = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [room, setRoom] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const rooms = JSON.parse(localStorage.getItem('hotel-rooms')) || [];
    const selectedRoom = rooms.find(r => 
      String(r._id) === String(id) || 
      String(r.id) === String(id)
    );
    
    if (selectedRoom) {
      setRoom(selectedRoom);
    } else {
      const timeout = setTimeout(() => {
        if (!selectedRoom) {
          navigate('/rooms');
        }
      }, 1500);
      return () => clearTimeout(timeout);
    }
  }, [id]); // Removed navigate for stability

  const handleBooking = (bookingData) => {
    setIsLoading(true);
    
    // Simulate loading for 2 seconds before showing payment
    setTimeout(() => {
      try {
        const bookings = JSON.parse(localStorage.getItem('hotel-bookings')) || [];
        const activeUser = JSON.parse(localStorage.getItem('active-user')) || { name: 'Guest' };
        
        const newBooking = {
          ...bookingData,
          _id: Date.now().toString(),
          roomId: id,
          room: room, 
          user: activeUser, // Tag booking with user info
          totalPrice: room.price + 25,
          createdAt: new Date().toISOString()
        };
        
        const updatedBookings = [...bookings, newBooking];
        localStorage.setItem('hotel-bookings', JSON.stringify(updatedBookings));
        
        setIsLoading(false); // Clear loading state just in case
        navigate('/payment', { state: { booking: newBooking } });
      } catch (error) {
        console.error("Booking error:", error);
        setIsLoading(false);
        alert("Something went wrong. Please try again.");
      }
    }, 2000);
  };

  if (!room) return <LoadingScreen message="Fetching room details..." />;

  return (
    <>
      <AnimatePresence>
        {isLoading && <LoadingScreen message="Securing your reservation..." />}
      </AnimatePresence>

      <div className="container fade-in" style={{ padding: '4rem 2rem' }}>
        <button 
          onClick={() => navigate('/rooms')} 
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', marginBottom: '2rem', fontWeight: 600 }}
        >
          <ChevronLeft size={20}/> Back to Rooms
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '3rem' }}>
          <div>
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              style={{ borderRadius: '24px', overflow: 'hidden', height: '400px', marginBottom: '2rem' }}
            >
              <img src={room.image} alt={room.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </motion.div>
            
            <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{room.name}</h1>
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
              <span className="glass" style={{ padding: '0.5rem 1rem', borderRadius: '12px', fontSize: '0.9rem' }}>{room.type} Class</span>
              <span className="glass" style={{ padding: '0.5rem 1rem', borderRadius: '12px', fontSize: '0.9rem' }}>Max {room.capacity} Guests</span>
            </div>
            <p style={{ color: 'var(--text-dim)', fontSize: '1.1rem', lineHeight: '1.8' }}>
              Experience unparalleled comfort in our {room.name}. This room features premium bedding, a spacious layout, and all the modern amenities you need for a relaxing stay. Enjoy the sophisticated ambiance and our dedicated 24/7 service.
            </p>
          </div>

          <div>
            <BookingForm room={room} onComplete={handleBooking} />
            
            <div className="glass" style={{ marginTop: '2rem', padding: '1.5rem', borderRadius: '16px' }}>
              <h4 style={{ marginBottom: '1rem' }}>Booking Summary</h4>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ color: 'var(--text-dim)' }}>Base Price</span>
                <span>${room.price}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ color: 'var(--text-dim)' }}>Service Fee</span>
                <span>$25</span>
              </div>
              <hr style={{ border: 'none', borderTop: '1px solid var(--glass-border)', margin: '1rem 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.2rem' }}>
                <span>Total</span>
                <span style={{ color: 'var(--primary)' }}>${room.price + 25}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BookRoom;
