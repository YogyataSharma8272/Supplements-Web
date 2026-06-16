import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Star } from 'lucide-react';
import { products, categories } from '../../data/products';

export default function ShopByCategory() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filtered = activeCategory === 'all'
    ? products
    : products.filter(p => p.category === activeCategory);

  const badgeColors = {
    'Best Seller': { bg: '#C9A84C', color: '#0A0A0A' },
    'New': { bg: '#4CAF50', color: '#fff' },
    'Hot': { bg: '#F44336', color: '#fff' },
    'Popular': { bg: '#9C27B0', color: '#fff' },
    'Sale': { bg: '#FF5722', color: '#fff' },
  };

  return (
    <section style={{ padding: '100px 0', background: '#0A0A0A' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <p style={{ color: '#C9A84C', fontSize: '12px', fontWeight: '600', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '16px' }}>
            Our Products
          </p>
          <h2 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: '800', color: '#fff', lineHeight: '1.1' }}>
            Shop by <span style={{
              background: 'linear-gradient(135deg, #C9A84C, #E5C76B)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'
            }}>Solution</span>
          </h2>
          <p style={{ color: '#666', marginTop: '16px', fontSize: '16px' }}>
            Discover science-backed supplements tailored to your wellness goals
          </p>
        </div>

        {/* Category Tabs */}
        <div style={{
          display: 'flex', gap: '12px', justifyContent: 'center',
          flexWrap: 'wrap', marginBottom: '48px'
        }}>
          {categories.map(cat => (
            <button key={cat.id} onClick={() => setActiveCategory(cat.id)} style={{
              padding: '10px 24px',
              borderRadius: '100px',
              border: activeCategory === cat.id ? '1px solid #C9A84C' : '1px solid #333',
              background: activeCategory === cat.id
                ? 'linear-gradient(135deg, #C9A84C, #E5C76B)'
                : 'transparent',
              color: activeCategory === cat.id ? '#0A0A0A' : '#888',
              fontSize: '13px', fontWeight: '600',
              cursor: 'pointer', transition: 'all 0.3s',
              letterSpacing: '0.5px',
            }}>
              {cat.label}
              <span style={{
                marginLeft: '6px', fontSize: '11px',
                opacity: 0.7,
              }}>({cat.count})</span>
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: '24px',
        }}>
          {filtered.map(product => (
            <div key={product.id} style={{
              background: '#111',
              border: '1px solid #1A1A1A',
              borderRadius: '8px',
              overflow: 'hidden',
              transition: 'all 0.3s',
              cursor: 'pointer',
            }}
              onMouseEnter={e => {
                e.currentTarget.style.border = '1px solid rgba(201,168,76,0.4)';
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.4)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.border = '1px solid #1A1A1A';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {/* Image */}
              <div style={{ position: 'relative', overflow: 'hidden' }}>
                <img src={product.image} alt={product.name} style={{
                  width: '100%', height: '220px', objectFit: 'cover',
                  transition: 'transform 0.4s',
                }} />
                {/* Badge */}
                {product.badge && (
                  <span style={{
                    position: 'absolute', top: '12px', left: '12px',
                    background: badgeColors[product.badge]?.bg || '#C9A84C',
                    color: badgeColors[product.badge]?.color || '#0A0A0A',
                    fontSize: '10px', fontWeight: '700',
                    padding: '4px 10px', borderRadius: '2px',
                    letterSpacing: '1px', textTransform: 'uppercase',
                  }}>{product.badge}</span>
                )}
                {/* Overlay */}
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 60%)',
                }} />
              </div>

              {/* Content */}
              <div style={{ padding: '20px' }}>
                {/* Stars */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} fill="#C9A84C" color="#C9A84C" />
                  ))}
                  <span style={{ fontSize: '12px', color: '#666' }}>({product.reviews})</span>
                </div>

                <h3 style={{ color: '#fff', fontWeight: '700', fontSize: '16px', marginBottom: '6px' }}>
                  Radiant {product.name}
                </h3>
                <p style={{ color: '#666', fontSize: '13px', marginBottom: '16px', lineHeight: '1.5' }}>
                  {product.description}
                </p>

                {/* Price + Cart */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <span style={{ color: '#C9A84C', fontWeight: '800', fontSize: '20px' }}>
                      ${product.price}
                    </span>
                    {product.oldPrice && (
                      <span style={{ color: '#444', fontSize: '14px', textDecoration: 'line-through', marginLeft: '8px' }}>
                        ${product.oldPrice}
                      </span>
                    )}
                  </div>
                  <Link to={`/product/${product.slug}`} style={{
                    background: 'linear-gradient(135deg, #C9A84C, #E5C76B)',
                    color: '#0A0A0A', border: 'none',
                    padding: '10px 16px', borderRadius: '4px',
                    fontSize: '12px', fontWeight: '700',
                    display: 'flex', alignItems: 'center', gap: '6px',
                    letterSpacing: '0.5px',
                  }}>
                    <ShoppingCart size={14} /> Add to Cart
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div style={{ textAlign: 'center', marginTop: '48px' }}>
          <Link to="/shop" style={{
            background: 'transparent',
            color: '#C9A84C',
            border: '1px solid rgba(201,168,76,0.4)',
            padding: '14px 40px',
            borderRadius: '4px',
            fontSize: '13px', fontWeight: '600',
            letterSpacing: '2px', textTransform: 'uppercase',
            display: 'inline-block', transition: 'all 0.3s',
          }}>
            Explore All Products
          </Link>
        </div>
      </div>
    </section>
  );
}