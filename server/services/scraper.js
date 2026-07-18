// Orchestrator that uses smaller crawler/extractor/analyzer modules
const axiosCrawler = require("./crawler/axiosCrawler");
const puppeteerCrawler = require("./crawler/puppeteerCrawler");

const basicExtractor = require("./extractor/basicExtractor");
const headingExtractor = require("./extractor/headingExtractor");
const imageExtractor = require("./extractor/imageExtractor");
const linkExtractor = require("./extractor/linkExtractor");
const technicalExtractor = require("./extractor/technicalExtractor");

const titleAnalyzer = require("./analyzer/titleAnalyzer");
const metaAnalyzer = require("./analyzer/metaAnalyzer");
const headingAnalyzer = require("./analyzer/headingAnalyzer");
const imageAnalyzer = require("./analyzer/imageAnalyzer");
const linkAnalyzer = require("./analyzer/linkAnalyzer");
const technicalAnalyzer = require("./analyzer/technicalAnalyzer");

const scoreCalculator = require("./scoreCalculator");
const recommendationEngine = require("./recommendationEngine");
const reportGenerator = require("./reportGenerator");

async function scrapeWebsite(url) {
  // Try fast fetch (axios) first
  let crawlResult;
  try {
    crawlResult = await axiosCrawler.fetchHtml(url);
  } catch (err) {
    // fallback to puppeteer when axios fails
    crawlResult = await puppeteerCrawler.fetchHtml(url);
  }

  // If axios returned minimal content, try puppeteer for rendered JS
  const html = crawlResult.html || "";
  if ((!html || html.length < 200) && crawlResult.method !== 'puppeteer') {
    try {
      const pu = await puppeteerCrawler.fetchHtml(url);
      if (pu.html && pu.html.length > html.length) crawlResult = pu;
    } catch (_) {
      // ignore
    }
  }

  const extractors = {};
  extractors.basic = basicExtractor.extract(html);
  extractors.heading = headingExtractor.extract(html);
  extractors.image = imageExtractor.extract(html);
  extractors.link = linkExtractor.extract(html, crawlResult.finalUrl || url);
  extractors.technical = await technicalExtractor.extract(crawlResult.finalUrl || url);

  const analyzers = {};
  analyzers.title = titleAnalyzer.analyze(extractors.basic);
  analyzers.meta = metaAnalyzer.analyze(extractors.basic);
  analyzers.heading = headingAnalyzer.analyze(extractors.heading);
  analyzers.image = imageAnalyzer.analyze(extractors.image);
  analyzers.link = linkAnalyzer.analyze(extractors.link);
  analyzers.technical = technicalAnalyzer.analyze(extractors.technical);

  const score = scoreCalculator.calculateScore(analyzers);
  const recommendations = recommendationEngine.generateRecommendations(analyzers);

  const report = reportGenerator.generateReport({
    url,
    crawledWith: crawlResult.method,
    extractors,
    analyzers,
    score,
    recommendations,
  });

  return report;
}

module.exports = scrapeWebsite;
