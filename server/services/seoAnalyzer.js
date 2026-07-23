const titleAnalyzer = require("./analyzer/titleAnalyzer");
const metaAnalyzer = require("./analyzer/metaAnalyzer");
const headingAnalyzer = require("./analyzer/headingAnalyzer");
const imageAnalyzer = require("./analyzer/imageAnalyzer");
const linkAnalyzer = require("./analyzer/linkAnalyzer");
const technicalAnalyzer = require("./analyzer/technicalAnalyzer");
const { calculateScore } = require("./scoreCalculator");
const { generateRecommendations } = require("./recommendationEngine");

function analyzeSEO(data) {
  const title = titleAnalyzer.analyze(data);
  const meta = metaAnalyzer.analyze(data);
  const headings = headingAnalyzer.analyze(data);
  const images = imageAnalyzer.analyze(data);
  const links = linkAnalyzer.analyze(data);
  const technical = technicalAnalyzer.analyze(data.technical);

  const analysis = {
    title,
    meta,
    headings,
    images,
    links,
    technical,
  };

  const summary = calculateScore(analysis);
  const { recommendations } = generateRecommendations(analysis);

  return {
    analysis,
    summary,
    recommendations
  };
}

module.exports = { analyzeSEO };
