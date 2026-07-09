import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Image as ImageIcon, DollarSign, Type, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const AddRoom = () => {
  const navigate = useNavigate();
  const [roomData, setRoomData] = useState({
    name: '',
    price: '',
    type: 'Standard',
    capacity: 2,
    image: '',
    amenities: []
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const currentRooms = JSON.parse(localStorage.getItem('hotel-rooms')) || [];
    const newRoom = {
      ...roomData,
      _id: Date.now().toString(),
      price: Number(roomData.price),
      description: `A beautiful ${roomData.type} room for ${roomData.capacity} people.`
    };
    localStorage.setItem('hotel-rooms', JSON.stringify([...currentRooms, newRoom]));
    alert('Room added to local storage successfully!');
    navigate('/rooms');
  };

  return (
    <div className="container fade-in" style={{ padding: '4rem 2rem', maxWidth: '800px' }}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass" 
        style={{ padding: '3rem', borderRadius: '32px' }}
      >
        <h2 style={{ fontSize: '2rem', marginBottom: '2rem', textAlign: 'center' }}>Add New Inventory</h2>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>Room Name</label>
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary)' }}><Type size={18}/></span>
                <input required className="glass" style={{ width: '100%', padding: '0.8rem 1rem 0.8rem 2.8rem', borderRadius: '12px', color: '#fff', border: '1px solid var(--glass-border)' }} placeholder="e.g. Royal Imperial Suite" value={roomData.name} onChange={(e) => setRoomData({...roomData, name: e.target.value})} />
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>Price per Night ($)</label>
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary)' }}><DollarSign size={18}/></span>
                <input required type="number" className="glass" style={{ width: '100%', padding: '0.8rem 1rem 0.8rem 2.8rem', borderRadius: '12px', color: '#fff', border: '1px solid var(--glass-border)' }} placeholder="250" value={roomData.price} onChange={(e) => setRoomData({...roomData, price: e.target.value})} />
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>Room Type</label>
              <select className="glass" style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: '12px', color: '#fff', border: '1px solid var(--glass-border)', appearance: 'none' }} value={roomData.type} onChange={(e) => setRoomData({...roomData, type: e.target.value})}>
                <option value="Standard">Standard</option>
                <option value="Deluxe">Deluxe</option>
                <option value="Suite">Suite</option>
                <option value="Family">Family</option>
              </select>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>Capacity</label>
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary)' }}><Users size={18}/></span>
                <input required type="number" className="glass" style={{ width: '100%', padding: '0.8rem 1rem 0.8rem 2.8rem', borderRadius: '12px', color: '#fff', border: '1px solid var(--glass-border)' }} placeholder="2" value={roomData.capacity} onChange={(e) => setRoomData({...roomData, capacity: e.target.value})} />
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>Image URL</label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary)' }}><ImageIcon size={18}/></span>
              <input className="glass" style={{ width: '100%', padding: '0.8rem 1rem 0.8rem 2.8rem', borderRadius: '12px', color: '#fff', border: '1px solid var(--glass-border)' }} placeholder="https://unsplash.com/..." value={roomData.image} onChange={(e) => setRoomData({...roomData, image: e.target.value})} />
            </div>
          </div>

          <button type="submit" className="btn-primary" style={{ marginTop: '1rem', justifyContent: 'center', height: '56px', fontSize: '1.1rem' }}>
            <Plus size={20}/> Create Room Entry
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default AddRoom;
