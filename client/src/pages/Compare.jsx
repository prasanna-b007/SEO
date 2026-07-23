import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';

function Compare() {
  const [websiteA, setWebsiteA] = useState('');
  const [websiteB, setWebsiteB] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const handleCompare = async (e) => {
    e.preventDefault();
    if (!websiteA || !websiteB) {
      setError("Please enter both websites.");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    // Simple validation (add https:// if missing)
    let urlA = websiteA;
    if (!/^https?:\/\//i.test(urlA)) urlA = `https://${urlA}`;
    
    let urlB = websiteB;
    if (!/^https?:\/\//i.test(urlB)) urlB = `https://${urlB}`;

    try {
      const response = await axios.post('http://localhost:5000/api/compare', { 
        websiteA: urlA, 
        websiteB: urlB 
      });
      setResult(response.data);
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Failed to compare websites.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="compare-page" style={{ maxWidth: '1000px', margin: '0 auto', padding: '40px 20px', fontFamily: 'sans-serif' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
        <h1 style={{ margin: 0, fontSize: '2.5rem', color: '#111827' }}>Website Comparison</h1>
        <Link to="/" style={{ padding: '10px 20px', backgroundColor: '#f3f4f6', color: '#374151', textDecoration: 'none', borderRadius: '8px', fontWeight: '600' }}>
          Back Home
        </Link>
      </div>

      <div style={{ backgroundColor: 'white', padding: '32px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', marginBottom: '40px' }}>
        <form onSubmit={handleCompare} style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', alignItems: 'flex-end' }}>
          <div style={{ flex: '1', minWidth: '250px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#374151' }}>Website A</label>
            <input 
              type="text" 
              placeholder="e.g., amazon.com" 
              value={websiteA} 
              onChange={(e) => setWebsiteA(e.target.value)} 
              disabled={loading}
              style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #d1d5db', boxSizing: 'border-box' }}
            />
          </div>
          
          <div style={{ paddingBottom: '12px', fontWeight: 'bold', color: '#9ca3af' }}>VS</div>

          <div style={{ flex: '1', minWidth: '250px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#374151' }}>Website B</label>
            <input 
              type="text" 
              placeholder="e.g., flipkart.com" 
              value={websiteB} 
              onChange={(e) => setWebsiteB(e.target.value)} 
              disabled={loading}
              style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #d1d5db', boxSizing: 'border-box' }}
            />
          </div>

          <button 
            type="submit" 
            disabled={loading || !websiteA || !websiteB} 
            style={{ 
              padding: '12px 32px', 
              backgroundColor: '#3b82f6', 
              color: 'white', 
              border: 'none', 
              borderRadius: '8px',
              fontWeight: 'bold',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: (loading || !websiteA || !websiteB) ? 0.7 : 1,
              height: '43px'
            }}
          >
            {loading ? "Comparing..." : "Compare"}
          </button>
        </form>

        {error && (
          <div style={{ marginTop: '20px', padding: '16px', backgroundColor: '#fef2f2', color: '#ef4444', borderRadius: '8px', border: '1px solid #fecaca' }}>
            {error}
          </div>
        )}
      </div>

      {loading && (
        <div style={{ textAlign: 'center', padding: '60px' }}>
          <LoadingSpinner />
          <h3 style={{ marginTop: '20px', color: '#374151' }}>Analyzing Both Websites...</h3>
          <p style={{ color: '#6b7280' }}>This may take up to 60 seconds.</p>
        </div>
      )}

      {result && !loading && (
        <div>
          {/* Top Score Comparison */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '32px' }}>
            <div style={{ backgroundColor: 'white', padding: '32px', borderRadius: '12px', textAlign: 'center', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', borderTop: `6px solid ${result.overallWinner === result.websiteA.url ? '#10b981' : '#d1d5db'}` }}>
              <h2 style={{ margin: '0 0 8px 0', fontSize: '1.25rem', color: '#4b5563', wordBreak: 'break-all' }}>{result.websiteA.url}</h2>
              <div style={{ fontSize: '4rem', fontWeight: 'bold', color: result.websiteA.score >= 90 ? '#10b981' : result.websiteA.score >= 70 ? '#f59e0b' : '#ef4444', lineHeight: '1', margin: '16px 0' }}>
                {result.websiteA.score}
              </div>
              <div style={{ fontSize: '1.25rem', fontWeight: '600', color: '#374151' }}>{result.websiteA.grade}</div>
              {result.overallWinner === result.websiteA.url && (
                <div style={{ display: 'inline-block', marginTop: '16px', padding: '4px 12px', backgroundColor: '#ecfdf5', color: '#10b981', borderRadius: '9999px', fontWeight: 'bold', fontSize: '0.875rem' }}>
                  🏆 OVERALL WINNER
                </div>
              )}
            </div>

            <div style={{ backgroundColor: 'white', padding: '32px', borderRadius: '12px', textAlign: 'center', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', borderTop: `6px solid ${result.overallWinner === result.websiteB.url ? '#10b981' : '#d1d5db'}` }}>
              <h2 style={{ margin: '0 0 8px 0', fontSize: '1.25rem', color: '#4b5563', wordBreak: 'break-all' }}>{result.websiteB.url}</h2>
              <div style={{ fontSize: '4rem', fontWeight: 'bold', color: result.websiteB.score >= 90 ? '#10b981' : result.websiteB.score >= 70 ? '#f59e0b' : '#ef4444', lineHeight: '1', margin: '16px 0' }}>
                {result.websiteB.score}
              </div>
              <div style={{ fontSize: '1.25rem', fontWeight: '600', color: '#374151' }}>{result.websiteB.grade}</div>
              {result.overallWinner === result.websiteB.url && (
                <div style={{ display: 'inline-block', marginTop: '16px', padding: '4px 12px', backgroundColor: '#ecfdf5', color: '#10b981', borderRadius: '9999px', fontWeight: 'bold', fontSize: '0.875rem' }}>
                  🏆 OVERALL WINNER
                </div>
              )}
            </div>
          </div>

          {/* Category Breakdown Table */}
          <div style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
            <div style={{ padding: '24px', backgroundColor: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
              <h3 style={{ margin: 0, fontSize: '1.25rem', color: '#111827' }}>Category Comparison</h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {result.categoryComparison.map((cat, idx) => (
                <div key={idx} style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  padding: '20px 24px', 
                  borderBottom: idx === result.categoryComparison.length - 1 ? 'none' : '1px solid #e5e7eb'
                }}>
                  <div style={{ flex: '1', fontWeight: '600', color: '#4b5563' }}>{cat.category}</div>
                  <div style={{ flex: '1', textAlign: 'right', fontWeight: 'bold', color: cat.winner !== 'Tie' ? '#3b82f6' : '#6b7280' }}>
                    {cat.winner === 'Tie' ? 'Tie' : `Winner: ${new URL(cat.winner).hostname}`}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default Compare;
