import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';

export default function HeroSection() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section style={{
      minHeight: '100vh',
      background: 'var(--navy)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
      paddingTop: '113px',
    }}>
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `
          linear-gradient(rgba(192,198,204,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(192,198,204,0.03) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
        opacity: 1 - scrollY / 400,
      }} />

      <div style={{
        position: 'absolute', top: '-100px', left: '50%',
        transform: 'translateX(-50%)',
        width: '600px', height: '600px',
        background: 'radial-gradient(circle, rgba(192,198,204,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{
        textAlign: 'center',
        zIndex: 1,
        padding: '0 24px',
        maxWidth: '900px',
      }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          background: 'rgba(192,198,204,0.06)',
          border: '1px solid rgba(192,198,204,0.12)',
          borderRadius: '100px',
          padding: '8px 20px',
          marginBottom: '32px',
        }}>
          <span style={{
            width: '6px', height: '6px', borderRadius: '50%',
            background: 'var(--accent)', display: 'inline-block',
            boxShadow: '0 0 8px var(--accent)',
          }} />
          <span style={{ color: 'var(--accent)', fontSize: '12px', fontWeight: '600', letterSpacing: '2px', textTransform: 'uppercase' }}>
            Science-Backed Supplements
          </span>
        </div>

        <h1 style={{
          fontSize: 'clamp(48px, 8vw, 96px)',
          fontWeight: '900',
          lineHeight: '1.0',
          letterSpacing: '-2px',
          color: '#FFFFFF',
          marginBottom: '24px',
        }}>
          Fuel Your
          <br />
          <span style={{
            background: 'linear-gradient(135deg, var(--accent-dark) 0%, var(--accent) 50%, var(--accent-dark) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            Peak Performance
          </span>
        </h1>

        <p style={{
          fontSize: 'clamp(15px, 2vw, 18px)',
          color: 'var(--gray-light)',
          lineHeight: '1.7',
          maxWidth: '560px',
          margin: '0 auto 40px',
        }}>
          Premium supplements engineered at the molecular level for maximum bioavailability — because peak performance demands nothing less than the best.
        </p>

        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/shop" style={{
            background: 'linear-gradient(135deg, var(--accent-dark), var(--accent))',
            color: 'var(--navy)',
            padding: '16px 40px',
            borderRadius: '4px',
            fontWeight: '700',
            fontSize: '13px',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            display: 'flex', alignItems: 'center', gap: '8px',
            transition: 'all 0.3s',
            boxShadow: '0 4px 20px rgba(192,198,204,0.3)',
          }}>
            Shop Now <ArrowRight size={16} />
          </Link>
          <Link to="/about" style={{
            background: 'transparent',
            color: 'var(--accent)',
            padding: '16px 40px',
            borderRadius: '4px',
            fontWeight: '600',
            fontSize: '13px',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            border: '1px solid rgba(192,198,204,0.4)',
            transition: 'all 0.3s',
          }}>
            Our Science
          </Link>
        </div>

        <div style={{
          display: 'flex', gap: '48px', justifyContent: 'center',
          marginTop: '64px', flexWrap: 'wrap',
        }}>
          {[
            { num: '50K+', label: 'Happy Customers' },
            { num: '99.9%', label: 'Purity Guaranteed' },
            { num: '30+', label: 'Years Research' },
            { num: '100%', label: 'Natural Ingredients' },
          ].map((stat, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{
                fontSize: '28px', fontWeight: '800', color: 'var(--accent)',
                marginBottom: '4px',
              }}>{stat.num}</div>
              <div style={{ fontSize: '12px', color: 'var(--muted)', letterSpacing: '1px', textTransform: 'uppercase' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <div style={{
          display: 'flex', gap: '24px', justifyContent: 'center',
          marginTop: '48px', flexWrap: 'wrap',
        }}>
          {['GMP Certified', 'FDA Registered', '3rd Party Tested', 'Non-GMO', 'Vegan'].map((cert, i) => (
            <span key={i} style={{
              fontSize: '11px', color: 'var(--muted)',
              letterSpacing: '1px', textTransform: 'uppercase',
              padding: '6px 14px',
              border: '1px solid var(--navy-3)',
              borderRadius: '2px',
            }}>{cert}</span>
          ))}
        </div>
      </div>

        <div style={{
        position: 'absolute', bottom: '32px', left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
        opacity: Math.max(0, 1 - scrollY / 200),
      }}>
        <span style={{ fontSize: '10px', color: 'var(--muted)', letterSpacing: '2px', textTransform: 'uppercase' }}>Scroll</span>
        <ChevronDown size={16} color="var(--accent)" style={{ animation: 'bounce 2s infinite' }} />
      </div>

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(6px); }
        }
      `}</style>
    </section>
  );
}