const puppeteer = require("puppeteer");

async function fetchHtml(url) {
  let browser;
  try {
    browser = await puppeteer.launch({ headless: "new" });
    const page = await browser.newPage();
    await page.goto(url, { waitUntil: "networkidle2", timeout: 30000 });
    const html = await page.content();
    const finalUrl = page.url();
    return {
      html,
      finalUrl,
      method: "puppeteer",
    };
  } finally {
    if (browser) await browser.close();
  }
}

module.exports = {
  fetchHtml,
};
