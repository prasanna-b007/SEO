function analyze({ h1Count }) {
  const issues = [];
  let score = 100;

  if (!h1Count || h1Count === 0) {
    issues.push("No H1 found");
    score = 0;
  } else if (h1Count > 1) {
    issues.push("Multiple H1 tags found");
    score = Math.min(score, 70);
  }

  return { score, issues };
}

module.exports = { analyze };
