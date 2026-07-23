function analyze({ title }) {
  const issues = [];
  let score = 100;
  let status = "Good";
  let recommendation = "Title length is within the recommended range.";

  // Remove extra spaces
  title = title ? title.trim() : "";

  const exists = title.length > 0;
  const length = title.length;

  // Check if title exists
  if (!exists) {
    status = "Poor";
    score = 0;
    issues.push("Missing title tag");
    recommendation =
      "Add a descriptive title between 30 and 60 characters.";
  }

  // Check title length
  else if (length < 30) {
    status = "Needs Improvement";
    score = 60;
    issues.push("Title is too short");
    recommendation =
      "Increase the title length to between 30 and 60 characters.";
  }

  else if (length > 60) {
    status = "Needs Improvement";
    score = 70;
    issues.push("Title is too long");
    recommendation =
      "Reduce the title length to between 30 and 60 characters.";
  }

  return {
    value: title,
    exists,
    length,
    recommendedLength: "30-60 characters",
    status,
    score,
    issues,
    recommendation,
  };
}

module.exports = { analyze };