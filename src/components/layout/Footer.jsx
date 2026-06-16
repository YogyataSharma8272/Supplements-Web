import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone } from 'lucide-react';

const footerLinks = {
  Products: [
    { label: 'Immunity Shield', to: '/product/radiant-immunity-shield' },
    { label: 'Energy Boost', to: '/product/radiant-energy-boost' },
    { label: 'Recovery Pro', to: '/product/radiant-recovery-pro' },
    { label: 'Sleep Well', to: '/product/radiant-sleep-well' },
    { label: 'All Products', to: '/shop' },
  ],
  Company: [
    { label: 'About Us', to: '/about' },
    { label: 'Blog', to: '/blog' },
    { label: 'FAQs', to: '/faqs' },
    { label: 'Who We Are', to: '/about' },
  ],
  Support: [
    { label: 'Help Center', to: '/faqs' },
    { label: 'Shipping', to: '/faqs' },
    { label: 'Returns', to: '/faqs' },
    { label: 'Contact Us', to: '/faqs' },
  ],
};

const socialLinks = [
  { label: 'IG', href: '#' },
  { label: 'TW', href: '#' },
  { label: 'FB', href: '#' },
  { label: 'YT', href: '#' },
];

export default function Footer() {
  const [email, setEmail] = useState('');

  return (
    <footer style={{ background: 'var(--navy)', borderTop: '1px solid var(--navy-3)' }}>

      {/* Main Footer */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '80px 24px 48px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '48px',
        }}>

          {/* Brand Column */}
          <div style={{ gridColumn: 'span 1' }}>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
              <div style={{
                width: '36px', height: '36px', borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--accent-dark), var(--accent))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '16px', fontWeight: '900', color: 'var(--navy)',
              }}>R</div>
              <span style={{ fontSize: '18px', fontWeight: '800', letterSpacing: '2px', color: 'var(--white)' }}>
                RADIANT <span style={{ color: 'var(--accent)' }}>WEB</span>
              </span>
            </Link>

            <p style={{ color: 'var(--muted)', fontSize: '14px', lineHeight: '1.8', marginBottom: '24px' }}>
              Advanced supplements engineered at the molecular level for maximum bioavailability and real results.
            </p>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '32px' }}>
              {['Premium Quality', 'Lab Tested', 'Fast Shipping'].map((tag, i) => (
                <span key={i} style={{
                  fontSize: '11px', color: 'var(--accent)',
                  border: '1px solid rgba(192,198,204,0.12)',
                  padding: '4px 10px', borderRadius: '2px',
                }}>{tag}</span>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              {socialLinks.map((s, i) => (
                <a key={i} href={s.href} style={{
                  width: '36px', height: '36px', borderRadius: '50%',
                  border: '1px solid var(--navy-3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--muted)', fontSize: '11px', fontWeight: '700',
                  transition: 'all 0.3s', textDecoration: 'none',
                }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'var(--accent)';
                    e.currentTarget.style.color = 'var(--accent)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'var(--navy-3)';
                    e.currentTarget.style.color = 'var(--muted)';
                  }}
                >{s.label}</a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 style={{
                color: 'var(--white)', fontSize: '13px', fontWeight: '700',
                letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '24px',
              }}>{title}</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {links.map(link => (
                  <li key={link.label}>
                    <Link to={link.to} style={{ color: 'var(--muted)', fontSize: '14px', transition: 'color 0.2s' }}
                      onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                      onMouseLeave={e => e.currentTarget.style.color = 'var(--muted)'}
                    >{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div style={{
          marginTop: '60px', padding: '40px',
          background: 'var(--navy-2)', border: '1px solid var(--navy-3)',
          borderRadius: '8px',
          display: 'flex', justifyContent: 'space-between',
          alignItems: 'center', flexWrap: 'wrap', gap: '24px',
        }}>
          <div>
            <h4 style={{ color: '#fff', fontWeight: '700', fontSize: '18px', marginBottom: '8px' }}>
              Subscribe for Exclusive Offers
            </h4>
            <p style={{ color: 'var(--muted)', fontSize: '14px' }}>
              Get 15% off your first order + early access to new formulas
            </p>
          </div>
          <div style={{ display: 'flex', flex: '1', maxWidth: '400px' }}>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              style={{
                flex: 1, padding: '12px 16px',
                background: 'var(--navy-2)', border: '1px solid var(--navy-3)',
                borderRight: 'none', borderRadius: '4px 0 0 4px',
                color: 'var(--white)', fontSize: '14px', outline: 'none',
              }}
            />
            <button style={{
              padding: '12px 24px',
              background: 'linear-gradient(135deg, var(--accent-dark), var(--accent))',
              border: 'none', borderRadius: '0 4px 4px 0',
              color: 'var(--navy)', fontWeight: '700',
              fontSize: '13px', letterSpacing: '1px', cursor: 'pointer',
            }}>Subscribe</button>
          </div>
        </div>

        {/* Contact */}
        <div style={{ display: 'flex', gap: '32px', marginTop: '32px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Phone size={14} color="var(--accent)" />
            <span style={{ color: 'var(--muted)', fontSize: '13px' }}>1-800-RADIANT</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Mail size={14} color="var(--accent)" />
            <span style={{ color: 'var(--muted)', fontSize: '13px' }}>support@radiantweb.com</span>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={{ borderTop: '1px solid var(--navy-3)' }}>
        <div style={{
          maxWidth: '1200px', margin: '0 auto', padding: '24px',
          display: 'flex', justifyContent: 'space-between',
          alignItems: 'center', flexWrap: 'wrap', gap: '16px',
        }}>
          <p style={{ color: 'var(--muted)', fontSize: '13px' }}>
            © 2026 RADIANT WEB. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '24px' }}>
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item, i) => (
              <a key={i} href="/" style={{ color: 'var(--muted)', fontSize: '12px', transition: 'color 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--muted)'}
              >{item}</a>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '16px' }}>
            {['GMP Certified', 'Third-Party Tested', 'Non-GMO'].map((c, i) => (
              <span key={i} style={{ color: 'var(--navy-3)', fontSize: '11px', letterSpacing: '1px' }}>{c}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}