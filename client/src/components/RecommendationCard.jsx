import React from 'react';

function RecommendationCard({ recommendation }) {
  if (!recommendation) return null;

  const priority = recommendation.priority?.toUpperCase() || 'LOW';
  
  let priorityColor = '#3b82f6'; // Blue for Low
  let bgColor = '#eff6ff';
  
  if (priority === 'HIGH') {
    priorityColor = '#ef4444'; // Red
    bgColor = '#fef2f2';
  } else if (priority === 'MEDIUM') {
    priorityColor = '#f59e0b'; // Orange
    bgColor = '#fffbeb';
  }

  return (
    <div className="recommendation-card" style={{
      backgroundColor: '#ffffff',
      borderRadius: '8px',
      padding: '20px',
      border: '1px solid #e5e7eb',
      borderLeft: `4px solid ${priorityColor}`,
      marginBottom: '12px',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <span style={{
          padding: '4px 10px',
          borderRadius: '6px',
          fontSize: '0.75rem',
          fontWeight: '700',
          backgroundColor: bgColor,
          color: priorityColor,
          letterSpacing: '0.05em'
        }}>
          {priority} PRIORITY
        </span>
        <h4 style={{ margin: 0, fontSize: '1.1rem', fontWeight: '600', color: '#111827' }}>
          {recommendation.message || recommendation.title || recommendation.recommendation}
        </h4>
      </div>
      
      {recommendation.description && (
        <p style={{ margin: 0, marginTop: '8px', color: '#4b5563', fontSize: '0.95rem', lineHeight: '1.5' }}>
          {recommendation.description}
        </p>
      )}
    </div>
  );
}

export default RecommendationCard;
