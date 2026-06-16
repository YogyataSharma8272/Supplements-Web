import React from 'react';

export default function AnnouncementBar() {
  return (
    <div style={{
      background: 'linear-gradient(90deg, var(--navy), var(--navy-3), var(--navy))',
      borderBottom: '1px solid rgba(192,198,204,0.12)',
      padding: '10px 0',
      textAlign: 'center',
      fontSize: '13px',
      color: 'var(--accent)',
      letterSpacing: '2px',
      fontWeight: '500',
    }}>
      ✦ FREE SHIPPING ON ORDERS OVER $100 &nbsp;|&nbsp; SCIENCE-BACKED FORMULAS &nbsp;|&nbsp; 30-DAY MONEY BACK GUARANTEE ✦
    </div>
  );
}