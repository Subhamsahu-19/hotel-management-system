import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star, ShieldCheck, Clock } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section style={{ height: '80vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(rgba(10,12,16,0.6), rgba(10,12,16,0.9)), url("https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=1600")', backgroundSize: 'cover', backgroundPosition: 'center', zIndex: -1 }}></div>
        
        <div className="container">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            style={{ maxWidth: '600px' }}
          >
            <h1 style={{ fontSize: '4.5rem', lineHeight: 1.1, marginBottom: '1.5rem', fontWeight: 700 }}>
              Experience <span style={{ color: 'var(--primary)' }}>Pure Luxury</span> In Every Detail.
            </h1>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-dim)', marginBottom: '2.5rem' }}>
              Discover a world of elegance and comfort. From breathtaking views to world-class amenities, your perfect stay awaits at LuxeStay.
            </p>
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              <button onClick={() => navigate('/rooms')} className="btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                Explore Rooms <ArrowRight size={20}/>
              </button>
              <button onClick={() => navigate('/dashboard')} className="btn-outline" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                Manage Bookings
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '8rem 0', background: 'var(--bg-deep)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
            <h2 className="section-title">Why Choose LuxeStay?</h2>
            <p style={{ color: 'var(--text-dim)', maxWidth: '600px', margin: '0 auto' }}>We provide more than just a room; we provide an unforgettable experience tailored to your needs.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '3rem' }}>
            {[
              { icon: <Star size={32}/>, title: '5-Star Quality', desc: 'Consistently rated as one of the best luxury hotels in the region.' },
              { icon: <ShieldCheck size={32}/>, title: 'Ultimate Security', desc: 'Advanced security systems and professional staff 24/7.' },
              { icon: <Clock size={32}/>, title: '24/7 Service', desc: 'Our concierge and room service are always available for you.' }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="glass" 
                style={{ padding: '3rem', borderRadius: '24px', textAlign: 'center' }}
              >
                <div style={{ color: 'var(--primary)', marginBottom: '1.5rem', display: 'inline-block' }}>
                  {feature.icon}
                </div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{feature.title}</h3>
                <p style={{ color: 'var(--text-dim)' }}>{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
