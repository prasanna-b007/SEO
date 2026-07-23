const scrapeWebsite = require("../services/scraper");

const analyzeWebsite = async (req, res) => {
  try {
    const { url } = req.body;
    console.log(`\n--- [analyzeController.js : analyzeWebsite : Line 6] ---`);
    console.log(`req.body url: ${url}`);
    
    if (!url) {
      console.error(`[analyzeController.js : analyzeWebsite : Line 10] Missing url`);
      return res.status(400).json({ message: "Missing 'url' in request body" });
    }
    
    const result = await scrapeWebsite(url);
    
    // Check if a timeout leaked into the technical issues
    if (result.analysis?.technical?.issues?.some(issue => issue.toLowerCase().includes('timeout'))) {
      console.error(`[analyzeController.js : analyzeWebsite : Line 16] Timeout detected in technical issues`);
      // Return a clean 504 Gateway Timeout error
      return res.status(504).json({ message: "Website took too long to respond, please try again" });
    }
    
    console.log(`[analyzeController.js : analyzeWebsite : Line 21] final response generated`);
    res.json(result);
  } catch (error) {
    console.error(`\n--- ERROR [analyzeController.js : analyzeWebsite : Line 24] ---`);
    console.error(error.stack);
    
    const errorMsg = error.message ? String(error.message).toLowerCase() : '';
    console.log("ERROR MESSAGE LOWERCASED IS:", errorMsg);
    if (errorMsg.includes('timeout') || errorMsg.includes('timed_out')) {
      return res.status(504).json({ message: "Website took too long to respond, please try again" });
    }
    
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { analyzeWebsite };
