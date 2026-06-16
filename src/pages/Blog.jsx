import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const blogs = [
  {
    id: 1, tag: 'Science', readTime: '5 min read', date: 'Mar 12, 2026',
    author: 'Dr. Sarah Chen', authorRole: 'Head of Research',
    title: 'The Science Behind Bioavailable Supplements',
    desc: 'Discover why molecular-level engineering makes all the difference in nutrient absorption and bioavailability.',
    content: 'Full article content here...',
  },
  {
    id: 2, tag: 'Wellness', readTime: '4 min read', date: 'Mar 10, 2026',
    author: 'Team Radiant', authorRole: 'Wellness Experts',
    title: '5 Morning Habits for Peak Performance',
    desc: 'Start your day right with these science-backed morning routines for optimal energy and focus.',
    content: 'Full article content here...',
  },
  {
    id: 3, tag: 'Health', readTime: '6 min read', date: 'Mar 8, 2026',
    author: 'Dr. James Chen', authorRole: 'Sports Medicine',
    title: 'Immunity 101: Building Your Defense System',
    desc: 'Learn how to strengthen your immune system with the right nutrients and lifestyle habits.',
    content: 'Full article content here...',
  },
  {
    id: 4, tag: 'Fitness', readTime: '5 min read', date: 'Mar 5, 2026',
    author: 'Emily Rodriguez', authorRole: 'Pro Athlete',
    title: 'Post-Workout Recovery Essentials',
    desc: 'Maximize your gains and minimize soreness with these proven recovery strategies.',
    content: 'Full article content here...',
  },
  {
    id: 5, tag: 'Nutrition', readTime: '7 min read', date: 'Mar 2, 2026',
    author: 'Dr. Sarah Chen', authorRole: 'Head of Research',
    title: 'Protein Timing: When to Take Your Supplements',
    desc: 'The optimal timing for supplement consumption can significantly impact your results.',
    content: 'Full article content here...',
  },
  {
    id: 6, tag: 'Science', readTime: '8 min read', date: 'Feb 28, 2026',
    author: 'Dr. James Chen', authorRole: 'Sports Medicine',
    title: 'Magnesium: The Most Underrated Mineral',
    desc: 'Why magnesium deficiency affects 70% of people and how to fix it effectively.',
    content: 'Full article content here...',
  },
];

const tags = ['All', 'Science', 'Wellness', 'Health', 'Fitness', 'Nutrition'];

const tagColors = {
  Science: 'var(--accent)',
  Wellness: '#4CAF50',
  Health: '#2196F3',
  Fitness: '#F44336',
  Nutrition: '#9C27B0',
};

export default function Blog() {
  const [activeTag, setActiveTag] = useState('All');

  const filtered = activeTag === 'All' ? blogs : blogs.filter(b => b.tag === activeTag);

  return (
    <div style={{ background: 'var(--navy)', minHeight: '100vh', paddingTop: '113px' }}>

      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, var(--navy) 0%, var(--navy-3) 50%, var(--navy) 100%)',
        borderBottom: '1px solid var(--navy-3)',
        padding: '80px 24px', textAlign: 'center',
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
          Knowledge Hub
        </p>
        <h1 style={{ fontSize: 'clamp(36px, 6vw, 72px)', fontWeight: '900', color: '#fff', lineHeight: '1.1', marginBottom: '24px' }}>
          The <span style={{
            background: 'linear-gradient(135deg, var(--accent-dark), var(--accent))',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          }}>Radiant Blog</span>
        </h1>
        <p style={{ color: 'var(--muted)', fontSize: '16px', maxWidth: '500px', margin: '0 auto' }}>
          Science-backed insights, wellness tips, and performance strategies from our expert team.
        </p>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '60px 24px' }}>

        {/* Filter Tags */}
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '48px', justifyContent: 'center' }}>
          {tags.map(tag => (
            <button key={tag} onClick={() => setActiveTag(tag)} style={{
              padding: '10px 24px', borderRadius: '100px',
              border: activeTag === tag ? '1px solid var(--accent)' : '1px solid var(--navy-3)',
              background: activeTag === tag ? 'linear-gradient(135deg, var(--accent-dark), var(--accent))' : 'transparent',
              color: activeTag === tag ? 'var(--navy)' : 'var(--gray-light)',
              fontSize: '13px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.3s',
            }}>{tag}</button>
          ))}
        </div>

        {/* Featured Post — first blog */}
        {activeTag === 'All' && (
          <Link to={`/blog/${blogs[0].id}`} style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr',
            gap: '0', background: 'var(--navy-2)',
            border: '1px solid var(--navy-3)', borderRadius: '8px',
            overflow: 'hidden', marginBottom: '32px',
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
            {/* Left visual */}
            <div style={{
              background: 'linear-gradient(135deg, var(--navy-3) 0%, var(--navy-2) 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              padding: '60px', minHeight: '300px',
            }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{
                  width: '80px', height: '80px', borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--accent-dark), var(--accent))',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 16px',
                  fontSize: '32px', fontWeight: '900', color: 'var(--navy)',
                }}>✦</div>
                <span style={{ color: 'var(--accent)', fontSize: '12px', fontWeight: '600', letterSpacing: '2px', textTransform: 'uppercase' }}>
                  Featured Article
                </span>
              </div>
            </div>

            {/* Right content */}
            <div style={{ padding: '48px' }}>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '20px' }}>
                <span style={{
                  fontSize: '11px', color: 'var(--accent)', fontWeight: '600',
                  letterSpacing: '2px', textTransform: 'uppercase',
                  padding: '4px 12px', border: '1px solid rgba(192,198,204,0.12)', borderRadius: '2px',
                }}>{blogs[0].tag}</span>
                <span style={{ color: 'var(--muted)', fontSize: '12px' }}>Featured</span>
              </div>
              <h2 style={{ color: '#fff', fontWeight: '800', fontSize: '24px', marginBottom: '16px', lineHeight: '1.3' }}>
                {blogs[0].title}
              </h2>
              <p style={{ color: 'var(--muted)', fontSize: '15px', lineHeight: '1.7', marginBottom: '24px' }}>
                {blogs[0].desc}
              </p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ color: 'var(--white)', fontSize: '13px', fontWeight: '600' }}>{blogs[0].author}</div>
                  <div style={{ color: 'var(--muted)', fontSize: '12px' }}>{blogs[0].date} · {blogs[0].readTime}</div>
                </div>
                <span style={{
                  display: 'flex', alignItems: 'center', gap: '6px',
                  color: 'var(--accent)', fontSize: '13px', fontWeight: '600',
                }}>Read More <ArrowRight size={14} /></span>
              </div>
            </div>
          </Link>
        )}

        {/* Blog Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '24px',
        }}>
          {(activeTag === 'All' ? filtered.slice(1) : filtered).map(blog => (
            <Link to={`/blog/${blog.id}`} key={blog.id} style={{
              background: 'var(--navy-2)', border: '1px solid var(--navy-3)',
              borderRadius: '8px', overflow: 'hidden',
              display: 'block', transition: 'all 0.3s',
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
              {/* Top color bar */}
              <div style={{
                height: '4px',
                background: `linear-gradient(90deg, ${tagColors[blog.tag] || 'var(--accent)'}, var(--accent))`,
              }} />

              <div style={{ padding: '28px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <span style={{
                    fontSize: '11px', fontWeight: '600', letterSpacing: '2px',
                    textTransform: 'uppercase', padding: '4px 10px',
                    border: '1px solid rgba(192,198,204,0.12)',
                    color: tagColors[blog.tag] || 'var(--accent)', borderRadius: '2px',
                  }}>{blog.tag}</span>
                  <span style={{ color: 'var(--muted)', fontSize: '12px' }}>{blog.readTime}</span>
                </div>

                <h3 style={{ color: '#fff', fontWeight: '700', fontSize: '17px', marginBottom: '10px', lineHeight: '1.4' }}>
                  {blog.title}
                </h3>
                <p style={{ color: 'var(--muted)', fontSize: '13px', lineHeight: '1.6', marginBottom: '24px' }}>
                  {blog.desc}
                </p>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '16px', borderTop: '1px solid var(--navy-3)' }}>
                  <div>
                    <div style={{ color: 'var(--gray-light)', fontSize: '12px', fontWeight: '600' }}>{blog.author}</div>
                    <div style={{ color: 'var(--muted)', fontSize: '11px' }}>{blog.date}</div>
                  </div>
                  <span style={{ color: 'var(--accent)', fontSize: '12px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    Read <ArrowRight size={12} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}