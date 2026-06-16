import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  { q: 'How quickly will I see results from Radiant supplements?', a: 'Most customers notice improvements within 2-4 weeks of consistent use. Results vary based on individual factors like diet, lifestyle, and health goals.' },
  { q: 'Are Radiant supplements third-party tested?', a: 'Yes! Every batch is tested by independent laboratories for purity, potency, and safety. We publish certificates of analysis for full transparency.' },
  { q: 'Can I take multiple Radiant formulas together?', a: 'Absolutely. Our formulas are designed to work synergistically. We recommend consulting our supplement guide or a healthcare professional for optimal stacking.' },
  { q: 'Are your supplements suitable for vegans?', a: 'Yes, all Radiant Web formulas are 100% plant-based, non-GMO, and vegan certified. No animal products or byproducts are used.' },
  { q: 'What makes Radiant Web different from other brands?', a: 'Our commitment to molecular-level engineering, full ingredient transparency, third-party testing, and science-backed formulations sets us apart.' },
];

export default function FAQSection() {
  const [open, setOpen] = useState(null);

  return (
    <section style={{ padding: '100px 0', background: 'var(--navy-2)', borderTop: '1px solid var(--navy-3)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '80px', alignItems: 'start' }}>

          {/* Left */}
          <div>
            <p style={{ color: 'var(--accent)', fontSize: '12px', fontWeight: '600', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '16px' }}>
              04 / FAQ
            </p>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: '800', color: '#fff', lineHeight: '1.1', marginBottom: '24px' }}>
              Frequently Asked <span style={{
                background: 'linear-gradient(135deg, var(--accent-dark), var(--accent))',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'
              }}>Questions</span>
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '32px' }}>
              {['Free shipping on orders over $50', '30-day money-back guarantee', 'Subscribe & save 20%', 'Expert support available 24/7'].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ color: 'var(--accent)', fontSize: '16px' }}>✦</span>
                  <span style={{ color: 'var(--gray-light)', fontSize: '14px' }}>{item}</span>
                </div>
              ))}
            </div>
            <Link to="/faqs" style={{
              background: 'linear-gradient(135deg, var(--accent-dark), var(--accent))',
              color: 'var(--navy)', padding: '14px 32px',
              borderRadius: '4px', fontWeight: '700',
              fontSize: '13px', letterSpacing: '1px', textTransform: 'uppercase',
              display: 'inline-block',
            }}>View All FAQs</Link>
          </div>

          {/* Right — Accordion */}
          <div>
            {faqs.map((faq, i) => (
                <div key={i} style={{
                  borderBottom: '1px solid var(--navy-3)',
                  overflow: 'hidden',
                }}>
                <button onClick={() => setOpen(open === i ? null : i)} style={{
                  width: '100%', display: 'flex', justifyContent: 'space-between',
                  alignItems: 'center', padding: '20px 0',
                  background: 'none', border: 'none', cursor: 'pointer',
                  textAlign: 'left',
                }}>
                    <span style={{ color: open === i ? 'var(--accent)' : 'var(--white)', fontWeight: '600', fontSize: '15px', transition: 'color 0.3s', paddingRight: '16px' }}>
                    {faq.q}
                  </span>
                  {open === i
                      ? <Minus size={18} color="var(--accent)" style={{ flexShrink: 0 }} />
                      : <Plus size={18} color="var(--muted)" style={{ flexShrink: 0 }} />
                  }
                </button>
                {open === i && (
                    <p style={{ color: 'var(--muted)', fontSize: '14px', lineHeight: '1.8', paddingBottom: '20px' }}>
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}