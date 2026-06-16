import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Minus } from 'lucide-react';

const faqCategories = [
  {
    category: 'Products & Ingredients',
    faqs: [
      { q: 'What makes Radiant Web supplements different?', a: 'Our supplements are engineered at the molecular level for maximum bioavailability. Every ingredient is sourced from premium suppliers, third-party tested, and backed by peer-reviewed research.' },
      { q: 'Are your supplements third-party tested?', a: 'Yes! Every single batch undergoes independent laboratory testing for purity, potency, and safety before reaching you. We publish certificates of analysis for full transparency.' },
      { q: 'Are Radiant Web supplements vegan and non-GMO?', a: 'Absolutely. All our formulas are 100% plant-based, non-GMO verified, gluten-free, and free from artificial sweeteners or colors.' },
      { q: 'Can I take multiple Radiant formulas together?', a: 'Yes, our formulas are designed to work synergistically. We recommend consulting our supplement guide or a healthcare professional for personalized stacking advice.' },
      { q: 'What are the main ingredients in your supplements?', a: 'We use only premium bioavailable ingredients like Vitamin C, Magnesium, Zinc, B-Complex, Glutathione, and other clinically-studied compounds. Full ingredient lists are on each product page.' },
    ],
  },
  {
    category: 'Orders & Shipping',
    faqs: [
      { q: 'How long does shipping take?', a: 'Standard shipping takes 5-7 business days. Express shipping (2-3 business days) is available at checkout. Free standard shipping on all orders over $100.' },
      { q: 'Do you ship internationally?', a: 'Yes! We ship to 40+ countries worldwide. International shipping typically takes 10-14 business days depending on destination and customs.' },
      { q: 'Can I track my order?', a: 'Yes, once your order ships you will receive a tracking number via email. You can track your package in real-time through our website or the carrier\'s site.' },
      { q: 'What if my order arrives damaged?', a: 'We take full responsibility for damaged shipments. Contact our support team within 48 hours with photos and we will send a replacement at no cost to you.' },
    ],
  },
  {
    category: 'Returns & Refunds',
    faqs: [
      { q: 'What is your return policy?', a: 'We offer a 30-day money-back guarantee on all products. If you are not completely satisfied, return the product within 30 days for a full refund — no questions asked.' },
      { q: 'How do I initiate a return?', a: 'Simply email support@radiantweb.com with your order number and reason for return. Our team will provide a prepaid return label and process your refund within 5 business days.' },
      { q: 'When will I receive my refund?', a: 'Refunds are processed within 5 business days of receiving the returned product. Depending on your bank, funds may take an additional 3-5 days to appear in your account.' },
    ],
  },
  {
    category: 'Health & Usage',
    faqs: [
      { q: 'How quickly will I see results?', a: 'Most customers notice improvements within 2-4 weeks of consistent daily use. For best results, maintain a balanced diet and regular exercise routine alongside supplementation.' },
      { q: 'Are there any side effects?', a: 'Our formulas are made with natural, well-studied ingredients. Side effects are rare. However, we always recommend consulting a healthcare professional before starting any new supplement regimen.' },
      { q: 'Can pregnant or nursing women use your supplements?', a: 'We recommend consulting your healthcare provider before using any supplements during pregnancy or nursing. Some formulas may not be suitable during these periods.' },
      { q: 'Should I take supplements with food?', a: 'Most of our supplements can be taken with or without food. However, fat-soluble vitamins and minerals are better absorbed when taken with a meal. Check each product label for specific guidance.' },
    ],
  },
];

export default function FAQs() {
  const [openItem, setOpenItem] = useState(null);
  const [activeCategory, setActiveCategory] = useState(0);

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
          width: '500px', height: '300px',
          background: 'radial-gradient(circle, rgba(192,198,204,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <p style={{ color: 'var(--accent)', fontSize: '12px', fontWeight: '600', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '16px' }}>
          Got Questions?
        </p>
        <h1 style={{ fontSize: 'clamp(36px, 6vw, 72px)', fontWeight: '900', color: '#fff', lineHeight: '1.1', marginBottom: '24px' }}>
          Frequently Asked <span style={{
            background: 'linear-gradient(135deg, var(--accent-dark), var(--accent))',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          }}>Questions</span>
        </h1>
        <p style={{ color: 'var(--muted)', fontSize: '16px', maxWidth: '500px', margin: '0 auto' }}>
          Everything you need to know about our products, shipping, and more.
        </p>
      </div>

      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '80px 24px' }}>

        {/* Category Tabs */}
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '48px', justifyContent: 'center' }}>
          {faqCategories.map((cat, i) => (
            <button key={i} onClick={() => { setActiveCategory(i); setOpenItem(null); }} style={{
              padding: '10px 24px', borderRadius: '100px',
              border: activeCategory === i ? '1px solid var(--accent)' : '1px solid var(--navy-3)',
              background: activeCategory === i ? 'linear-gradient(135deg, var(--accent-dark), var(--accent))' : 'transparent',
              color: activeCategory === i ? 'var(--navy)' : 'var(--gray-light)',
              fontSize: '13px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.3s',
            }}>{cat.category}</button>
          ))}
        </div>

        {/* FAQ Accordion */}
        <div style={{
          background: 'var(--navy-2)', border: '1px solid var(--navy-3)',
          borderRadius: '8px', overflow: 'hidden', marginBottom: '60px',
        }}>
          {faqCategories[activeCategory].faqs.map((faq, i) => (
            <div key={i} style={{ borderBottom: i < faqCategories[activeCategory].faqs.length - 1 ? '1px solid var(--navy-3)' : 'none' }}>
              <button onClick={() => setOpenItem(openItem === i ? null : i)} style={{
                width: '100%', display: 'flex', justifyContent: 'space-between',
                alignItems: 'center', padding: '24px 32px',
                background: openItem === i ? 'rgba(192,198,204,0.04)' : 'none',
                border: 'none', cursor: 'pointer', textAlign: 'left',
                transition: 'background 0.3s',
              }}>
                <span style={{ color: openItem === i ? 'var(--accent)' : 'var(--white)', fontWeight: '600', fontSize: '15px', paddingRight: '24px', transition: 'color 0.3s' }}>
                  {faq.q}
                </span>
                <div style={{
                  width: '28px', height: '28px', borderRadius: '50%', flexShrink: 0,
                  background: openItem === i ? 'linear-gradient(135deg, var(--accent-dark), var(--accent))' : 'var(--navy-3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'all 0.3s',
                }}>
                  {openItem === i
                    ? <Minus size={14} color="var(--navy)" />
                    : <Plus size={14} color="var(--muted)" />
                  }
                </div>
              </button>
              {openItem === i && (
                <div style={{ padding: '0 32px 24px' }}>
                  <p style={{ color: 'var(--muted)', fontSize: '14px', lineHeight: '1.8' }}>
                    {faq.a}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Still have questions */}
        <div style={{
          background: 'linear-gradient(135deg, var(--navy-2) 0%, var(--navy-3) 100%)',
          border: '1px solid var(--border)',
          borderRadius: '8px', padding: '48px',
          textAlign: 'center',
        }}>
          <h3 style={{ color: '#fff', fontWeight: '800', fontSize: '24px', marginBottom: '12px' }}>
            Still Have Questions?
          </h3>
          <p style={{ color: 'var(--muted)', fontSize: '15px', marginBottom: '32px' }}>
            Our team is available 24/7 to help you find the right supplements for your goals.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="mailto:support@radiantweb.com" style={{
              background: 'linear-gradient(135deg, var(--accent-dark), var(--accent))',
              color: 'var(--navy)', padding: '14px 32px', borderRadius: '4px',
              fontWeight: '700', fontSize: '13px', letterSpacing: '1px', textTransform: 'uppercase',
            }}>Email Support</a>
            <Link to="/shop" style={{
              background: 'transparent', color: 'var(--accent)',
              border: '1px solid rgba(192,198,204,0.4)',
              padding: '14px 32px', borderRadius: '4px',
              fontWeight: '600', fontSize: '13px', letterSpacing: '1px', textTransform: 'uppercase',
            }}>Browse Products</Link>
          </div>
        </div>
      </div>
    </div>
  );
}