import React from "react";
import { useLocation, useNavigate, Navigate } from "react-router-dom";
import WebsiteOverview from "../components/WebsiteOverview";
import SEOScoreCard from "../components/SEOScoreCard";
import ScoreBreakdown from "../components/ScoreBreakdown";
import AnalysisCard from "../components/AnalysisCard";
import RecommendationCard from "../components/RecommendationCard";

function Report() {
  const location = useLocation();
  const navigate = useNavigate();
  const report = location.state?.report;

  if (!report) {
    return <Navigate to="/analyze" replace />;
  }

  // Format the generated time nicely
  const generatedTime = report.metadata?.generatedAt 
    ? new Date(report.metadata.generatedAt).toLocaleString(undefined, { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    : new Date().toLocaleString();

  return (
    <div className="report-page" style={{ 
      maxWidth: '1000px', 
      margin: '0 auto', 
      padding: '40px 20px',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#111827', margin: 0 }}>SEO Analysis Report</h1>
        <div style={{ display: 'flex', gap: '12px' }}>
          {report._id && (
            <button 
              onClick={() => window.open(`http://localhost:5000/api/reports/${report._id}/pdf`, '_blank')} 
              style={{ 
                padding: '10px 20px', 
                backgroundColor: '#3b82f6', 
                color: 'white', 
                border: 'none', 
                borderRadius: '8px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'opacity 0.2s'
              }}
              onMouseOver={(e) => e.target.style.opacity = '0.9'}
              onMouseOut={(e) => e.target.style.opacity = '1'}
            >
              Download PDF
            </button>
          )}
          <button 
            onClick={() => navigate('/')} 
            style={{ 
              padding: '10px 20px', 
              backgroundColor: '#f3f4f6', 
              color: '#374151', 
              border: 'none', 
              borderRadius: '8px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'background-color 0.2s'
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#e5e7eb'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#f3f4f6'}
          >
            New Analysis
          </button>
        </div>
      </div>

      <section style={{ marginBottom: '40px' }}>
        <WebsiteOverview data={report.website} />
      </section>

      <section style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '24px',
        marginBottom: '40px'
      }}>
        <SEOScoreCard summary={report.summary} />
        <ScoreBreakdown summary={report.summary} />
      </section>

      <section style={{ marginBottom: '40px' }}>
        <h2 style={{ fontSize: '1.75rem', fontWeight: '700', color: '#111827', marginBottom: '24px', paddingBottom: '12px', borderBottom: '2px solid #f3f4f6' }}>
          Detailed Analysis
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {report.analysis && Object.entries(report.analysis).map(([key, data]) => (
            <AnalysisCard key={key} title={key} data={data} />
          ))}
        </div>
      </section>

      <section style={{ marginBottom: '40px' }}>
        <h2 style={{ fontSize: '1.75rem', fontWeight: '700', color: '#111827', marginBottom: '24px', paddingBottom: '12px', borderBottom: '2px solid #f3f4f6' }}>
          Actionable Recommendations
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {report.recommendations && report.recommendations.length > 0 ? (
            report.recommendations.map((rec, idx) => (
              <RecommendationCard key={idx} recommendation={rec} />
            ))
          ) : (
            <div style={{ 
              padding: '24px', 
              backgroundColor: '#ecfdf5', 
              borderRadius: '8px', 
              border: '1px solid #10b981',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              color: '#047857',
              fontWeight: '500'
            }}>
              <span style={{ fontSize: '1.5rem' }}>🏆</span>
              Excellent work! No significant issues were found.
            </div>
          )}
        </div>
      </section>

      <footer style={{ 
        marginTop: '60px', 
        paddingTop: '24px', 
        borderTop: '1px solid #e5e7eb',
        textAlign: 'center',
        color: '#6b7280',
        fontSize: '0.875rem'
      }}>
        <p>Report Generated on {generatedTime}</p>
      </footer>
    </div>
  );
}

export default Report;
