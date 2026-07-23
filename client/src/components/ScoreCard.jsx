function ScoreCard({ summary }) {
  const getGradeColor = (grade) => {
    switch (grade) {
      case "Excellent": return "#10b981"; // Emerald
      case "Good": return "#3b82f6"; // Blue
      case "Needs Improvement": return "#f59e0b"; // Amber
      case "Poor": return "#ef4444"; // Red
      default: return "#6b7280"; // Gray
    }
  };

  const color = getGradeColor(summary.grade);

  return (
    <div className="card score-card">
      <h2 className="card-title text-center">SEO Score</h2>
      
      <div className="score-circle-container">
        <svg viewBox="0 0 36 36" className="circular-chart">
          <path className="circle-bg"
            d="M18 2.0845
              a 15.9155 15.9155 0 0 1 0 31.831
              a 15.9155 15.9155 0 0 1 0 -31.831"
          />
          <path className="circle"
            strokeDasharray={`${summary.overallScore}, 100`}
            style={{ stroke: color }}
            d="M18 2.0845
              a 15.9155 15.9155 0 0 1 0 31.831
              a 15.9155 15.9155 0 0 1 0 -31.831"
          />
          <text x="18" y="20.35" className="percentage">{summary.overallScore}</text>
        </svg>
      </div>

      <div className="grade-badge" style={{ backgroundColor: color }}>
        {summary.grade}
      </div>

      <div className="module-stats">
        <div className="stat">
          <span className="stat-value text-success">{summary.passedModules}</span>
          <span className="stat-label">Passed</span>
        </div>
        <div className="stat">
          <span className="stat-value text-error">{summary.failedModules}</span>
          <span className="stat-label">Failed</span>
        </div>
      </div>
    </div>
  );
}

export default ScoreCard;
