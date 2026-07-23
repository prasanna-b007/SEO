/**
 * SEO Report Generator Module
 * Purpose: Packages all extracted and analyzed data into a single, structured report object.
 */
const Report = require("../models/Report");

async function generateReport(url, extractedData, seoResult) {
  try {
    let domain = "";
    try {
      domain = new URL(url).hostname;
    } catch (e) {
      domain = url;
    }

    const website = {
      url: url,
      domain: domain,
      title: extractedData.title || "",
      description: extractedData.metaDescription || "",
      language: extractedData.language || "en",
      charset: extractedData.charset || "UTF-8",
      responseTime: extractedData.technical?.responseTime || "N/A",
      https: extractedData.technical?.isHttps || url.startsWith('https')
    };

    const generatedAt = new Date().toISOString();

    const reportData = {
      website,
      analysis: seoResult.analysis,
      summary: seoResult.summary,
      recommendations: seoResult.recommendations,
      generatedAt
    };

    console.log(`[reportGenerator.js : generateReport : Line 35] reportData created`);

    const savedReport = await Report.create(reportData);
    
    console.log(`[reportGenerator.js : generateReport : Line 39] savedReport ID: ${savedReport._id}`);
    
    return savedReport;
  } catch (error) {
    console.error(`\n--- ERROR [reportGenerator.js : generateReport : Line 43] ---`);
    console.error(error.stack);
    throw error;
  }
}

module.exports = { generateReport };
