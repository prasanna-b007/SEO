const cheerio = require("cheerio");

function extract(html) {
  const $ = cheerio.load(html || "");
  const headingCounts = {};
  const h1 = [];
  const h2 = [];
  const h3 = [];

  for (let i = 1; i <= 6; i++) {
    const tag = `h${i}`;
    const nodes = $(tag);
    headingCounts[tag] = nodes.length;

    nodes.each((_, el) => {
      const text = $(el).text().trim();
      if (i === 1) h1.push(text);
      if (i === 2) h2.push(text);
      if (i === 3) h3.push(text);
    });
  }

  return {
    headingCounts,
    h1,
    h2,
    h3,
    h1Count: headingCounts.h1 || 0,
  };
}

module.exports = { extract };
