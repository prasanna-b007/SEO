import React from 'react';

function WebsiteOverview({ data }) {
  if (!data) return null;

  const getStatusIcon = (isGood) => {
    return isGood ? (
      <span style={{ color: '#10b981', marginRight: '8px' }}>✓</span>
    ) : (
      <span style={{ color: '#ef4444', marginRight: '8px' }}>✗</span>
    );
  };

  return (
    <div className="website-overview" style={{
      backgroundColor: '#ffffff',
      borderRadius: '12px',
      padding: '24px',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      border: '1px solid #e5e7eb',
      marginBottom: '24px'
    }}>
      <h2 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#111827', marginBottom: '20px', borderBottom: '2px solid #f3f4f6', paddingBottom: '12px' }}>
        Website Overview
      </h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
        <div style={{ padding: '12px', backgroundColor: '#f9fafb', borderRadius: '8px' }}>
          <div style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '4px' }}>URL</div>
          <div style={{ fontWeight: '500', color: '#374151', wordBreak: 'break-all' }}>{data.url || 'N/A'}</div>
        </div>
        
        <div style={{ padding: '12px', backgroundColor: '#f9fafb', borderRadius: '8px' }}>
          <div style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '4px' }}>Domain</div>
          <div style={{ fontWeight: '500', color: '#374151', wordBreak: 'break-all' }}>{data.domain || 'N/A'}</div>
        </div>
        
        <div style={{ padding: '12px', backgroundColor: '#f9fafb', borderRadius: '8px' }}>
          <div style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '4px' }}>Title</div>
          <div style={{ fontWeight: '500', color: '#374151', wordBreak: 'break-all' }}>{data.title || 'N/A'}</div>
        </div>

        <div style={{ padding: '12px', backgroundColor: '#f9fafb', borderRadius: '8px' }}>
          <div style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '4px' }}>Meta Description</div>
          <div style={{ fontWeight: '500', color: '#374151', fontSize: '0.875rem' }}>{data.description || 'N/A'}</div>
        </div>
        
        <div style={{ padding: '12px', backgroundColor: '#f9fafb', borderRadius: '8px' }}>
          <div style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '4px' }}>Language</div>
          <div style={{ fontWeight: '500', color: '#374151' }}>{data.language || 'N/A'}</div>
        </div>

        <div style={{ padding: '12px', backgroundColor: '#f9fafb', borderRadius: '8px' }}>
          <div style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '4px' }}>Charset</div>
          <div style={{ fontWeight: '500', color: '#374151' }}>{data.charset || 'N/A'}</div>
        </div>
        
        <div style={{ padding: '12px', backgroundColor: '#f9fafb', borderRadius: '8px' }}>
          <div style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '4px' }}>HTTPS</div>
          <div style={{ fontWeight: '500', color: '#374151', display: 'flex', alignItems: 'center' }}>
            {getStatusIcon(data.isHttps)}
            {data.isHttps ? 'Secure (Yes)' : 'Not Secure (No)'}
          </div>
        </div>
        
        <div style={{ padding: '12px', backgroundColor: '#f9fafb', borderRadius: '8px' }}>
          <div style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '4px' }}>Response Time</div>
          <div style={{ fontWeight: '500', color: '#374151', display: 'flex', alignItems: 'center' }}>
            {getStatusIcon(data.responseTime < 1000)}
            {data.responseTime ? `${data.responseTime}ms` : 'N/A'}
          </div>
        </div>
      </div>
    </div>
  );
}

export default WebsiteOverview;
