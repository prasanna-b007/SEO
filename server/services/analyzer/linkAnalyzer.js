function analyze({ linkCount, external, internal }) {
  const issues = [];
  let score = 100;

  if (linkCount === 0) {
    issues.push("No links found on page");
    score = Math.min(score, 80);
  }

  // Suggest to reduce external links if too many
  if (external > internal && linkCount > 5) {
    issues.push("More external links than internal links");
    score = Math.min(score, 70);
  }

  return { score, issues };
}

module.exports = { analyze };
