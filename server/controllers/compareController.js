const scrapeWebsite = require('../services/scraper');

const compareWebsites = async (req, res) => {
  try {
    const { websiteA, websiteB } = req.body;

    if (!websiteA || !websiteB) {
      return res.status(400).json({ message: "Please provide both websiteA and websiteB." });
    }

    // Run both analyses concurrently
    const [reportA, reportB] = await Promise.all([
      scrapeWebsite(websiteA),
      scrapeWebsite(websiteB)
    ]);

    // Compare logic
    const scoreA = reportA.summary?.totalScore || 0;
    const scoreB = reportB.summary?.totalScore || 0;
    
    const bdA = reportA.summary?.breakdown || {};
    const bdB = reportB.summary?.breakdown || {};

    const categories = { title: 20, meta: 15, headings: 15, images: 15, links: 10, technical: 25 };
    const categoryComparison = [];

    Object.keys(categories).forEach(cat => {
      // breakdown values are now objects with score and maxScore
      const sA = (bdA[cat]?.score || 0) / (bdA[cat]?.maxScore || categories[cat]);
      const sB = (bdB[cat]?.score || 0) / (bdB[cat]?.maxScore || categories[cat]);
      
      let winner = 'Tie';
      if (sA > sB) winner = websiteA;
      else if (sB > sA) winner = websiteB;

      // Formatting category name
      const formattedCategory = cat.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
      
      categoryComparison.push({
        category: formattedCategory,
        winner
      });
    });

    let overallWinner = 'Tie';
    if (scoreA > scoreB) overallWinner = websiteA;
    else if (scoreB > scoreA) overallWinner = websiteB;

    const result = {
      websiteA: {
        url: websiteA,
        score: scoreA,
        grade: scoreA >= 90 ? 'Excellent' : scoreA >= 70 ? 'Good' : 'Needs Work'
      },
      websiteB: {
        url: websiteB,
        score: scoreB,
        grade: scoreB >= 90 ? 'Excellent' : scoreB >= 70 ? 'Good' : 'Needs Work'
      },
      categoryComparison,
      overallWinner
    };

    res.json(result);
  } catch (error) {
    console.error(`\n--- ERROR [compareController.js : compareWebsites : Line 64] ---`);
    console.error(error.stack);
    res.status(500).json({ message: "Comparison failed", error: error.message });
  }
};

module.exports = { compareWebsites };
