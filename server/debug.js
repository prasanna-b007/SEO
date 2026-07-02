const axios = require("axios");
const cheerio = require("cheerio");

async function debugAmazon() {
  try {
    console.log("Fetching Amazon...\n");
    const response = await axios.get("https://amazon.com", {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
      },
      timeout: 10000
    });
    const html = response.data;
    const $ = cheerio.load(html);

    console.log("=== TITLE ===");
    const title = $("title").text();
    console.log(`Found: "${title}"\n`);

    console.log("=== META DESCRIPTION ===");
    const metaDescription = $('meta[name="description"]').attr("content");
    console.log(`Found: "${metaDescription}"\n`);

    console.log("=== ALL META TAGS ===");
    $("meta").each((i, elem) => {
      const name = $(elem).attr("name") || $(elem).attr("property");
      const content = $(elem).attr("content");
      console.log(`${name}: ${content}`);
    });

    console.log("\n=== H1 TAGS ===");
    const h1Count = $("h1").length;
    console.log(`Total H1 count: ${h1Count}`);
    $("h1").each((i, elem) => {
      console.log(`H1 ${i + 1}: ${$(elem).text().substring(0, 100)}`);
    });

    console.log("\n=== H2 TAGS ===");
    const h2Count = $("h2").length;
    console.log(`Total H2 count: ${h2Count}`);
    $("h2").slice(0, 5).each((i, elem) => {
      console.log(`H2 ${i + 1}: ${$(elem).text().substring(0, 100)}`);
    });

    console.log("\n=== IMG TAGS ===");
    const imgCount = $("img").length;
    console.log(`Total IMG count: ${imgCount}`);

    console.log("\n=== LINKS ===");
    const aCount = $("a").length;
    console.log(`Total LINK count: ${aCount}`);

    console.log("\n=== CANONICAL ===");
    const canonical = $('link[rel="canonical"]').attr("href");
    console.log(`Found: "${canonical}"\n`);

    console.log("=== OG TAGS ===");
    const ogTitle = $('meta[property="og:title"]').attr("content");
    const ogDescription = $('meta[property="og:description"]').attr("content");
    const ogImage = $('meta[property="og:image"]').attr("content");
    console.log(`og:title: ${ogTitle}`);
    console.log(`og:description: ${ogDescription}`);
    console.log(`og:image: ${ogImage}`);

  } catch (error) {
    console.error("Error:", error.message);
  }
}

debugAmazon();
