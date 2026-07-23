function analyze({ metaDescription }) {
  const issues = [];
  let score = 100;
  let status = "Good";
  let recommendation =
    "Meta description length is within the recommended range.";

  metaDescription = metaDescription
    ? metaDescription.trim()
    : "";

  const exists = metaDescription.length > 0;
  const length = metaDescription.length;

  if (!exists) {
    status = "Poor";
    score = 0;
    issues.push("Missing meta description");
    recommendation =
      "Add a meta description between 120 and 160 characters.";
  }

  else if (length < 120) {
    status = "Needs Improvement";
    score = 60;
    issues.push("Meta description is too short");
    recommendation =
      "Increase the meta description length to between 120 and 160 characters.";
  }

  else if (length > 160) {
    status = "Needs Improvement";
    score = 70;
    issues.push("Meta description is too long");
    recommendation =
      "Reduce the meta description length to between 120 and 160 characters.";
  }

  return {
    value: metaDescription,
    exists,
    length,
    recommendedLength: "120-160 characters",
    status,
    score,
    issues,
    recommendation,
  };
}

module.exports = { analyze };