import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const blogs = [
  { id: 1, tag: 'Science', title: 'The Science Behind Bioavailable Supplements', desc: 'Discover why molecular-level engineering makes all the difference in nutrient absorption.', author: 'Dr. Sarah Chen', date: 'Mar 12, 2026', read: '5 min read' },
  { id: 2, tag: 'Wellness', title: '5 Morning Habits for Peak Performance', desc: 'Start your day right with these science-backed morning routines for optimal energy.', author: 'Team Radiant', date: 'Mar 10, 2026', read: '4 min read' },
  { id: 3, tag: 'Health', title: 'Immunity 101: Building Your Defense System', desc: 'Learn how to strengthen your immune system with the right nutrients and lifestyle habits.', author: 'Dr. James Chen', date: 'Mar 8, 2026', read: '6 min read' },
  { id: 4, tag: 'Fitness', title: 'Post-Workout Recovery Essentials', desc: 'Maximize your gains and minimize soreness with these proven recovery strategies.', author: 'Emily R.', date: 'Mar 5, 2026', read: '5 min read' },
];

export default function BlogSection() {
  return (
    <section style={{ padding: '100px 0', background: 'var(--navy)', borderTop: '1px solid var(--navy-3)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '60px', flexWrap: 'wrap', gap: '24px' }}>
          <div>
            <p style={{ color: 'var(--accent)', fontSize: '12px', fontWeight: '600', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '16px' }}>
              Latest Insights
            </p>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: '800', color: '#fff', lineHeight: '1.1' }}>
              From the <span style={{
                background: 'linear-gradient(135deg, var(--accent-dark), var(--accent))',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'
              }}>Radiant Blog</span>
            </h2>
          </div>
          <Link to="/blog" style={{
            color: 'var(--accent)', fontSize: '13px', fontWeight: '600',
            letterSpacing: '1px', textTransform: 'uppercase',
            display: 'flex', alignItems: 'center', gap: '8px',
            border: '1px solid rgba(192,198,204,0.3)', padding: '10px 20px', borderRadius: '4px',
          }}>View All <ArrowRight size={14} /></Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '24px' }}>
          {blogs.map(blog => (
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
              <div style={{
                height: '4px',
                background: 'linear-gradient(90deg, var(--accent-dark), var(--accent))',
              }} />
              <div style={{ padding: '24px' }}>
                <span style={{
                  fontSize: '11px', color: 'var(--accent)', fontWeight: '600',
                  letterSpacing: '2px', textTransform: 'uppercase',
                  padding: '4px 10px', borderRadius: '2px',
                  border: '1px solid rgba(192,198,204,0.2)',
                  marginBottom: '16px', display: 'inline-block',
                }}>{blog.tag}</span>
                <h3 style={{ color: '#fff', fontWeight: '700', fontSize: '16px', marginBottom: '10px', lineHeight: '1.4' }}>
                  {blog.title}
                </h3>
                <p style={{ color: 'var(--muted)', fontSize: '13px', lineHeight: '1.6', marginBottom: '20px' }}>
                  {blog.desc}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: 'var(--muted)', fontSize: '12px' }}>{blog.author}</span>
                  <span style={{ color: 'var(--muted)', fontSize: '12px' }}>{blog.read}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}