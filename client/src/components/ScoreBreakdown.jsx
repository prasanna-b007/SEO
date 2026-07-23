import React from 'react';

function ScoreBreakdown({ summary }) {
  if (!summary || !summary.breakdown) return null;

  return (
    <div className="score-breakdown" style={{
      backgroundColor: '#ffffff',
      borderRadius: '12px',
      padding: '24px',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      border: '1px solid #e5e7eb',
      marginBottom: '24px'
    }}>
      <h2 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#111827', marginBottom: '20px', borderBottom: '2px solid #f3f4f6', paddingBottom: '12px' }}>
        Score Breakdown
      </h2>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {Object.entries(summary.breakdown).map(([category, scores]) => {
          // Format category name (e.g. metaDescription -> Meta Description)
          const formattedCategory = category.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
          const maxScore = scores.maxScore || 1; // Prevent division by zero
          const percentage = (scores.score / maxScore) * 100;
          
          let color = '#ef4444'; // Red
          if (percentage >= 90) color = '#10b981'; // Green
          else if (percentage >= 70) color = '#f59e0b'; // Orange

          return (
            <div key={category} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: '500', color: '#374151', textTransform: 'capitalize' }}>
                  {formattedCategory}
                </span>
                <span style={{ fontWeight: '600', color: color }}>
                  {scores.score}/{scores.maxScore}
                </span>
              </div>
              <div style={{ width: '100%', height: '8px', backgroundColor: '#e5e7eb', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ 
                  height: '100%', 
                  width: `${percentage}%`, 
                  backgroundColor: color,
                  borderRadius: '4px',
                  transition: 'width 1s ease-out'
                }}></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ScoreBreakdown;
