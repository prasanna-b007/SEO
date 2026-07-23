function analyze({ h1 = [], h2 = [], h3 = [] }) {

  const issues = [];
  let score = 100;
  let status = "Good";
  let recommendation = "Heading structure looks good.";

  const h1Count = h1.length;
  const h2Count = h2.length;
  const h3Count = h3.length;

  // H1 Validation
  if (h1Count === 0) {
    status = "Poor";
    score = 0;
    issues.push("Missing H1 tag");
    recommendation = "Add one descriptive H1 tag to the page.";
  }

  else if (h1Count > 1) {
    status = "Needs Improvement";
    score = 60;
    issues.push("Multiple H1 tags found");
    recommendation =
      "Use only one H1 tag per page.";
  }

  return {
    h1Count,
    h2Count,
    h3Count,

    status,
    score,

    issues,

    recommendation
  };

}

module.exports = { analyze };