function analyze({ links = [], linkCount = 0, internal = 0, external = 0 }) {
  const issues = [];
  let score = 100;
  let status = "Good";
  let recommendation = "Link structure looks good.";

  if (linkCount === 0) {
    status = "Poor";
    score = 0;
    issues.push("No links found on the page.");
    recommendation = "Add internal and external links to improve navigation and SEO.";
    return { linkCount, internal, external, status, score, issues, recommendation };
  }

  if (internal === 0) {
    status = "Needs Improvement";
    score = Math.min(score, 70);
    issues.push("No internal links found.");
    recommendation = "Add internal links to help users and search engines navigate the site.";
  }

  if (external === 0) {
    status = status === "Good" ? "Needs Improvement" : status;
    score = Math.min(score, 80);
    issues.push("No external links found.");
    recommendation = "Include a few high-quality external links to improve authority.";
  }

  if (external / linkCount > 0.7) {
    status = status === "Good" ? "Needs Improvement" : status;
    score = Math.min(score, 70);
    issues.push("Too many external links relative to internal links.");
    recommendation = "Balance internal and external links for better SEO.";
  }

  return {
    linkCount,
    internal,
    external,
    status,
    score,
    issues,
    recommendation,
  };
}

module.exports = { analyze };