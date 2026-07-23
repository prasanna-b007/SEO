import { useState } from "react";

function UrlInput({ onAnalyze, isLoading }) {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!url) {
      setError("Please enter a URL");
      return;
    }
    
    // Basic URL validation
    let validUrl = url;
    if (!/^https?:\/\//i.test(url)) {
      validUrl = `https://${url}`;
    }
    
    try {
      new URL(validUrl);
      setError("");
      onAnalyze(validUrl);
    } catch (_) {
      setError("Please enter a valid URL");
    }
  };

  return (
    <form className="url-input-container" onSubmit={handleSubmit}>
      <div className="input-wrapper">
        <input
          type="text"
          className="url-input"
          placeholder="Enter Website URL (e.g., example.com)"
          value={url}
          onChange={(e) => {
            setUrl(e.target.value);
            if (error) setError("");
          }}
          disabled={isLoading}
        />
        <button 
          type="submit" 
          className="analyze-btn"
          disabled={isLoading}
        >
          {isLoading ? 'Analyzing...' : 'Analyze'}
        </button>
      </div>
      {error && <div className="error-message">{error}</div>}
    </form>
  );
}

export default UrlInput;
