import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  { name: 'Sarah Mitchell', role: 'Fitness Enthusiast', initial: 'SM', text: 'RADIANT WEB has completely transformed my workout recovery. I have more energy and feel stronger than ever. The science behind these formulas is incredible!' },
  { name: 'Dr. James Chen', role: 'Sports Medicine Physician', initial: 'JC', text: 'As a sports medicine physician, I recommend Radiant Web to my patients. The quality and transparency of their formulations is unmatched in the industry.' },
  { name: 'Emily Rodriguez', role: 'Professional Athlete', initial: 'ER', text: 'These supplements have taken my performance to the next level. Recovery is faster, energy is sustained, and I feel the difference every single day.' },
  { name: 'Michael Thompson', role: 'Marathon Runner', initial: 'MT', text: 'Running 26.2 miles requires serious nutrition support. Radiant Web delivers exactly what my body needs before, during, and after every race.' },
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);

  const prev = () => setActive(a => (a - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive(a => (a + 1) % testimonials.length);

  return (
    <section style={{ padding: '100px 0', background: '#0A0A0A', borderTop: '1px solid #1A1A1A' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <p style={{ color: '#C9A84C', fontSize: '12px', fontWeight: '600', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '16px' }}>
            05 / Testimonials
          </p>
          <h2 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: '800', color: '#fff', lineHeight: '1.1' }}>
            Real Results from <span style={{
              background: 'linear-gradient(135deg, #C9A84C, #E5C76B)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'
            }}>Real People</span>
          </h2>
        </div>

        {/* Stats */}
        <div style={{ display: 'flex', gap: '48px', justifyContent: 'center', marginBottom: '60px', flexWrap: 'wrap' }}>
          {[['50K+', 'Happy Customers'], ['4.9', 'Average Rating'], ['98%', 'Would Recommend'], ['15+', 'Industry Awards']].map(([num, label], i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '32px', fontWeight: '900', color: '#C9A84C' }}>{num}</div>
              <div style={{ color: '#666', fontSize: '13px', letterSpacing: '1px', textTransform: 'uppercase' }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Active Testimonial */}
        <div style={{
          background: '#111', border: '1px solid rgba(201,168,76,0.2)',
          borderRadius: '8px', padding: '48px', maxWidth: '700px', margin: '0 auto',
          textAlign: 'center', position: 'relative',
        }}>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '4px', marginBottom: '24px' }}>
            {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="#C9A84C" color="#C9A84C" />)}
          </div>
          <p style={{ color: '#ccc', fontSize: '18px', lineHeight: '1.8', marginBottom: '32px', fontStyle: 'italic' }}>
            "{testimonials[active].text}"
          </p>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px' }}>
            <div style={{
              width: '48px', height: '48px', borderRadius: '50%',
              background: 'linear-gradient(135deg, #C9A84C, #E5C76B)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '16px', fontWeight: '700', color: '#0A0A0A',
            }}>{testimonials[active].initial}</div>
            <div style={{ textAlign: 'left' }}>
              <div style={{ color: '#fff', fontWeight: '700' }}>{testimonials[active].name}</div>
              <div style={{ color: '#666', fontSize: '13px' }}>{testimonials[active].role}</div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginTop: '32px' }}>
          <button onClick={prev} style={{
            width: '44px', height: '44px', borderRadius: '50%',
            background: 'transparent', border: '1px solid #333',
            color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
          }}><ChevronLeft size={18} /></button>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            {testimonials.map((_, i) => (
              <div key={i} onClick={() => setActive(i)} style={{
                width: i === active ? '24px' : '8px', height: '8px',
                borderRadius: '4px', cursor: 'pointer',
                background: i === active ? '#C9A84C' : '#333',
                transition: 'all 0.3s',
              }} />
            ))}
          </div>
          <button onClick={next} style={{
            width: '44px', height: '44px', borderRadius: '50%',
            background: 'linear-gradient(135deg, #C9A84C, #E5C76B)',
            border: 'none', color: '#0A0A0A',
            display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
          }}><ChevronRight size={18} /></button>
        </div>
      </div>
    </section>
  );
}