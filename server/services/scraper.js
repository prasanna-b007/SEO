const axios = require("axios");
const cheerio = require("cheerio");
const puppeteer = require("puppeteer");

async function scrapeWithCheerio(url) {
  const response = await axios.get(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
    },
    timeout: 10000
  });
  const html = response.data;
  const $ = cheerio.load(html);
  
  const title = $("title").text();
  const metaDescription = $('meta[name="description"]').attr("content");
  const h1Count = $("h1").length;
  
  return {
    title: title || "Not Found",
    metaDescription: metaDescription || "Not Found",
    h1Count,
    method: "Cheerio (Static HTML)"
  };
}

async function scrapeWithPuppeteer(url) {
  let browser;
  try {
    browser = await puppeteer.launch({ headless: "new" });
    const page = await browser.newPage();
    await page.goto(url, { waitUntil: "networkidle2", timeout: 30000 });
    
    const data = await page.evaluate(() => {
      const title = document.querySelector("title")?.textContent || "Not Found";
      const metaDescription = document.querySelector('meta[name="description"]')?.getAttribute("content") || "Not Found";
      const h1Count = document.querySelectorAll("h1").length;
      
      return { title, metaDescription, h1Count };
    });
    
    return {
      ...data,
      method: "Puppeteer (JavaScript Rendered)"
    };
  } finally {
    if (browser) await browser.close();
  }
}

async function scrapeWebsite(url) {
  try {
    // Try Cheerio first (faster)
    const cheerioResult = await scrapeWithCheerio(url);
    
    // If content is empty/missing, fallback to Puppeteer
    if (cheerioResult.title === "Not Found" || cheerioResult.h1Count === 0) {
      console.log(`Cheerio got empty results, trying Puppeteer for ${url}`);
      const puppeteerResult = await scrapeWithPuppeteer(url);
      return puppeteerResult;
    }
    
    return cheerioResult;
  } catch (error) {
    // If Cheerio fails, try Puppeteer
    console.log(`Cheerio failed: ${error.message}, trying Puppeteer`);
    try {
      return await scrapeWithPuppeteer(url);
    } catch (puppeteerError) {
      throw new Error(`Both methods failed: ${puppeteerError.message}`);
    }
  }
}

module.exports = scrapeWebsite;
