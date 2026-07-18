const scrapeWebsite = require("../services/scraper");

const analyzeWebsite = async (req, res) => {
  try {
    const { url } = req.body;
    if (!url) return res.status(400).json({ message: "Missing 'url' in request body" });
    const result = await scrapeWebsite(url);
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { analyzeWebsite };
