import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Star, SlidersHorizontal, X } from 'lucide-react';
import { products, categories } from '../data/products';

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [filterOpen, setFilterOpen] = useState(false);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const badgeColors = {
    'Best Seller': { bg: '#C9A84C', color: '#0A0A0A' },
    'New': { bg: '#4CAF50', color: '#fff' },
    'Hot': { bg: '#F44336', color: '#fff' },
    'Popular': { bg: '#9C27B0', color: '#fff' },
    'Sale': { bg: '#FF5722', color: '#fff' },
  };

  let filtered = activeCategory === 'all'
    ? [...products]
    : products.filter(p => p.category === activeCategory);

  if (minPrice) filtered = filtered.filter(p => p.price >= parseFloat(minPrice));
  if (maxPrice) filtered = filtered.filter(p => p.price <= parseFloat(maxPrice));

  if (sortBy === 'low') filtered.sort((a, b) => a.price - b.price);
  else if (sortBy === 'high') filtered.sort((a, b) => b.price - a.price);
  else if (sortBy === 'rating') filtered.sort((a, b) => b.reviews - a.reviews);

  return (
    <div style={{ background: '#0A0A0A', minHeight: '100vh', paddingTop: '113px' }}>

      {/* Hero Banner */}
      <div style={{
        background: 'linear-gradient(135deg, #0A0A0A 0%, #1A1400 50%, #0A0A0A 100%)',
        borderBottom: '1px solid #1A1A1A',
        padding: '60px 24px',
        textAlign: 'center',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '500px', height: '300px',
          background: 'radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <p style={{ color: '#C9A84C', fontSize: '12px', fontWeight: '600', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '16px' }}>
          Premium Quality Supplements
        </p>
        <h1 style={{ fontSize: 'clamp(32px, 5vw, 64px)', fontWeight: '900', color: '#fff', lineHeight: '1.1', marginBottom: '16px' }}>
          Fuel Your <span style={{
            background: 'linear-gradient(135deg, #C9A84C, #E5C76B)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'
          }}>Fitness Journey</span>
        </h1>
        <p style={{ color: '#666', fontSize: '16px', maxWidth: '500px', margin: '0 auto' }}>
          Science-backed formulas and premium ingredients to help you achieve your goals faster
        </p>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '48px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '40px', alignItems: 'start' }}>

          {/* Sidebar */}
          <div style={{
            background: '#111', border: '1px solid #1A1A1A',
            borderRadius: '8px', padding: '32px',
            position: 'sticky', top: '130px',
          }}>
            <h3 style={{ color: '#fff', fontWeight: '700', fontSize: '16px', marginBottom: '24px', letterSpacing: '1px' }}>
              Filters
            </h3>

            {/* Categories */}
            <div style={{ marginBottom: '32px' }}>
              <p style={{ color: '#C9A84C', fontSize: '11px', fontWeight: '600', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '16px' }}>
                Categories
              </p>
              {categories.map(cat => (
                <button key={cat.id} onClick={() => setActiveCategory(cat.id)} style={{
                  width: '100%', display: 'flex', justifyContent: 'space-between',
                  alignItems: 'center', padding: '10px 12px', marginBottom: '4px',
                  borderRadius: '4px', border: 'none', cursor: 'pointer',
                  background: activeCategory === cat.id ? 'rgba(201,168,76,0.1)' : 'transparent',
                  color: activeCategory === cat.id ? '#C9A84C' : '#666',
                  fontSize: '14px', fontWeight: activeCategory === cat.id ? '600' : '400',
                  transition: 'all 0.2s', textAlign: 'left',
                }}>
                  <span>{cat.label}</span>
                  <span style={{
                    background: activeCategory === cat.id ? 'rgba(201,168,76,0.2)' : '#1A1A1A',
                    color: activeCategory === cat.id ? '#C9A84C' : '#555',
                    fontSize: '11px', padding: '2px 8px', borderRadius: '10px',
                  }}>{cat.count}</span>
                </button>
              ))}
            </div>

            {/* Price Range */}
            <div style={{ marginBottom: '32px' }}>
              <p style={{ color: '#C9A84C', fontSize: '11px', fontWeight: '600', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '16px' }}>
                Price Range
              </p>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <input
                  type="number" placeholder="Min"
                  value={minPrice} onChange={e => setMinPrice(e.target.value)}
                  style={{
                    flex: 1, padding: '8px 12px', background: '#0A0A0A',
                    border: '1px solid #333', borderRadius: '4px',
                    color: '#fff', fontSize: '13px', outline: 'none',
                  }}
                />
                <span style={{ color: '#444' }}>—</span>
                <input
                  type="number" placeholder="Max"
                  value={maxPrice} onChange={e => setMaxPrice(e.target.value)}
                  style={{
                    flex: 1, padding: '8px 12px', background: '#0A0A0A',
                    border: '1px solid #333', borderRadius: '4px',
                    color: '#fff', fontSize: '13px', outline: 'none',
                  }}
                />
              </div>
            </div>

            {/* Reset */}
            <button onClick={() => {
              setActiveCategory('all');
              setMinPrice('');
              setMaxPrice('');
              setSortBy('featured');
            }} style={{
              width: '100%', padding: '10px',
              background: 'transparent', border: '1px solid #333',
              borderRadius: '4px', color: '#666',
              fontSize: '13px', cursor: 'pointer', transition: 'all 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.borderColor = '#C9A84C'}
              onMouseLeave={e => e.currentTarget.style.borderColor = '#333'}
            >Reset Filters</button>
          </div>

          {/* Products */}
          <div>
            {/* Top Bar */}
            <div style={{
              display: 'flex', justifyContent: 'space-between',
              alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap', gap: '16px',
            }}>
              <p style={{ color: '#666', fontSize: '14px' }}>
                <span style={{ color: '#fff', fontWeight: '600' }}>{filtered.length}</span> products found
              </p>
              <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{
                padding: '10px 16px', background: '#111',
                border: '1px solid #333', borderRadius: '4px',
                color: '#fff', fontSize: '13px', cursor: 'pointer', outline: 'none',
              }}>
                <option value="featured">Sort by: Featured</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
                <option value="rating">Best Rating</option>
              </select>
            </div>

            {/* Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
              gap: '24px',
            }}>
              {filtered.map(product => (
                <div key={product.id} style={{
                  background: '#111', border: '1px solid #1A1A1A',
                  borderRadius: '8px', overflow: 'hidden', transition: 'all 0.3s',
                }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'rgba(201,168,76,0.4)';
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.4)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = '#1A1A1A';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <div style={{ position: 'relative' }}>
                    <img src={product.image} alt={product.name} style={{
                      width: '100%', height: '200px', objectFit: 'cover',
                    }} />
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
                    {product.oldPrice && (
                      <span style={{
                        position: 'absolute', top: '12px', right: '12px',
                        background: '#FF5722', color: '#fff',
                        fontSize: '10px', fontWeight: '700',
                        padding: '4px 8px', borderRadius: '2px',
                      }}>
                        -{Math.round((1 - product.price / product.oldPrice) * 100)}%
                      </span>
                    )}
                  </div>

                  <div style={{ padding: '20px' }}>
                    <div style={{ display: 'flex', gap: '4px', marginBottom: '8px' }}>
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={11} fill="#C9A84C" color="#C9A84C" />
                      ))}
                      <span style={{ color: '#555', fontSize: '11px', marginLeft: '4px' }}>({product.reviews})</span>
                    </div>

                    <h3 style={{ color: '#fff', fontWeight: '700', fontSize: '15px', marginBottom: '6px' }}>
                      Radiant {product.name}
                    </h3>
                    <p style={{ color: '#555', fontSize: '12px', marginBottom: '16px', lineHeight: '1.5' }}>
                      {product.description}
                    </p>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div>
                        <span style={{ color: '#C9A84C', fontWeight: '800', fontSize: '18px' }}>
                          ${product.price}
                        </span>
                        {product.oldPrice && (
                          <span style={{ color: '#444', fontSize: '13px', textDecoration: 'line-through', marginLeft: '6px' }}>
                            ${product.oldPrice}
                          </span>
                        )}
                      </div>
                      <Link to={`/product/${product.slug}`} style={{
                        background: 'linear-gradient(135deg, #C9A84C, #E5C76B)',
                        color: '#0A0A0A', padding: '8px 14px',
                        borderRadius: '4px', fontSize: '11px', fontWeight: '700',
                        display: 'flex', alignItems: 'center', gap: '5px',
                      }}>
                        <ShoppingCart size={12} /> Add to Cart
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Empty State */}
            {filtered.length === 0 && (
              <div style={{ textAlign: 'center', padding: '80px 24px' }}>
                <p style={{ color: '#444', fontSize: '48px', marginBottom: '16px' }}>🔍</p>
                <h3 style={{ color: '#fff', fontWeight: '700', marginBottom: '8px' }}>No products found</h3>
                <p style={{ color: '#555', fontSize: '14px' }}>Try adjusting your filters</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}