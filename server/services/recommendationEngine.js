function generateRecommendations(analyzers) {
  const recommendations = [];

  if (analyzers.title && analyzers.title.issues.length) {
    recommendations.push("Update the title to be 50-60 characters and include primary keywords.");
  }

  if (analyzers.meta && analyzers.meta.issues.length) {
    recommendations.push("Add or improve the meta description to about 150 characters.");
  }

  if (analyzers.heading && analyzers.heading.issues.length) {
    recommendations.push("Ensure a single clear H1 exists on the page.");
  }

  if (analyzers.image && analyzers.image.issues.length) {
    recommendations.push("Add descriptive alt attributes to images for accessibility and SEO.");
  }

  if (analyzers.technical && analyzers.technical.issues.length) {
    recommendations.push("Investigate HTTP errors and slow response times; consider CDN or caching.");
  }

  return recommendations;
}

module.exports = { generateRecommendations };
