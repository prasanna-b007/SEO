function analyze({ title }) {
  const issues = [];
  let score = 100;

  if (!title) {
    issues.push("Missing title tag");
    score = 0;
  } else {
    if (title.length < 30) {
      issues.push("Title is very short");
      score = Math.min(score, 60);
    } else if (title.length > 70) {
      issues.push("Title is too long");
      score = Math.min(score, 70);
    }
  }

  return { score, issues };
}

module.exports = { analyze };
