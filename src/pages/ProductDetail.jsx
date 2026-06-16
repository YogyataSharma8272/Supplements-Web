import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, ShoppingCart, ArrowLeft, CheckCircle, Shield, Truck, RefreshCw } from 'lucide-react';
import { products } from '../data/products';

export default function ProductDetail() {
  const { slug } = useParams();
  const product = products.find(p => p.slug === slug) || products[0];
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3);

  const tabs = ['description', 'ingredients', 'reviews'];

  return (
    <div style={{ background: 'var(--navy)', minHeight: '100vh', paddingTop: '113px' }}>

      {/* Breadcrumb */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '24px 24px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Link to="/shop" style={{
            display: 'flex', alignItems: 'center', gap: '6px',
            color: 'var(--muted)', fontSize: '13px', transition: 'color 0.2s',
          }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--muted)'}
          >
            <ArrowLeft size={14} /> Back to Shop
          </Link>
          <span style={{ color: 'var(--muted)' }}>›</span>
          <span style={{ color: 'var(--accent)', fontSize: '13px' }}>Radiant {product.name}</span>
        </div>
      </div>

      {/* Main Product Section */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'start' }}>

          {/* Left — Image */}
          <div>
            <div style={{
              background: 'var(--navy-2)', border: '1px solid var(--navy-3)',
              borderRadius: '12px', overflow: 'hidden',
              position: 'relative',
            }}>
              <img src={product.image} alt={product.name} style={{
                width: '100%', height: '460px', objectFit: 'cover',
              }} />
              {product.badge && (
                <span style={{
                  position: 'absolute', top: '20px', left: '20px',
                  background: product.badge === 'Sale' ? '#FF5722' : 'var(--accent)',
                  color: product.badge === 'Sale' ? '#fff' : 'var(--navy)',
                  fontSize: '11px', fontWeight: '700',
                  padding: '6px 14px', borderRadius: '2px',
                  letterSpacing: '1px', textTransform: 'uppercase',
                }}>{product.badge}</span>
              )}
            </div>

            {/* Trust badges */}
            <div style={{
              display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '12px', marginTop: '16px',
            }}>
              {[
                { icon: <Shield size={16} color="var(--accent)" />, label: '30-Day Guarantee' },
                { icon: <Truck size={16} color="var(--accent)" />, label: 'Free Shipping $100+' },
                { icon: <RefreshCw size={16} color="var(--accent)" />, label: 'Easy Returns' },
              ].map((badge, i) => (
                <div key={i} style={{
                  background: 'var(--navy-2)', border: '1px solid var(--navy-3)',
                  borderRadius: '6px', padding: '12px',
                  display: 'flex', flexDirection: 'column',
                  alignItems: 'center', gap: '6px', textAlign: 'center',
                }}>
                  {badge.icon}
                  <span style={{ color: 'var(--muted)', fontSize: '11px' }}>{badge.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Details */}
          <div>
            {/* Category */}
            <span style={{
              fontSize: '11px', color: 'var(--accent)', fontWeight: '600',
              letterSpacing: '2px', textTransform: 'uppercase',
              padding: '4px 12px', border: '1px solid var(--border)',
              borderRadius: '2px', marginBottom: '16px', display: 'inline-block',
            }}>{product.category}</span>

            <h1 style={{ color: 'var(--white)', fontWeight: '900', fontSize: 'clamp(28px, 4vw, 42px)', marginBottom: '16px', lineHeight: '1.2' }}>
              Radiant {product.name}
            </h1>

            {/* Rating */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px' }}>
              <div style={{ display: 'flex', gap: '3px' }}>
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="var(--accent)" color="var(--accent)" />)}
              </div>
              <span style={{ color: 'var(--accent)', fontWeight: '700' }}>4.9</span>
              <span style={{ color: 'var(--muted)', fontSize: '13px' }}>({product.reviews} reviews)</span>
            </div>

            <p style={{ color: 'var(--muted)', fontSize: '15px', lineHeight: '1.8', marginBottom: '32px' }}>
              {product.description}. Formulated with premium bioavailable ingredients for maximum absorption and effectiveness. Science-backed and third-party tested for purity and potency.
            </p>

            {/* Benefits */}
            <div style={{ marginBottom: '32px' }}>
              {['Maximum bioavailability formula', 'Third-party lab tested', 'Non-GMO & vegan certified', 'Fast-acting absorption'].map((b, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                  <CheckCircle size={16} color="var(--accent)" />
                  <span style={{ color: 'var(--gray-light)', fontSize: '14px' }}>{b}</span>
                </div>
              ))}
            </div>

            {/* Price */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' }}>
              <span style={{ color: 'var(--accent)', fontWeight: '900', fontSize: '42px' }}>
                ${product.price}
              </span>
              {product.oldPrice && (
                <span style={{ color: 'var(--muted)', fontSize: '22px', textDecoration: 'line-through' }}>
                  ${product.oldPrice}
                </span>
              )}
            </div>

            {/* Quantity + Add to Cart */}
            <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', alignItems: 'center' }}>
              {/* Quantity */}
              <div style={{
                display: 'flex', alignItems: 'center',
                border: '1px solid var(--navy-3)', borderRadius: '4px', overflow: 'hidden',
              }}>
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))} style={{
                  width: '40px', height: '48px', background: 'var(--navy-2)',
                  border: 'none', color: 'var(--white)', fontSize: '18px', cursor: 'pointer',
                }}>−</button>
                <span style={{
                  width: '48px', textAlign: 'center',
                  color: 'var(--white)', fontWeight: '700', fontSize: '16px',
                  borderLeft: '1px solid var(--navy-3)', borderRight: '1px solid var(--navy-3)',
                  lineHeight: '48px',
                }}>{quantity}</span>
                <button onClick={() => setQuantity(q => q + 1)} style={{
                  width: '40px', height: '48px', background: 'var(--navy-2)',
                  border: 'none', color: 'var(--white)', fontSize: '18px', cursor: 'pointer',
                }}>+</button>
              </div>

              {/* Add to Cart */}
              <button onClick={handleAddToCart} style={{
                flex: 1, padding: '14px 24px',
                background: added
                  ? 'linear-gradient(135deg, var(--accent-dark), var(--accent))'
                  : 'linear-gradient(135deg, var(--accent), var(--accent-light))',
                border: 'none', borderRadius: '4px',
                color: 'var(--navy)', fontWeight: '700', fontSize: '14px',
                letterSpacing: '1px', textTransform: 'uppercase',
                cursor: 'pointer', transition: 'all 0.3s',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
              }}>
                <ShoppingCart size={16} />
                {added ? 'Added to Cart! ✓' : 'Add to Cart'}
              </button>
            </div>

            {/* Subscribe & Save */}
            <div style={{
              background: 'var(--navy-2)', border: '1px solid var(--border)',
              borderRadius: '6px', padding: '16px',
              display: 'flex', alignItems: 'center', gap: '12px',
            }}>
              <span style={{ fontSize: '20px' }}>🔄</span>
              <div>
                <div style={{ color: 'var(--white)', fontWeight: '600', fontSize: '14px' }}>Subscribe & Save 20%</div>
                <div style={{ color: 'var(--muted)', fontSize: '12px' }}>Get ${(product.price * 0.8).toFixed(2)}/month with auto-delivery</div>
              </div>
              <span style={{
                marginLeft: 'auto', background: 'rgba(192,198,204,0.08)',
                color: 'var(--accent)', fontSize: '12px', fontWeight: '700',
                padding: '4px 10px', borderRadius: '2px',
              }}>SAVE 20%</span>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div style={{ marginTop: '80px' }}>
          {/* Tab Headers */}
          <div style={{ display: 'flex', borderBottom: '1px solid #1A1A1A', marginBottom: '40px' }}>
            {tabs.map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} style={{
                padding: '16px 32px', background: 'none', border: 'none',
                color: activeTab === tab ? '#C9A84C' : '#555',
                fontWeight: activeTab === tab ? '700' : '400',
                fontSize: '14px', letterSpacing: '1px', textTransform: 'capitalize',
                cursor: 'pointer', transition: 'all 0.3s',
                borderBottom: activeTab === tab ? '2px solid #C9A84C' : '2px solid transparent',
                marginBottom: '-1px',
              }}>{tab}</button>
            ))}
          </div>

          {/* Tab Content */}
          {activeTab === 'description' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
              <div>
                <h3 style={{ color: '#fff', fontWeight: '700', fontSize: '20px', marginBottom: '16px' }}>
                  Product Overview
                </h3>
                <p style={{ color: '#666', fontSize: '15px', lineHeight: '1.8', marginBottom: '16px' }}>
                  Radiant {product.name} is formulated using cutting-edge nutritional science to deliver maximum results. Each ingredient is carefully selected for its bioavailability and efficacy.
                </p>
                <p style={{ color: '#666', fontSize: '15px', lineHeight: '1.8' }}>
                  Our proprietary delivery system ensures faster absorption, getting nutrients into your bloodstream up to 3× faster than standard supplements.
                </p>
              </div>
              <div>
                <h3 style={{ color: '#fff', fontWeight: '700', fontSize: '20px', marginBottom: '16px' }}>
                  Key Benefits
                </h3>
                {['Enhanced bioavailability', 'Rapid nutrient absorption', 'Science-backed formula', 'Clean label ingredients', 'Third-party tested', 'Vegan & Non-GMO'].map((b, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                    <CheckCircle size={14} color="#C9A84C" />
                    <span style={{ color: '#ccc', fontSize: '14px' }}>{b}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'ingredients' && (
            <div>
              <h3 style={{ color: '#fff', fontWeight: '700', fontSize: '20px', marginBottom: '24px' }}>
                Full Ingredient List
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
                {[
                  { name: 'Vitamin C', amount: '500mg', benefit: 'Immune Support' },
                  { name: 'Zinc', amount: '15mg', benefit: 'Immunity Boost' },
                  { name: 'Magnesium', amount: '200mg', benefit: 'Muscle & Nerve' },
                  { name: 'B-Complex', amount: '100%DV', benefit: 'Energy Metabolism' },
                  { name: 'Glutathione', amount: '250mg', benefit: 'Antioxidant' },
                  { name: 'Elderberry Extract', amount: '150mg', benefit: 'Immune Defense' },
                ].map((ing, i) => (
                  <div key={i} style={{
                    background: '#111', border: '1px solid #1A1A1A',
                    borderRadius: '6px', padding: '20px',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  }}>
                    <div>
                      <div style={{ color: '#fff', fontWeight: '600', fontSize: '14px' }}>{ing.name}</div>
                      <div style={{ color: '#555', fontSize: '12px' }}>{ing.benefit}</div>
                    </div>
                    <span style={{
                      color: '#C9A84C', fontWeight: '700', fontSize: '14px',
                      background: 'rgba(201,168,76,0.1)',
                      padding: '4px 10px', borderRadius: '4px',
                    }}>{ing.amount}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '32px', marginBottom: '40px' }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '64px', fontWeight: '900', color: '#C9A84C', lineHeight: '1' }}>4.9</div>
                  <div style={{ display: 'flex', gap: '4px', justifyContent: 'center', margin: '8px 0' }}>
                    {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="#C9A84C" color="#C9A84C" />)}
                  </div>
                  <div style={{ color: '#555', fontSize: '13px' }}>{product.reviews} reviews</div>
                </div>
                <div style={{ flex: 1 }}>
                  {[5, 4, 3, 2, 1].map((star, i) => {
                    const pcts = [78, 15, 5, 1, 1];
                    return (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                        <span style={{ color: '#555', fontSize: '12px', width: '16px' }}>{star}</span>
                        <Star size={12} fill="#C9A84C" color="#C9A84C" />
                        <div style={{ flex: 1, height: '6px', background: '#1A1A1A', borderRadius: '3px' }}>
                          <div style={{ width: `${pcts[i]}%`, height: '100%', background: 'linear-gradient(90deg, #C9A84C, #E5C76B)', borderRadius: '3px' }} />
                        </div>
                        <span style={{ color: '#555', fontSize: '12px', width: '32px' }}>{pcts[i]}%</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Reviews */}
              {[
                { name: 'Sarah M.', rating: 5, date: 'Mar 10, 2026', text: 'Absolutely love this product! I noticed a real difference in my energy levels within the first week.' },
                { name: 'James K.', rating: 5, date: 'Feb 28, 2026', text: 'Best supplement I have ever tried. The quality is outstanding and the results speak for themselves.' },
                { name: 'Emily R.', rating: 5, date: 'Feb 15, 2026', text: 'As a professional athlete, I am very picky about what I put in my body. Radiant Web exceeds my standards.' },
              ].map((review, i) => (
                <div key={i} style={{
                  background: '#111', border: '1px solid #1A1A1A',
                  borderRadius: '8px', padding: '24px', marginBottom: '16px',
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{
                        width: '36px', height: '36px', borderRadius: '50%',
                        background: 'linear-gradient(135deg, #C9A84C, #E5C76B)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '14px', fontWeight: '700', color: '#0A0A0A',
                      }}>{review.name[0]}</div>
                      <div>
                        <div style={{ color: '#fff', fontWeight: '600', fontSize: '14px' }}>{review.name}</div>
                        <div style={{ display: 'flex', gap: '2px' }}>
                          {[...Array(review.rating)].map((_, j) => <Star key={j} size={11} fill="#C9A84C" color="#C9A84C" />)}
                        </div>
                      </div>
                    </div>
                    <span style={{ color: '#444', fontSize: '12px' }}>{review.date}</span>
                  </div>
                  <p style={{ color: '#666', fontSize: '14px', lineHeight: '1.7' }}>{review.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div style={{ marginTop: '80px' }}>
            <h2 style={{ color: '#fff', fontWeight: '800', fontSize: '28px', marginBottom: '32px' }}>
              You May Also <span style={{
                background: 'linear-gradient(135deg, #C9A84C, #E5C76B)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              }}>Like</span>
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '24px' }}>
              {related.map(p => (
                <Link to={`/product/${p.slug}`} key={p.id} style={{
                  background: '#111', border: '1px solid #1A1A1A',
                  borderRadius: '8px', overflow: 'hidden',
                  display: 'block', transition: 'all 0.3s',
                }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'rgba(201,168,76,0.4)';
                    e.currentTarget.style.transform = 'translateY(-4px)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = '#1A1A1A';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <img src={p.image} alt={p.name} style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
                  <div style={{ padding: '20px' }}>
                    <h3 style={{ color: '#fff', fontWeight: '700', fontSize: '15px', marginBottom: '8px' }}>
                      Radiant {p.name}
                    </h3>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ color: '#C9A84C', fontWeight: '800', fontSize: '18px' }}>${p.price}</span>
                      <span style={{ color: '#C9A84C', fontSize: '12px', fontWeight: '600' }}>View →</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}