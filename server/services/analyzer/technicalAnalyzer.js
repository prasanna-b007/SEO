function analyze(technical) {
  const issues = [];
  let score = 100;

  if (technical.error) {
    issues.push(`Request failed: ${technical.error}`);
    score = 0;
    return { score, issues };
  }

  if (technical.status && technical.status >= 400) {
    issues.push(`HTTP status ${technical.status}`);
    score = 0;
  }

  if (technical.responseTimeMs && technical.responseTimeMs > 3000) {
    issues.push(`Slow response time: ${technical.responseTimeMs}ms`);
    score = Math.min(score, 60);
  }

  return { score, issues };
}

module.exports = { analyze };
