// Orchestrator that uses smaller crawler/extractor/analyzer modules
const axiosCrawler = require("./crawler/axiosCrawler");
const puppeteerCrawler = require("./crawler/puppeteerCrawler");

const basicExtractor = require("./extractor/basicExtractor");
const headingExtractor = require("./extractor/headingExtractor");
const imageExtractor = require("./extractor/imageExtractor");
const linkExtractor = require("./extractor/linkExtractor");
const technicalExtractor = require("./extractor/technicalExtractor");

const seoAnalyzer = require("./seoAnalyzer");
const scoreCalculator = require("./scoreCalculator");
const recommendationEngine = require("./recommendationEngine");
const reportGenerator = require("./reportGenerator");

async function scrapeWebsite(url) {
  let crawlResult;
  try {
    try {
      crawlResult = await axiosCrawler.fetchHtml(url);
    } catch (err) {
      console.warn(`[scraper.js : scrapeWebsite : Line 22] axios fallback to puppeteer: ${err.message}`);
      crawlResult = await puppeteerCrawler.fetchHtml(url);
    }

    const html = crawlResult.html || "";
    if ((!html || html.length < 200) && crawlResult.method !== 'puppeteer') {
      try {
        const pu = await puppeteerCrawler.fetchHtml(url);
        if (pu.html && pu.html.length > html.length) crawlResult = pu;
      } catch (e) {
        console.warn(`[scraper.js : scrapeWebsite : Line 32] puppeteer fallback failed: ${e.message}`);
      }
    }

    const extractors = {};
    const finalHtml = crawlResult.html || "";
    const finalUrl = crawlResult.finalUrl || url;

    try { extractors.basic = basicExtractor.extract(finalHtml); } catch (e) { console.error(`[scraper.js : scrapeWebsite : basicExtractor]`, e.stack); }
    try { extractors.heading = headingExtractor.extract(finalHtml); } catch (e) { console.error(`[scraper.js : scrapeWebsite : headingExtractor]`, e.stack); }
    try { extractors.image = imageExtractor.extract(finalHtml); } catch (e) { console.error(`[scraper.js : scrapeWebsite : imageExtractor]`, e.stack); }
    try { extractors.link = linkExtractor.extract(finalHtml, finalUrl); } catch (e) { console.error(`[scraper.js : scrapeWebsite : linkExtractor]`, e.stack); }
    try { extractors.technical = await technicalExtractor.extract(finalUrl); } catch (e) { console.error(`[scraper.js : scrapeWebsite : technicalExtractor]`, e.stack); }

    const scraperData = {
      ...extractors.basic,
      ...extractors.heading,
      ...extractors.image,
      ...extractors.link,
      technical: extractors.technical || {},
    };

    console.log(`[scraper.js : scrapeWebsite : Line 54] scraperData extracted keys: ${Object.keys(scraperData)}`);

    let seoResult;
    try {
      seoResult = seoAnalyzer.analyzeSEO(scraperData);
    } catch (e) {
      console.error(`\n--- ERROR [scraper.js : scrapeWebsite : Line 60] ---`);
      console.error(e.stack);
      throw e;
    }

    console.log(`[scraper.js : scrapeWebsite : Line 65] seoResult keys: ${Object.keys(seoResult)}`);

    let report;
    try {
      report = await reportGenerator.generateReport(url, scraperData, seoResult);
    } catch (e) {
      console.error(`\n--- ERROR [scraper.js : scrapeWebsite : Line 71] ---`);
      console.error(e.stack);
      throw e;
    }

    console.log(`[scraper.js : scrapeWebsite : Line 76] report generated with ID: ${report._id}`);

    return report;

  } catch (error) {
    console.error(`\n--- ERROR [scraper.js : scrapeWebsite : Line 81] ---`);
    console.error(error.stack);
    throw error;
  }
}

module.exports = scrapeWebsite;
