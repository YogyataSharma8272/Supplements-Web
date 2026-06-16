import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const sciences = [
  { num: '001', title: 'Science-Backed Formulations', desc: 'Each Radiant formula is developed using peer-reviewed research and clinical studies, ensuring every ingredient serves a specific purpose.', effectiveness: 95 },
  { num: '002', title: 'Premium Bioavailable Ingredients', desc: 'We source only the highest quality ingredients with superior bioavailability for maximum absorption and effectiveness.', effectiveness: 92 },
  { num: '003', title: 'Targeted Wellness Solutions', desc: 'Every product addresses specific health goals, from immune support to energy enhancement, providing targeted support.', effectiveness: 90 },
  { num: '004', title: 'Advanced Absorption Technology', desc: 'Our proprietary delivery systems maximize nutrient absorption, delivering results you can feel with consistent daily use.', effectiveness: 97 },
  { num: '005', title: 'Clean Label Promise', desc: 'Non-GMO, gluten-free, vegan, and made without artificial sweeteners. Pure ingredients for pure performance.', effectiveness: 100 },
];

const ingredients = [
  { name: 'Vitamin C', pct: 100, label: 'Immune Support' },
  { name: 'Magnesium', pct: 95, label: 'Muscle & Nerve' },
  { name: 'Zinc', pct: 90, label: 'Immunity Boost' },
  { name: 'B-Complex', pct: 100, label: 'Energy Metabolism' },
  { name: 'Glutathione', pct: 85, label: 'Antioxidant' },
];

export default function ScienceSection() {
  const [active, setActive] = useState(0);

  return (
    <section style={{ padding: '100px 0', background: '#050505', borderTop: '1px solid #1A1A1A' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <p style={{ color: '#C9A84C', fontSize: '12px', fontWeight: '600', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '16px' }}>
            03 / The Science
          </p>
          <h2 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: '800', color: '#fff', lineHeight: '1.1' }}>
            Advanced Nutrition <span style={{
              background: 'linear-gradient(135deg, #C9A84C, #E5C76B)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'
            }}>Science</span>
          </h2>
          <p style={{ color: '#666', marginTop: '16px', fontSize: '16px', maxWidth: '600px', margin: '16px auto 0' }}>
            Every formula is meticulously crafted using cutting-edge research and premium ingredients
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'start' }}>

          {/* Left — Science List */}
          <div>
            {sciences.map((s, i) => (
              <div key={i} onClick={() => setActive(i)} style={{
                padding: '24px', marginBottom: '8px',
                borderRadius: '6px', cursor: 'pointer',
                background: active === i ? '#111' : 'transparent',
                border: active === i ? '1px solid rgba(201,168,76,0.3)' : '1px solid transparent',
                transition: 'all 0.3s',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: active === i ? '12px' : '0' }}>
                  <span style={{ color: '#C9A84C', fontSize: '12px', fontWeight: '700', letterSpacing: '1px' }}>{s.num}</span>
                  <h3 style={{ color: active === i ? '#fff' : '#666', fontWeight: '600', fontSize: '15px', transition: 'color 0.3s' }}>
                    {s.title}
                  </h3>
                </div>
                {active === i && (
                  <>
                    <p style={{ color: '#666', fontSize: '14px', lineHeight: '1.7', marginBottom: '16px' }}>{s.desc}</p>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                        <span style={{ color: '#888', fontSize: '12px' }}>Effectiveness</span>
                        <span style={{ color: '#C9A84C', fontSize: '12px', fontWeight: '700' }}>{s.effectiveness}%</span>
                      </div>
                      <div style={{ height: '4px', background: '#1A1A1A', borderRadius: '2px' }}>
                        <div style={{
                          height: '100%', borderRadius: '2px',
                          width: `${s.effectiveness}%`,
                          background: 'linear-gradient(90deg, #C9A84C, #E5C76B)',
                          transition: 'width 0.8s ease',
                        }} />
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>

          {/* Right — Ingredients */}
          <div>
            <div style={{
              background: '#111', border: '1px solid #1A1A1A',
              borderRadius: '8px', padding: '32px', marginBottom: '24px',
            }}>
              <h3 style={{ color: '#fff', fontWeight: '700', fontSize: '18px', marginBottom: '24px' }}>
                Premium Ingredients
              </h3>
              {ingredients.map((ing, i) => (
                <div key={i} style={{ marginBottom: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <div>
                      <span style={{ color: '#fff', fontSize: '14px', fontWeight: '600' }}>{ing.name}</span>
                      <span style={{ color: '#555', fontSize: '12px', marginLeft: '8px' }}>{ing.label}</span>
                    </div>
                    <span style={{ color: '#C9A84C', fontSize: '13px', fontWeight: '700' }}>{ing.pct}%</span>
                  </div>
                  <div style={{ height: '4px', background: '#1A1A1A', borderRadius: '2px' }}>
                    <div style={{
                      height: '100%', borderRadius: '2px',
                      width: `${ing.pct}%`,
                      background: 'linear-gradient(90deg, #C9A84C, #E5C76B)',
                    }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Clean Label Tags */}
            <div style={{
              background: '#111', border: '1px solid #1A1A1A',
              borderRadius: '8px', padding: '24px',
            }}>
              <p style={{ color: '#888', fontSize: '12px', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '16px' }}>
                All formulas are:
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {['Non-GMO', 'Gluten Free', 'Vegan', 'Zero Sugar', 'No Artificial Colors'].map((tag, i) => (
                  <span key={i} style={{
                    padding: '6px 14px', borderRadius: '100px',
                    border: '1px solid rgba(201,168,76,0.3)',
                    color: '#C9A84C', fontSize: '12px', fontWeight: '500',
                  }}>{tag}</span>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '16px', marginTop: '24px' }}>
              <Link to="/ingredients" style={{
                flex: 1, textAlign: 'center',
                background: 'linear-gradient(135deg, #C9A84C, #E5C76B)',
                color: '#0A0A0A', padding: '14px',
                borderRadius: '4px', fontWeight: '700',
                fontSize: '13px', letterSpacing: '1px', textTransform: 'uppercase',
              }}>Our Ingredients</Link>
              <Link to="/shop" style={{
                flex: 1, textAlign: 'center',
                background: 'transparent', color: '#C9A84C',
                border: '1px solid rgba(201,168,76,0.4)',
                padding: '14px', borderRadius: '4px',
                fontWeight: '600', fontSize: '13px', letterSpacing: '1px', textTransform: 'uppercase',
              }}>Shop Products</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}