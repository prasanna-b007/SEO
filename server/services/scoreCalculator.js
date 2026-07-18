function calculateScore(analyzerResults) {
  const scores = Object.values(analyzerResults).map(r => (typeof r.score === 'number' ? r.score : 100));
  const sum = scores.reduce((a, b) => a + b, 0);
  const avg = scores.length ? Math.round(sum / scores.length) : 100;
  return { overallScore: avg, breakdown: analyzerResults };
}

module.exports = { calculateScore };
