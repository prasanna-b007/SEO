import React from 'react';

function SEOScoreCard({ summary }) {
  if (!summary) return null;

  const getScoreColor = (score) => {
    if (score >= 90) return '#10b981'; // Green for Excellent
    if (score >= 70) return '#f59e0b'; // Orange for Good
    return '#ef4444'; // Red for Poor
  };

  const scoreColor = getScoreColor(summary.totalScore);

  return (
    <div className="seo-score-card" style={{
      backgroundColor: '#ffffff',
      borderRadius: '12px',
      padding: '32px 24px',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      border: '1px solid #e5e7eb',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100%',
      marginBottom: '24px'
    }}>
      <h2 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#111827', marginBottom: '24px' }}>
        SEO Score
      </h2>
      
      <div style={{
        width: '160px',
        height: '160px',
        borderRadius: '50%',
        border: `12px solid ${scoreColor}33`,
        borderTopColor: scoreColor,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        marginBottom: '16px',
        position: 'relative'
      }}>
        <div style={{
          position: 'absolute',
          top: -12, left: -12, right: -12, bottom: -12,
          borderRadius: '50%',
          border: `12px solid transparent`,
          borderTopColor: scoreColor,
          transform: `rotate(${summary.totalScore * 3.6}deg)`,
          transition: 'transform 1s ease-out'
        }}></div>
        <span style={{ fontSize: '3rem', fontWeight: 'bold', color: '#111827', lineHeight: '1' }}>
          {summary.totalScore}
        </span>
      </div>
      
      <div style={{ 
        fontSize: '1.5rem', 
        fontWeight: '700', 
        color: scoreColor,
        textTransform: 'uppercase',
        letterSpacing: '1px'
      }}>
        {summary.totalScore >= 90 ? 'Excellent' : summary.totalScore >= 70 ? 'Good' : 'Needs Work'}
      </div>
    </div>
  );
}

export default SEOScoreCard;
