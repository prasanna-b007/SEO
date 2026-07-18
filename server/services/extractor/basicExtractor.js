const cheerio = require("cheerio");

function extract(html) {
  const $ = cheerio.load(html || "");
  const title = $("title").text().trim() || null;
  const metaDescription = $('meta[name="description"]').attr("content") || null;

  return {
    title,
    metaDescription,
  };
}

module.exports = { extract };
