import React, { useEffect, useRef, useState } from 'react';

const features = [
  {
    num: '01',
    title: 'Science-First',
    heading: 'Molecular-Level Engineering',
    desc: 'Each formula is engineered at the molecular level for maximum bioavailability — ensuring your body absorbs every nutrient efficiently.',
  },
  {
    num: '02',
    title: 'Verified Quality',
    heading: 'Third-Party Lab Tested',
    desc: 'Every batch undergoes rigorous independent testing for purity, potency, and safety before it reaches you.',
  },
  {
    num: '03',
    title: 'Clean Formula',
    heading: '100% Clean Label',
    desc: 'Non-GMO, gluten-free, no artificial sweeteners. Ingredients you can pronounce, formulas you can trust.',
  },
  {
    num: '04',
    title: 'Fast-Acting',
    heading: 'Rapid Absorption Formula',
    desc: 'Advanced delivery systems that get nutrients into your bloodstream up to 3× faster than standard supplements.',
  },
];

function Counter({ target, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef();
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const duration = 2000;
        const steps = 60;
        const increment = target / steps;
        let current = 0;
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            setCount(target);
            clearInterval(timer);
          } else {
            setCount(Math.floor(current));
          }
        }, duration / steps);
      }
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function WhyChooseUs() {
  return (
    <section style={{ padding: '100px 0', background: 'var(--navy)', borderTop: '1px solid var(--navy-3)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <p style={{ color: 'var(--accent)', fontSize: '12px', fontWeight: '600', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '16px' }}>
            Why Choose Us
          </p>
            <h2 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: '800', color: 'var(--white)', lineHeight: '1.1' }}>
            Built for <span style={{
              background: 'linear-gradient(135deg, var(--accent-dark), var(--accent))',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'
            }}>Peak Performance</span>
          </h2>
        </div>

        {/* Stats Row */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '24px', marginBottom: '80px',
          background: 'var(--navy-2)', border: '1px solid var(--navy-3)',
          borderRadius: '8px', padding: '40px',
        }}>
          {[
            { target: 50000, suffix: '+', label: 'Happy Customers' },
            { target: 99, suffix: '.9%', label: 'Purity Guaranteed' },
            { target: 30, suffix: '+', label: 'Years of Research' },
            { target: 100, suffix: '%', label: 'Natural Ingredients' },
          ].map((stat, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{
                fontSize: 'clamp(28px, 3vw, 42px)', fontWeight: '900', color: 'var(--accent)', marginBottom: '8px'
              }}>
                <Counter target={stat.target} suffix={stat.suffix} />
              </div>
              <div style={{ color: 'var(--muted)', fontSize: '13px', letterSpacing: '1px', textTransform: 'uppercase' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Features Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '24px' }}>
          {features.map((f, i) => (
            <div key={i} style={{
              background: 'var(--navy-2)', border: '1px solid var(--navy-3)',
              borderRadius: '8px', padding: '32px',
              transition: 'all 0.3s',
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
              <div style={{
                fontSize: '12px', color: 'var(--accent)', fontWeight: '700',
                letterSpacing: '2px', marginBottom: '16px'
              }}>{f.num} — {f.title}</div>
              <h3 style={{ color: 'var(--white)', fontWeight: '700', fontSize: '18px', marginBottom: '12px' }}>
                {f.heading}
              </h3>
              <p style={{ color: 'var(--muted)', fontSize: '14px', lineHeight: '1.7' }}>{f.desc}</p>
              <div style={{
                marginTop: '24px', width: '40px', height: '2px',
                background: 'linear-gradient(90deg, var(--accent-dark), var(--accent))',
              }} />
            </div>
          ))}
        </div>

        {/* Guarantee Banner */}
        <div style={{
          marginTop: '60px', padding: '48px',
          background: 'linear-gradient(135deg, var(--navy-2) 0%, var(--navy-3) 100%)',
          border: '1px solid var(--border)',
          borderRadius: '8px', textAlign: 'center',
        }}>
          <div style={{
            width: '48px', height: '48px', borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--accent-dark), var(--accent))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 20px', fontSize: '20px', fontWeight: '900', color: 'var(--navy)',
          }}>R</div>
          <p style={{ color: 'var(--gray-light)', fontSize: '13px', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '12px' }}>
            Our Commitment to You
          </p>
          <h3 style={{ color: '#fff', fontSize: 'clamp(20px, 3vw, 32px)', fontWeight: '800', marginBottom: '16px' }}>
            If you don't feel the difference — <span style={{
              background: 'linear-gradient(135deg, var(--accent-dark), var(--accent))',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'
            }}>we'll make it right.</span>
          </h3>
          <p style={{ color: 'var(--muted)', fontSize: '15px', maxWidth: '500px', margin: '0 auto 32px' }}>
            We stand behind every product with a 30-day money-back guarantee. No questions, no hassle.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            {['GMP Certified', 'FDA Registered', '3rd Party Lab Tested', 'Non-GMO', '30-Day Money Back'].map((c, i) => (
              <span key={i} style={{
                fontSize: '11px', color: 'var(--accent)', letterSpacing: '1px',
                padding: '6px 14px', border: '1px solid rgba(192,198,204,0.12)', borderRadius: '2px',
              }}>{c}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}