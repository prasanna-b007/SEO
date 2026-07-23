const cheerio = require("cheerio");

function extract(html) {
  const $ = cheerio.load(html || "");
  const images = [];
  let missingAlt = 0;

  $("img").each((_, el) => {
    const src = $(el).attr("src") || "";
    const alt = $(el).attr("alt") || "";
    if (!alt) missingAlt += 1;
    images.push({ src, alt });
  });

  return {
    images,
    totalImages: images.length,
    imagesWithAlt: images.length - missingAlt,
    imagesWithoutAlt: missingAlt,
  };
}

module.exports = { extract };
