const axios = require("axios");

async function extract(url) {
  try {
    const start = Date.now();
    const response = await axios.get(url, { timeout: 10000, maxRedirects: 5 });
    const duration = Date.now() - start;

    return {
      status: response.status,
      contentType: (response.headers['content-type'] || null),
      contentLength: response.headers['content-length'] || null,
      responseTimeMs: duration,
    };
  } catch (error) {
    return {
      error: error.message,
    };
  }
}

module.exports = { extract };
