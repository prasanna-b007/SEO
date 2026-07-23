import { useNavigate } from "react-router-dom";
import UrlInput from "../components/UrlInput";

function Home() {
  const navigate = useNavigate();

  const handleAnalyze = (url) => {
    // Navigate to analyze page with URL in state
    navigate("/analyze", { state: { url } });
  };

  return (
    <div className="home-page">
      <div className="hero-section">
        <h1 className="hero-title">
          SEO Ranking & Website Analysis System
        </h1>
        <p className="hero-subtitle">
          Analyze your website instantly. Uncover technical SEO issues, gain actionable insights, and improve your search engine rankings.
        </p>
        
        <div className="input-section">
          <UrlInput onAnalyze={handleAnalyze} isLoading={false} />
        </div>
        
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🚀</div>
            <h3>Fast & Accurate</h3>
            <p>Get results in seconds with deep crawling technology.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Detailed Breakdown</h3>
            <p>Score your Title, Meta, Headings, Links, and Technical SEO.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💡</div>
            <h3>Actionable Advice</h3>
            <p>Receive clear, prioritized recommendations to fix issues.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
