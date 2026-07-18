const Report = require("../models/Report");

function generateReport({ url, crawledWith, extractors, analyzers, score, recommendations }) {
  const report = new Report({ url, crawledWith, extractors, analyzers, score, recommendations, generatedAt: new Date() });
  return report.toJSON();
}

module.exports = { generateReport };
