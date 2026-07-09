import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CreditCard, ShieldCheck, Lock, ChevronRight, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { booking } = location.state || {};
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card'); // 'card' or 'qr'

  if (!booking) {
    return (
      <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>
        <h2>Session expired. Please try booking again.</h2>
        <button onClick={() => navigate('/rooms')} className="btn-primary" style={{ marginTop: '2rem' }}>Back to Rooms</button>
      </div>
    );
  }

  const handlePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      navigate('/booking-confirmation', { state: { booking } });
    }, 2500);
  };

  return (
    <div className="container fade-in" style={{ padding: '4rem 2rem', maxWidth: '1000px' }}>
      <h1 className="section-title" style={{ textAlign: 'left', marginBottom: '3rem' }}>Secure Checkout</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '3rem' }}>
        {/* Left Side: Payment Methods */}
        <div>
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
            <button 
              onClick={() => setPaymentMethod('card')}
              className={paymentMethod === 'card' ? 'btn-primary' : 'glass'}
              style={{ flex: 1, padding: '1rem', borderRadius: '12px', fontWeight: 600 }}
            >
              Credit Card
            </button>
            <button 
              onClick={() => setPaymentMethod('qr')}
              className={paymentMethod === 'qr' ? 'btn-primary' : 'glass'}
              style={{ flex: 1, padding: '1rem', borderRadius: '12px', fontWeight: 600 }}
            >
              Scan & Pay (QR)
            </button>
          </div>

          <div className="glass" style={{ padding: '2.5rem', borderRadius: '24px', marginBottom: '2rem' }}>
            <AnimatePresence mode="wait">
              {paymentMethod === 'card' ? (
                <motion.div 
                  key="card"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                      <CreditCard size={24} color="var(--primary)" /> Card Details
                    </h3>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" height="20" alt="Visa" />
                      <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" height="20" alt="Mastercard" />
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <label style={{ fontSize: '0.85rem', color: 'var(--text-dim)' }}>Cardholder Name</label>
                      <input className="glass" style={{ width: '100%', padding: '1rem', borderRadius: '12px', color: '#fff', border: '1px solid var(--glass-border)' }} placeholder="e.g. JOHN DOE" />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <label style={{ fontSize: '0.85rem', color: 'var(--text-dim)' }}>Card Number</label>
                      <input className="glass" style={{ width: '100%', padding: '1rem', borderRadius: '12px', color: '#fff', border: '1px solid var(--glass-border)' }} placeholder="4444 4444 4444 4444" />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                      <input className="glass" style={{ padding: '1rem', borderRadius: '12px', color: '#fff', border: '1px solid var(--glass-border)' }} placeholder="MM / YY" />
                      <input className="glass" style={{ padding: '1rem', borderRadius: '12px', color: '#fff', border: '1px solid var(--glass-border)' }} placeholder="CVV" />
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  key="qr"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  style={{ textAlign: 'center' }}
                >
                  <h3 style={{ marginBottom: '1.5rem' }}>Scan QR Code to Pay</h3>
                  <div className="glass" style={{ display: 'inline-block', padding: '1.5rem', borderRadius: '20px', background: '#fff', marginBottom: '1.5rem' }}>
                    <img 
                      src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=luxestay@bank&pn=LuxeStay%20Hotels&am=250&cu=USD" 
                      alt="Payment QR Code" 
                      style={{ display: 'block', width: '200px', height: '200px' }}
                    />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <p style={{ fontWeight: 600 }}>Amount to pay: <span style={{ color: 'var(--primary)' }}>${booking.totalPrice}</span></p>
                    <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>Scan with PhonePe, Google Pay, or any UPI app.</p>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '1rem' }}>
                      <img src="https://upload.wikimedia.org/wikipedia/commons/e/e1/UPI-Logo-vector.svg" height="25" alt="UPI" />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-dim)', fontSize: '0.9rem' }}>
            <ShieldCheck size={20} color="#22c55e" />
            Your payment is encrypted and secured by SSL.
          </div>
        </div>

        {/* Right Side: Order Summary */}
        <div>
          <div className="glass" style={{ padding: '2rem', borderRadius: '24px', position: 'sticky', top: '2rem' }}>
            <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>Order Summary</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-dim)' }}>Room Space</span>
                <span style={{ fontWeight: 600 }}>{booking.room?.name}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-dim)' }}>Duration</span>
                <span>{new Date(booking.checkIn).toLocaleDateString()} - {new Date(booking.checkOut).toLocaleDateString()}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-dim)' }}>Base Price</span>
                <span>${booking.room?.price}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-dim)' }}>Tax & Fees</span>
                <span>$25.00</span>
              </div>
            </div>

            <div style={{ borderTop: '2px solid var(--glass-border)', paddingTop: '1.5rem', marginBottom: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.5rem', fontWeight: 700 }}>
                <span>Total Amount</span>
                <span style={{ color: 'var(--primary)' }}>${booking.totalPrice}</span>
              </div>
            </div>

            <button 
              onClick={handlePayment} 
              disabled={isProcessing}
              className="btn-primary" 
              style={{ width: '100%', height: '60px', fontSize: '1.1rem', justifyContent: 'center' }}
            >
              {isProcessing ? (
                <motion.span 
                  animate={{ opacity: [1, 0.5, 1] }}
                  transition={{ repeat: Infinity, duration: 1 }}
                >
                  Processing...
                </motion.span>
              ) : (
                <>Complete Payment <ChevronRight size={20}/></>
              )}
            </button>

            <p style={{ textAlign: 'center', color: 'var(--text-dim)', fontSize: '0.8rem', marginTop: '1.5rem' }}>
              By clicking "Complete Payment", you agree to LuxeStay's Terms of Service and Cancellation Policy.
            </p>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isProcessing && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(10,12,16,0.95)', zIndex: 9999, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '2rem' }}
          >
            <div className="loader"></div>
            <div style={{ textAlign: 'center' }}>
              <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Authorizing...</h2>
              <p style={{ color: 'var(--text-dim)' }}>Please do not refresh the page or click back button.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Payment;
