function analyze({ imageCount, missingAlt }) {
  const issues = [];
  let score = 100;

  if (imageCount === 0) {
    issues.push("No images found");
    score = Math.min(score, 80);
  }

  if (missingAlt > 0) {
    issues.push(`${missingAlt} image(s) missing alt attribute`);
    score = Math.min(score, 60);
  }

  return { score, issues };
}

module.exports = { analyze };
