/**
 * SEO Score Calculator Module
 * Purpose: Calculates a weighted SEO score based on various analyzer results.
 * Input: analyzerResults (Object containing results from title, meta, headings, etc. analyzers)
 * Output: Object containing the overall score, grade, breakdown, passed/failed modules.
 */

// Define weights for each SEO factor
const WEIGHTS = {
  title: 20,
  meta: 15,
  headings: 15,
  images: 15,
  links: 10,
  technical: 25
};

/**
 * Converts a numeric score to a grade
 * @param {number} score - The overall numeric score (0-100)
 * @returns {string} - The grade string
 */
function getGrade(score) {
  if (score >= 90) return 'Excellent';
  if (score >= 75) return 'Good';
  if (score >= 60) return 'Needs Improvement';
  return 'Poor';
}

/**
 * Calculates the overall SEO score using weighted averages
 * @param {Object} analyzerResults - The results from the SEO Analyzers
 * @returns {Object} - The final score object including summary
 */
function calculateScore(analyzerResults) {
  let overallScore = 0;
  const breakdown = {};
  let passedModules = 0;
  let failedModules = 0;

  // Iterate over each analyzer result
  for (const [key, result] of Object.entries(analyzerResults)) {
    const weight = WEIGHTS[key] || 0; // Default to 0 if weight is not defined
    const score = typeof result.score === 'number' ? result.score : 0;
    
    // Calculate the weighted contribution for this metric
    const weightedScore = (score / 100) * weight;
    
    overallScore += weightedScore;
    
    // Store breakdown details with score and maxScore
    breakdown[key] = {
      score: Math.round(weightedScore),
      maxScore: weight
    };

    // Count passed/failed modules
    if (result.status === 'Good') {
      passedModules++;
    } else {
      failedModules++;
    }
  }

  let totalScore = Math.round(overallScore);
  const grade = getGrade(totalScore);

  return { 
    totalScore, 
    grade,
    breakdown,
    passedModules,
    failedModules
  };
}

module.exports = { calculateScore };
