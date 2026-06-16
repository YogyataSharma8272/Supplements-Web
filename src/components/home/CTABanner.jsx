import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function CTABanner() {
  return (
    <section style={{
      padding: '100px 24px',
      background: 'linear-gradient(135deg, var(--navy) 0%, var(--navy-3) 50%, var(--navy) 100%)',
      borderTop: '1px solid rgba(192,198,204,0.08)',
      textAlign: 'center',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '600px', height: '600px',
        background: 'radial-gradient(circle, rgba(192,198,204,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <p style={{ color: 'var(--accent)', fontSize: '12px', fontWeight: '600', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '24px' }}>
          Start Your Journey
        </p>
        <h2 style={{ fontSize: 'clamp(32px, 5vw, 64px)', fontWeight: '900', color: 'var(--white)', lineHeight: '1.1', marginBottom: '24px' }}>
          Ready to Unlock Your <br />
          <span style={{
            background: 'linear-gradient(135deg, var(--accent-dark), var(--accent))',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'
          }}>Peak Performance?</span>
        </h2>
        <p style={{ color: 'var(--muted)', fontSize: '16px', maxWidth: '500px', margin: '0 auto 40px', lineHeight: '1.7' }}>
          Join thousands of high-performers who trust Radiant Web for their daily supplementation.
        </p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/shop" style={{
            background: 'linear-gradient(135deg, var(--accent-dark), var(--accent))',
            color: 'var(--navy)', padding: '16px 40px', borderRadius: '4px',
            fontWeight: '700', fontSize: '13px', letterSpacing: '2px', textTransform: 'uppercase',
            display: 'flex', alignItems: 'center', gap: '8px',
            boxShadow: '0 8px 30px rgba(16,24,40,0.6)',
          }}>Shop All Formulas <ArrowRight size={16} /></Link>
          <Link to="/about" style={{
            background: 'transparent', color: 'var(--accent)',
            border: '1px solid rgba(192,198,204,0.4)',
            padding: '16px 40px', borderRadius: '4px',
            fontWeight: '600', fontSize: '13px', letterSpacing: '2px', textTransform: 'uppercase',
          }}>Our Science</Link>
        </div>
        <div style={{ display: 'flex', gap: '32px', justifyContent: 'center', marginTop: '48px', flexWrap: 'wrap' }}>
          {['Free Shipping Over $50', '30-Day Money-Back Guarantee', 'Third-Party Tested'].map((t, i) => (
            <span key={i} style={{ color: 'var(--muted)', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ color: 'var(--accent)' }}>✓</span> {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}