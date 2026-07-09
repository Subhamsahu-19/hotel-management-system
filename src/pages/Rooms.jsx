import React, { useState, useEffect } from 'react';
import RoomCard from '../components/RoomCard';
import { motion } from 'framer-motion';

const Rooms = () => {
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    const savedRooms = JSON.parse(localStorage.getItem('hotel-rooms')) || [
      { _id: '1', name: 'Standard Suite', price: 150, type: 'Suite', capacity: 2, amenities: ['AC', 'Wifi'], image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=800', description: 'Experience pure comfort in our standard suite.' },
      { _id: '2', name: 'Deluxe Ocean View', price: 300, type: 'Deluxe', capacity: 2, amenities: ['AC', 'Wifi', 'BF'], image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&q=80&w=800', description: 'Breathtaking ocean views from your balcony.' },
      { _id: '3', name: 'Family Royal Wing', price: 450, type: 'Family', capacity: 4, amenities: ['AC', 'Wifi', 'BF'], image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=800', description: 'Perfect for the whole family.' },
      { _id: '4', name: 'Penthouse Presidential', price: 850, type: 'Luxe', capacity: 2, amenities: ['AC', 'Wifi', 'BF', 'Bar'], image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&q=80&w=800', description: 'The ultimate luxury experience.' }
    ];
    setRooms(savedRooms);
    if (!localStorage.getItem('hotel-rooms')) {
      localStorage.setItem('hotel-rooms', JSON.stringify(savedRooms));
    }
  }, []);

  return (
    <div className="container fade-in" style={{ padding: '4rem 2rem' }}>
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ textAlign: 'center', marginBottom: '4rem' }}
      >
        <h1 className="section-title">Available Accommodations</h1>
        <p style={{ color: 'var(--text-dim)' }}>Select from our wide range of meticulously designed rooms.</p>
      </motion.div>

      <div className="room-grid">
        {rooms.map((room, index) => (
          <RoomCard key={room._id || room.id || index} room={room} />
        ))}
      </div>
    </div>
  );
};

export default Rooms;
