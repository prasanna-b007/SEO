import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api";

export const analyzeService = {
  analyzeUrl: async (url) => {
    try {
      // Set a reasonable timeout for the analysis (e.g., 60 seconds)
      const response = await axios.post(`${API_BASE_URL}/analyze`, { url }, { timeout: 60000 });
      return response.data;
    } catch (error) {
      if (error.response) {
        // Server responded with a status other than 2xx
        const status = error.response.status;
        const serverMsg = error.response.data?.message || "";
        
        if (status === 400 && serverMsg.toLowerCase().includes("unreachable")) {
          throw new Error("Website Unreachable: We couldn't access the provided URL. Please make sure it is correct and publicly accessible.");
        }
        
        throw new Error(`Server Error: ${serverMsg || "The server encountered an issue while processing your request."}`);
      } else if (error.code === 'ECONNABORTED' || (error.message && error.message.toLowerCase().includes('timeout'))) {
        throw new Error("Timeout: The website analysis took too long to complete. Please try again later.");
      } else if (error.request) {
        // Request was made but no response received (backend down)
        throw new Error("Network Error: Could not connect to our analysis server. Please check your internet connection or try again later.");
      } else {
        // Something else happened
        throw new Error(error.message || "An unexpected error occurred.");
      }
    }
  },
};
