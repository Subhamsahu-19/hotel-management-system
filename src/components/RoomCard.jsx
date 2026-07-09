//import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Wifi, Wind, Coffee } from 'lucide-react';
import { motion } from 'framer-motion';

const RoomCard = ({ room }) => {
  const navigate = useNavigate();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -10 }}
      className="glass" 
      style={{ borderRadius: '16px', overflow: 'hidden', transition: 'var(--transition)' }}
    >
      <div style={{ height: '240px', background: `linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.6)), url(${room.image || 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=800'})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
      </div>
      <div style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
          <div>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '0.2rem' }}>{room.name}</h3>
            <span style={{ color: 'var(--primary)', fontWeight: 600 }}>${room.price} / night</span>
          </div>
          <div className="glass" style={{ padding: '0.4rem 0.8rem', borderRadius: '20px', fontSize: '0.8rem' }}>
            {room.type}
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', color: 'var(--text-dim)' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.9rem' }}><Users size={16}/> {room.capacity}</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.9rem' }}><Wifi size={16}/> Free</span>
          {room.amenities?.includes('AC') && <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.9rem' }}><Wind size={16}/> AC</span>}
          {room.amenities?.includes('BF') && <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.9rem' }}><Coffee size={16}/> Breakfast</span>}
        </div>

        <button 
          onClick={() => navigate(`/book/${room.id}`)}
          className="btn-primary" 
          style={{ width: '100%', justifyContent: 'center' }}
        >
          Book Now
        </button>
      </div>
    </motion.div>
  );
};

export default RoomCard;
