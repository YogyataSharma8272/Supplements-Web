import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

const values = [
  { num: '01', title: 'Quality First', desc: 'Every batch undergoes rigorous third-party testing to ensure purity, potency, and safety.' },
  { num: '02', title: 'Full Transparency', desc: 'We disclose every ingredient and its source. No proprietary blends, no hidden additives.' },
  { num: '03', title: 'Scientific Excellence', desc: 'Our formulations are based on peer-reviewed research and clinical studies.' },
  { num: '04', title: 'Customer-Centric', desc: 'Your health goals are our priority. We provide personalized support and education.' },
  { num: '05', title: 'Continuous Innovation', desc: 'We constantly research new ingredients and delivery methods for better results.' },
  { num: '06', title: 'Community Impact', desc: 'We believe in giving back and supporting health initiatives in underserved communities.' },
];

const certifications = [
  'GMP Certified', 'FDA Registered', 'Third-Party Tested',
  'Non-GMO Verified', 'Gluten-Free', 'Vegan Friendly', 'ISO 9001', 'HACCP Certified',
];

const stats = [
  { num: '100K+', label: 'Happy Customers', sub: 'Worldwide' },
  { num: '50+', label: 'Products', sub: 'Science-backed' },
  { num: '99.9%', label: 'Satisfaction', sub: 'Verified reviews' },
  { num: '24/7', label: 'Support', sub: 'Always available' },
];

export default function About() {
  return (
    <div style={{ background: 'var(--navy)', minHeight: '100vh', paddingTop: '113px' }}>

      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, var(--navy) 0%, var(--navy-3) 50%, var(--navy) 100%)',
        borderBottom: '1px solid var(--navy-3)',
        padding: '80px 24px',
        textAlign: 'center',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%,-50%)',
          width: '600px', height: '400px',
          background: 'radial-gradient(circle, rgba(192,198,204,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <p style={{ color: 'var(--accent)', fontSize: '12px', fontWeight: '600', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '16px' }}>
          Pioneering Wellness Since 2020
        </p>
        <h1 style={{
          fontSize: 'clamp(40px, 6vw, 80px)', fontWeight: '900',
          color: 'var(--white)', lineHeight: '1.1', marginBottom: '24px',
        }}>
          About <span style={{
            background: 'linear-gradient(135deg, var(--accent-dark), var(--accent))',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          }}>RADIANT WEB</span>
        </h1>
        <p style={{ color: 'var(--muted)', fontSize: '18px', maxWidth: '600px', margin: '0 auto 48px', lineHeight: '1.7' }}>
          Pioneering the future of wellness through science-backed nutritional supplements that deliver real, measurable results.
        </p>

        {/* Stats */}
        <div style={{ display: 'flex', gap: '48px', justifyContent: 'center', flexWrap: 'wrap' }}>
          {stats.map((s, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '36px', fontWeight: '900', color: 'var(--accent)' }}>{s.num}</div>
              <div style={{ color: 'var(--white)', fontWeight: '600', fontSize: '14px' }}>{s.label}</div>
              <div style={{ color: 'var(--muted)', fontSize: '12px' }}>{s.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Our Story */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '100px 24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
          <div>
            <p style={{ color: 'var(--accent)', fontSize: '12px', fontWeight: '600', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '16px' }}>
              Our Story
            </p>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: '800', color: 'var(--white)', lineHeight: '1.2', marginBottom: '24px' }}>
              Born from a Gap <span style={{
                background: 'linear-gradient(135deg, var(--accent-dark), var(--accent))',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              }}>in the Industry</span>
            </h2>
            <p style={{ color: 'var(--muted)', fontSize: '15px', lineHeight: '1.8', marginBottom: '20px' }}>
              Founded in 2020, RADIANT WEB emerged from a simple yet powerful vision: to make premium, science-backed supplements accessible to everyone seeking optimal health and wellness.
            </p>
            <p style={{ color: 'var(--muted)', fontSize: '15px', lineHeight: '1.8', marginBottom: '32px' }}>
              Our team of biochemists and nutrition experts identified a critical gap — the disconnect between scientific research and consumer products. We set out to bridge that gap with radical transparency.
            </p>
            {['No proprietary blends', 'Full ingredient disclosure', 'Third-party tested every batch'].map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                <CheckCircle size={18} color="var(--accent)" />
                <span style={{ color: 'var(--gray-light)', fontSize: '14px' }}>{item}</span>
              </div>
            ))}
          </div>

          {/* Right side visual */}
          <div style={{ position: 'relative' }}>
            <div style={{
              background: 'linear-gradient(135deg, var(--navy-2) 0%, var(--navy-3) 100%)',
              border: '1px solid var(--border)',
              borderRadius: '12px', padding: '48px',
              textAlign: 'center',
            }}>
              <div style={{
                width: '80px', height: '80px', borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--accent-dark), var(--accent))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 24px',
                fontSize: '32px', fontWeight: '900', color: 'var(--navy)',
              }}>R</div>
              <h3 style={{ color: '#fff', fontWeight: '800', fontSize: '24px', marginBottom: '16px' }}>
                100,000+ Customers Served
              </h3>
              <p style={{ color: 'var(--muted)', fontSize: '14px', lineHeight: '1.7', marginBottom: '32px' }}>
                Across 40+ countries worldwide, our formulas are helping people achieve their peak performance every single day.
              </p>
              <div style={{ display: 'flex', gap: '24px', justifyContent: 'center' }}>
                {[['4.9★', 'Avg Rating'], ['40+', 'Countries'], ['2020', 'Founded']].map(([num, label], i) => (
                  <div key={i} style={{ textAlign: 'center' }}>
                    <div style={{ color: 'var(--accent)', fontWeight: '800', fontSize: '20px' }}>{num}</div>
                    <div style={{ color: 'var(--muted)', fontSize: '12px' }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mission & Vision */}
      <div style={{ background: 'var(--navy-2)', borderTop: '1px solid var(--navy-3)', borderBottom: '1px solid var(--navy-3)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '100px 24px' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <p style={{ color: 'var(--accent)', fontSize: '12px', fontWeight: '600', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '16px' }}>
              Purpose
            </p>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: '800', color: '#fff' }}>
              Mission & <span style={{
                background: 'linear-gradient(135deg, var(--accent-dark), var(--accent))',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              }}>Vision</span>
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
            {[
              { num: '01', title: 'Our Mission', desc: 'To empower individuals to achieve their optimal health potential through scientifically-validated, transparently-formulated nutritional supplements that deliver measurable results.' },
              { num: '02', title: 'Our Vision', desc: 'To become the world\'s most trusted supplement brand, recognized for setting industry standards in quality, transparency, and efficacy — where every product is backed by rigorous science.' },
            ].map((item, i) => (
              <div key={i} style={{
                background: 'var(--navy-2)', border: '1px solid var(--navy-3)',
                borderRadius: '8px', padding: '40px',
                borderTop: '3px solid var(--accent)',
              }}>
                <div style={{ color: 'var(--accent)', fontSize: '12px', fontWeight: '700', letterSpacing: '2px', marginBottom: '16px' }}>{item.num}</div>
                <h3 style={{ color: 'var(--white)', fontWeight: '800', fontSize: '22px', marginBottom: '16px' }}>{item.title}</h3>
                <p style={{ color: 'var(--muted)', fontSize: '15px', lineHeight: '1.8' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Core Values */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '100px 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <p style={{ color: 'var(--accent)', fontSize: '12px', fontWeight: '600', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '16px' }}>
            Core Values
          </p>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: '800', color: 'var(--white)' }}>
            The Principles That <span style={{
              background: 'linear-gradient(135deg, var(--accent-dark), var(--accent))',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>Guide Us</span>
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
          {values.map((v, i) => (
            <div key={i} style={{
              background: 'var(--navy-2)', border: '1px solid var(--navy-3)',
              borderRadius: '8px', padding: '32px', transition: 'all 0.3s',
            }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'rgba(192,198,204,0.3)';
                e.currentTarget.style.transform = 'translateY(-4px)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--navy-3)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <div style={{ color: 'var(--accent)', fontSize: '12px', fontWeight: '700', letterSpacing: '2px', marginBottom: '12px' }}>{v.num}</div>
              <h3 style={{ color: 'var(--white)', fontWeight: '700', fontSize: '18px', marginBottom: '12px' }}>{v.title}</h3>
              <p style={{ color: 'var(--muted)', fontSize: '14px', lineHeight: '1.7' }}>{v.desc}</p>
              <div style={{ marginTop: '20px', width: '32px', height: '2px', background: 'linear-gradient(90deg, var(--accent-dark), var(--accent))' }} />
            </div>
          ))}
        </div>
      </div>

      {/* Certifications */}
      <div style={{ background: 'var(--navy-2)', borderTop: '1px solid var(--navy-3)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '80px 24px', textAlign: 'center' }}>
          <p style={{ color: 'var(--accent)', fontSize: '12px', fontWeight: '600', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '16px' }}>
            Certified Excellence
          </p>
          <h2 style={{ fontSize: 'clamp(24px, 3vw, 40px)', fontWeight: '800', color: 'var(--white)', marginBottom: '48px' }}>
            Industry-Leading <span style={{
              background: 'linear-gradient(135deg, var(--accent-dark), var(--accent))',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>Standards</span>
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', justifyContent: 'center', marginBottom: '60px' }}>
            {certifications.map((cert, i) => (
              <span key={i} style={{
                padding: '12px 24px', borderRadius: '4px',
                border: '1px solid rgba(192,198,204,0.12)',
                color: 'var(--accent)', fontSize: '13px', fontWeight: '600',
                letterSpacing: '1px', background: 'rgba(192,198,204,0.04)',
              }}>{cert}</span>
            ))}
          </div>

          {/* CTA */}
          <div style={{
            background: 'linear-gradient(135deg, var(--navy-2) 0%, var(--navy-3) 100%)',
            border: '1px solid var(--border)',
            borderRadius: '8px', padding: '48px',
          }}>
            <h3 style={{ color: '#fff', fontWeight: '800', fontSize: '28px', marginBottom: '16px' }}>
              Ready to Experience the <span style={{
                background: 'linear-gradient(135deg, var(--accent-dark), var(--accent))',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              }}>RADIANT WEB Difference?</span>
            </h3>
            <p style={{ color: 'var(--muted)', fontSize: '15px', marginBottom: '32px' }}>
              Join thousands of satisfied customers who have transformed their health with our premium supplements.
            </p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/shop" style={{
                background: 'linear-gradient(135deg, var(--accent-dark), var(--accent))',
                color: 'var(--navy)', padding: '14px 36px', borderRadius: '4px',
                fontWeight: '700', fontSize: '13px', letterSpacing: '2px', textTransform: 'uppercase',
              }}>Shop Now</Link>
              <Link to="/faqs" style={{
                background: 'transparent', color: 'var(--accent)',
                border: '1px solid rgba(192,198,204,0.4)',
                padding: '14px 36px', borderRadius: '4px',
                fontWeight: '600', fontSize: '13px', letterSpacing: '2px', textTransform: 'uppercase',
              }}>Learn More</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}