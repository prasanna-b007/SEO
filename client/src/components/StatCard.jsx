import React from 'react';

function StatCard({ title, value, icon, color }) {
  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '24px',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)',
      display: 'flex',
      alignItems: 'center',
      borderLeft: `4px solid ${color}`,
      justifyContent: 'space-between'
    }}>
      <div>
        <p style={{ margin: '0 0 8px 0', color: '#6b7280', fontSize: '0.875rem', fontWeight: '500', textTransform: 'uppercase' }}>
          {title}
        </p>
        <h3 style={{ margin: 0, fontSize: '2rem', color: '#111827', fontWeight: '700' }}>
          {value}
        </h3>
      </div>
      <div style={{
        width: '48px',
        height: '48px',
        borderRadius: '50%',
        backgroundColor: `${color}20`,
        color: color,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '1.5rem'
      }}>
        {icon}
      </div>
    </div>
  );
}

export default StatCard;
