function analyze({ metaDescription }) {
  const issues = [];
  let score = 100;

  if (!metaDescription) {
    issues.push("Missing meta description");
    score = 0;
  } else {
    if (metaDescription.length < 50) {
      issues.push("Meta description is very short");
      score = Math.min(score, 60);
    } else if (metaDescription.length > 160) {
      issues.push("Meta description is too long");
      score = Math.min(score, 70);
    }
  }

  return { score, issues };
}

module.exports = { analyze };
