import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingCart, Search } from 'lucide-react';

const navLinks = [
  { label: 'Shop', to: '/shop' },
  { label: 'About', to: '/about' },
  { label: 'Blog', to: '/blog' },
  { label: 'FAQs', to: '/faqs' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location]);

  return (
    <nav style={{
      position: 'fixed', top: '41px', left: 0, right: 0, zIndex: 1000,
      background: scrolled ? 'rgba(10,10,10,0.97)' : 'rgba(10,10,10,0.6)',
      backdropFilter: 'blur(20px)',
      borderBottom: scrolled ? '1px solid rgba(192,198,204,0.12)' : '1px solid transparent',
      transition: 'all 0.3s ease',
      padding: '0 40px',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '72px' }}>
        
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '36px', height: '36px', borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--accent-dark), var(--accent))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '16px', fontWeight: '900', color: 'var(--navy)',
          }}>R</div>
          <span style={{ fontSize: '20px', fontWeight: '800', letterSpacing: '2px', color: 'var(--white)' }}>
            RADIANT <span style={{ color: 'var(--accent)' }}>WEB</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div style={{ display: 'flex', gap: '36px', alignItems: 'center' }} className="desktop-nav">
          {navLinks.map(link => (
            <Link key={link.to} to={link.to} style={{
              color: location.pathname === link.to ? 'var(--accent)' : 'var(--gray-light)',
              fontSize: '13px', fontWeight: '600', letterSpacing: '1px',
              textTransform: 'uppercase', transition: 'color 0.2s',
              borderBottom: location.pathname === link.to ? '1px solid var(--accent)' : '1px solid transparent',
              paddingBottom: '2px',
            }}>{link.label}</Link>
          ))}
        </div>

        {/* Right Icons */}
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <Search size={18} color="var(--gray-light)" style={{ cursor: 'pointer' }} />
          <div style={{ position: 'relative', cursor: 'pointer' }}>
            <ShoppingCart size={18} color="var(--gray-light)" />
            <span style={{
              position: 'absolute', top: '-8px', right: '-8px',
              background: 'linear-gradient(135deg, var(--accent-dark), var(--accent))',
              color: 'var(--navy)', fontSize: '10px', fontWeight: '700',
              width: '16px', height: '16px', borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>0</span>
          </div>
          <Link to="/shop" className="btn-primary" style={{ fontSize: '12px', padding: '10px 24px' }}>Shop Now</Link>
          <button onClick={() => setMenuOpen(!menuOpen)} style={{ display: 'none', background: 'none', border: 'none', color: '#fff' }} className="menu-btn">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          background: 'var(--navy-2)', borderTop: '1px solid var(--border)',
          padding: '24px 40px', display: 'flex', flexDirection: 'column', gap: '20px',
        }}>
          {navLinks.map(link => (
            <Link key={link.to} to={link.to} style={{ color: 'var(--gray-light)', fontSize: '15px', fontWeight: '600' }}>{link.label}</Link>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .menu-btn { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}