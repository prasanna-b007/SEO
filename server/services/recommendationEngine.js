/**
 * SEO Recommendation Engine
 * Purpose: Converts technical SEO issues into actionable recommendations, deduplicates them, and sorts by priority.
 */

const RECOMMENDATION_RULES = [
  {
    match: /missing title/i,
    solution: "Add a descriptive title between 30 and 60 characters.",
    priority: "High",
    weight: 3
  },
  {
    match: /title is too short/i,
    solution: "Increase the title length to between 30 and 60 characters.",
    priority: "Medium",
    weight: 2
  },
  {
    match: /title is too long/i,
    solution: "Reduce the title length to between 30 and 60 characters.",
    priority: "Low",
    weight: 1
  },
  {
    match: /missing meta description/i,
    solution: "Add a meta description between 120 and 160 characters.",
    priority: "Medium",
    weight: 2
  },
  {
    match: /multiple h1/i,
    solution: "Keep only one H1 tag on the page.",
    priority: "Medium",
    weight: 2
  },
  {
    match: /missing h1/i,
    solution: "Add one descriptive H1 tag.",
    priority: "High",
    weight: 3
  },
  {
    match: /missing alt/i,
    solution: "Add meaningful ALT text to every image.",
    priority: "Medium",
    weight: 2
  },
  {
    match: /no internal links/i,
    solution: "Add internal links to improve navigation.",
    priority: "Medium",
    weight: 2
  },
  {
    match: /https/i,
    solution: "Enable HTTPS using an SSL certificate.",
    priority: "High",
    weight: 3
  },
  {
    match: /robots\.txt/i,
    solution: "Create a robots.txt file.",
    priority: "Medium",
    weight: 2
  },
  {
    match: /sitemap\.xml/i,
    solution: "Generate and submit a sitemap.xml file.",
    priority: "Medium",
    weight: 2
  },
  {
    match: /canonical/i,
    solution: "Add a canonical tag to prevent duplicate content.",
    priority: "Medium",
    weight: 2
  },
  {
    match: /external links/i,
    solution: "Reduce the number of external links on the page.",
    priority: "Low",
    weight: 1
  }
];

function getRecommendationDetails(issueString) {
  for (const rule of RECOMMENDATION_RULES) {
    if (rule.match.test(issueString)) {
      return {
        priority: rule.priority,
        issue: issueString, 
        solution: rule.solution,
        weight: rule.weight
      };
    }
  }
  // Generic fallback for unknown issues
  return {
    priority: "Low",
    issue: issueString,
    solution: "Review and resolve this SEO issue.",
    weight: 1
  };
}

function generateRecommendations(analysisObj) {
  let allIssues = [];

  // Collect All Issues
  for (const moduleName in analysisObj) {
    const moduleData = analysisObj[moduleName];
    if (moduleData && Array.isArray(moduleData.issues)) {
      allIssues = allIssues.concat(moduleData.issues);
    }
  }

  // Generate Recommendations and Remove Duplicates
  const uniqueRecommendationsMap = new Map();

  for (const issue of allIssues) {
    const recDetails = getRecommendationDetails(issue);
    
    // Deduplicate based on the solution text
    if (!uniqueRecommendationsMap.has(recDetails.solution)) {
      uniqueRecommendationsMap.set(recDetails.solution, recDetails);
    }
  }

  const recommendationsList = Array.from(uniqueRecommendationsMap.values());

  // Prioritize Recommendations (Sort by weight descending)
  recommendationsList.sort((a, b) => b.weight - a.weight);

  // Clean up the internal 'weight' property before returning
  const finalRecommendations = recommendationsList.map(rec => ({
    priority: rec.priority,
    issue: rec.issue,
    solution: rec.solution
  }));

  return { recommendations: finalRecommendations };
}

module.exports = { generateRecommendations };
