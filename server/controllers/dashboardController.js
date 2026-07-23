const Report = require('../models/Report');

const getDashboardStats = async (req, res) => {
  try {
    const reports = await Report.find().sort({ generatedAt: -1 });

    const totalReports = reports.length;

    let totalScoreSum = 0;
    let highestScore = 0;
    let lowestScore = 100; // Initialize high
    
    let excellent = 0;
    let good = 0;
    let needsImprovement = 0;
    let poor = 0;

    // For Category Averages
    let titleSum = 0;
    let metaSum = 0;
    let headingsSum = 0;
    let imagesSum = 0;
    let linksSum = 0;
    let technicalSum = 0;
    
    const maxScores = { title: 20, meta: 15, heading: 15, images: 15, links: 10, technical: 25 }; // Standard breakdown

    reports.forEach(report => {
      const score = report.summary?.totalScore || 0;
      totalScoreSum += score;
      if (score > highestScore) highestScore = score;
      if (score < lowestScore) lowestScore = score;

      if (score >= 90) excellent++;
      else if (score >= 70) good++;
      else if (score >= 50) needsImprovement++;
      else poor++;

      // Category scores (bd contains numeric weighted scores)
      const bd = report.summary?.breakdown || {};
      titleSum += ((bd.title?.score || 0) / (bd.title?.maxScore || maxScores.title)) * 100;
      metaSum += ((bd.meta?.score || 0) / (bd.meta?.maxScore || maxScores.meta)) * 100;
      headingsSum += ((bd.headings?.score || 0) / (bd.headings?.maxScore || maxScores.heading)) * 100;
      imagesSum += ((bd.images?.score || 0) / (bd.images?.maxScore || maxScores.images)) * 100;
      linksSum += ((bd.links?.score || 0) / (bd.links?.maxScore || maxScores.links)) * 100;
      technicalSum += ((bd.technical?.score || 0) / (bd.technical?.maxScore || maxScores.technical)) * 100;
    });

    const averageScore = totalReports > 0 ? Math.round(totalScoreSum / totalReports) : 0;
    if (totalReports === 0) {
      highestScore = 0;
      lowestScore = 0;
    }

    // Averages (percentage out of 100 for uniformity on bar chart)
    const categoryAverages = totalReports > 0 ? [
      { name: 'Title', value: Math.round(titleSum / totalReports) },
      { name: 'Meta', value: Math.round(metaSum / totalReports) },
      { name: 'Headings', value: Math.round(headingsSum / totalReports) },
      { name: 'Images', value: Math.round(imagesSum / totalReports) },
      { name: 'Links', value: Math.round(linksSum / totalReports) },
      { name: 'Technical', value: Math.round(technicalSum / totalReports) }
    ] : [];

    // Score History (for line chart)
    const scoreHistory = reports.slice().reverse().map(r => ({
      date: new Date(r.generatedAt).toLocaleDateString(),
      score: r.summary?.totalScore || 0,
      domain: r.website?.domain || 'Website'
    }));

    const recentReports = reports.slice(0, 5);

    res.json({
      totalReports,
      averageScore,
      highestScore,
      lowestScore,
      excellent,
      good,
      needsImprovement,
      poor,
      recentReports,
      categoryAverages,
      scoreHistory
    });

  } catch (error) {
    console.error(`\n--- ERROR [dashboardController.js : getDashboardStats : Line 89] ---`);
    console.error(error.stack);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = {
  getDashboardStats
};
