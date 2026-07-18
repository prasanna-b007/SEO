const cheerio = require("cheerio");

function extract(html) {
  const $ = cheerio.load(html || "");
  const headingCounts = {};
  const h1Texts = [];

  for (let i = 1; i <= 6; i++) {
    const tag = `h${i}`;
    const nodes = $(tag);
    headingCounts[tag] = nodes.length;
    if (i === 1) {
      nodes.each((_, el) => h1Texts.push($(el).text().trim()));
    }
  }

  return {
    headingCounts,
    h1Count: headingCounts.h1 || 0,
    h1Texts,
  };
}

module.exports = { extract };
