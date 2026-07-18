const cheerio = require("cheerio");

function extract(html, baseUrl) {
  const $ = cheerio.load(html || "");
  const links = [];
  let internal = 0;
  let external = 0;

  $("a[href]").each((_, el) => {
    const href = $(el).attr("href").trim();
    let isExternal = false;
    try {
      const urlObj = new URL(href, baseUrl);
      const baseHost = new URL(baseUrl).host;
      isExternal = urlObj.host !== baseHost;
    } catch (e) {
      // invalid URL; treat as internal relative
      isExternal = false;
    }

    if (isExternal) external += 1; else internal += 1;
    links.push({ href, external: isExternal });
  });

  return {
    links,
    linkCount: links.length,
    internal,
    external,
  };
}

module.exports = { extract };
