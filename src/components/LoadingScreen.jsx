import React from 'react';
import { motion } from 'framer-motion';
import { Hotel } from 'lucide-react';

const LoadingScreen = ({ message = "Preparing your stay..." }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'var(--bg-deep)',
        zIndex: 10000,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '2rem'
      }}
    >
      <div style={{ position: 'relative' }}>
        {/* Outer Glow Ring */}
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          style={{
            position: 'absolute',
            top: '-20px',
            left: '-20px',
            right: '-20px',
            bottom: '-20px',
            borderRadius: '50%',
            background: 'var(--primary-glow)',
            filter: 'blur(20px)',
            zIndex: -1
          }}
        />
        
        {/* Center Logo */}
        <motion.div
          animate={{ 
            y: [0, -10, 0],
            rotateY: [0, 180, 360]
          }}
          transition={{ 
            repeat: Infinity, 
            duration: 3, 
            ease: "easeInOut" 
          }}
          style={{
            background: 'var(--primary)',
            padding: '1.5rem',
            borderRadius: '24px',
            boxShadow: '0 10px 40px rgba(0,0,0,0.5)'
          }}
        >
          <Hotel size={48} color="#000" />
        </motion.div>
      </div>

      <div style={{ textAlign: 'center' }}>
        <motion.h2 
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 2 }}
          style={{ 
            fontSize: '1.8rem', 
            fontWeight: 700, 
            marginBottom: '0.5rem',
            background: 'linear-gradient(to right, #fff, var(--primary), #fff)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}
        >
          {message}
        </motion.h2>
        <p style={{ color: 'var(--text-dim)', fontSize: '1rem', letterSpacing: '1px' }}>LUXESTAY HOTELS & RESORTS</p>
      </div>

      {/* Progress Bar Line */}
      <div style={{ width: '200px', height: '2px', background: 'rgba(255,255,255,0.1)', borderRadius: '10px', overflow: 'hidden' }}>
        <motion.div 
          initial={{ x: '-100%' }}
          animate={{ x: '100%' }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          style={{
            width: '100%',
            height: '100%',
            background: 'var(--primary)'
          }}
        />
      </div>
    </motion.div>
  );
};

export default LoadingScreen;
