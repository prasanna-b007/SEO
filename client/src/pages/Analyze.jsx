import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { analyzeService } from "../services/analyzeService";
import ErrorCard from "../components/ErrorCard";
import LoadingSpinner from "../components/LoadingSpinner";

function Analyze() {
  const location = useLocation();
  const navigate = useNavigate();
  
  const [url, setUrl] = useState(location.state?.url || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [report, setReport] = useState(null);

  const validateUrl = (inputUrl) => {
    if (!inputUrl) return false;
    let validUrl = inputUrl;
    if (!/^https?:\/\//i.test(inputUrl)) {
      validUrl = `https://${inputUrl}`;
    }
    try {
      new URL(validUrl);
      return validUrl;
    } catch (_) {
      return false;
    }
  };

  const performAnalysis = async (urlToAnalyze) => {
    const validUrl = validateUrl(urlToAnalyze);
    if (!validUrl) {
      setError("Invalid URL: Please enter a valid website address.");
      return;
    }

    setLoading(true);
    setError(null);
    setReport(null);
    
    try {
      const data = await analyzeService.analyzeUrl(validUrl);
      if (data && data.website) {
        setReport(data);
        navigate("/report", { state: { report: data }, replace: true });
      } else {
        setError("Server Error: Received an invalid response from the server.");
      }
    } catch (err) {
      setError(err.message || "Server Error: Failed to analyze the website.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (location.state?.url) {
      performAnalysis(location.state.url);
      // Clear state so refresh doesn't trigger it again unnecessarily
      window.history.replaceState({}, document.title);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    performAnalysis(url);
  };

  return (
    <div className="analyze-page" style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>
      <div className="analyze-container">
        <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Analyze Website</h2>
        
        <form onSubmit={handleSubmit} className="analyze-form" style={{ display: 'flex', gap: '1rem', flexDirection: 'column' }}>
          <input 
            type="text" 
            placeholder="Enter URL to analyze (e.g., example.com)" 
            value={url} 
            onChange={(e) => {
              setUrl(e.target.value);
              if (error) setError(null);
            }} 
            disabled={loading}
            className="url-input"
            style={{ 
              width: '100%', 
              padding: '16px', 
              fontSize: '1.1rem',
              borderRadius: '8px', 
              border: '1px solid #ccc',
              boxSizing: 'border-box'
            }}
          />
          <button 
            type="submit" 
            disabled={loading || !url} 
            className="analyze-btn btn btn-primary"
            style={{ 
              padding: '16px', 
              fontSize: '1.1rem',
              borderRadius: '8px', 
              cursor: loading || !url ? 'not-allowed' : 'pointer',
              opacity: loading || !url ? 0.7 : 1
            }}
          >
            {loading ? "Analyzing..." : "Analyze"}
          </button>
        </form>

        {loading && (
          <div className="loading-screen" style={{ marginTop: '4rem', textAlign: 'center' }}>
            <LoadingSpinner />
            <h3 style={{ marginTop: '1.5rem', color: '#333' }}>Analyzing Website...</h3>
            <p style={{ color: '#666', marginTop: '0.5rem' }}>Please wait...</p>
          </div>
        )}

        {error && (
          <div style={{ marginTop: '2rem' }}>
            <ErrorCard 
              message={error} 
              onRetry={() => performAnalysis(url)} 
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default Analyze;
