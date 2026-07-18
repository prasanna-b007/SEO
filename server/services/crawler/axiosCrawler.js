const axios = require("axios");

async function fetchHtml(url) {
  const response = await axios.get(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
    },
    timeout: 10000,
    maxRedirects: 5,
  });

  // Try to get the final URL if available
  const finalUrl = (response.request && response.request.res && response.request.res.responseUrl) || url;

  return {
    html: response.data,
    status: response.status,
    finalUrl,
    method: "axios"
  };
}

module.exports = {
  fetchHtml,
};
