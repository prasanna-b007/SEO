import React from 'react';

function AnalysisCard({ title, data }) {
  if (!data) return null;

  const isGood = data.status && data.status.toLowerCase() === 'good';
  const statusColor = isGood ? '#10b981' : (data.status?.toLowerCase() === 'warning' ? '#f59e0b' : '#ef4444');
  const bgColor = isGood ? '#ecfdf5' : (data.status?.toLowerCase() === 'warning' ? '#fffbeb' : '#fef2f2');

  const formattedTitle = title.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());

  return (
    <div className="analysis-card" style={{
      backgroundColor: '#ffffff',
      borderRadius: '12px',
      padding: '24px',
      boxShadow: '0 2px 4px -1px rgba(0, 0, 0, 0.05)',
      border: '1px solid #e5e7eb',
      borderLeft: `6px solid ${statusColor}`,
      marginBottom: '16px',
      transition: 'transform 0.2s, box-shadow 0.2s',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#111827', margin: 0, textTransform: 'capitalize' }}>
          {formattedTitle}
        </h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {data.score !== undefined && data.maxScore !== undefined && (
            <span style={{ fontWeight: '600', fontSize: '1.1rem', color: '#4b5563' }}>
              {data.score}/{data.maxScore}
            </span>
          )}
          <span style={{
            padding: '4px 12px',
            borderRadius: '9999px',
            fontSize: '0.875rem',
            fontWeight: '600',
            backgroundColor: bgColor,
            color: statusColor,
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
          }}>
            {data.status || (isGood ? 'Good' : 'Needs Fix')}
          </span>
        </div>
      </div>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        
        {data.value && (
           <div style={{ padding: '12px', backgroundColor: '#f9fafb', borderRadius: '8px' }}>
            <div style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '4px', fontWeight: '500' }}>Current Value</div>
            <div style={{ color: '#374151', wordBreak: 'break-word', fontSize: '0.95rem' }}>{data.value}</div>
          </div>
        )}

        {data.issues && data.issues.length > 0 ? (
          <div>
            <div style={{ fontSize: '0.875rem', color: '#ef4444', marginBottom: '8px', fontWeight: '600', display: 'flex', alignItems: 'center' }}>
              <span style={{ marginRight: '6px' }}>⚠️</span> Issues Found
            </div>
            <ul style={{ margin: 0, paddingLeft: '20px', color: '#4b5563', fontSize: '0.95rem', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {data.issues.map((issue, idx) => (
                <li key={idx}>{issue}</li>
              ))}
            </ul>
          </div>
        ) : (
          <div>
            <div style={{ fontSize: '0.875rem', color: '#10b981', fontWeight: '600', display: 'flex', alignItems: 'center' }}>
              <span style={{ marginRight: '6px' }}>✓</span> No Issues Found
            </div>
          </div>
        )}

        {data.recommendation && (
          <div style={{ 
            marginTop: '8px',
            padding: '12px 16px', 
            backgroundColor: '#f3f4f6', 
            borderRadius: '8px',
            borderLeft: '4px solid #3b82f6'
          }}>
            <div style={{ fontSize: '0.875rem', color: '#3b82f6', marginBottom: '4px', fontWeight: '600' }}>Recommendation</div>
            <div style={{ color: '#1f2937', fontSize: '0.95rem' }}>{data.recommendation}</div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AnalysisCard;
