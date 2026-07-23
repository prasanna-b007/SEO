import React, { useState, useEffect, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { reportService } from "../services/reportService";

function History() {
  const navigate = useNavigate();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Search and Sort State
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("latest"); // latest, oldest, highest, lowest
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  const fetchReports = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await reportService.getAllReports();
      setReports(data);
    } catch (err) {
      setError(err.message || "Failed to load reports");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const handleView = async (id) => {
    try {
      const report = await reportService.getReportById(id);
      navigate("/report", { state: { report } });
    } catch (err) {
      alert("Failed to fetch report details. It may have been deleted.");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this report?")) {
      try {
        await reportService.deleteReport(id);
        fetchReports();
      } catch (err) {
        alert("Failed to delete report: " + err.message);
      }
    }
  };

  // Filter and Sort logic
  const filteredAndSortedReports = useMemo(() => {
    let result = [...reports];

    // Search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(r => 
        (r.website?.url && r.website.url.toLowerCase().includes(term)) ||
        (r.website?.domain && r.website.domain.toLowerCase().includes(term))
      );
    }

    // Sort
    result.sort((a, b) => {
      if (sortOption === "latest") {
        return new Date(b.generatedAt) - new Date(a.generatedAt);
      } else if (sortOption === "oldest") {
        return new Date(a.generatedAt) - new Date(b.generatedAt);
      } else if (sortOption === "highest") {
        return (b.summary?.totalScore || 0) - (a.summary?.totalScore || 0);
      } else if (sortOption === "lowest") {
        return (a.summary?.totalScore || 0) - (b.summary?.totalScore || 0);
      }
      return 0;
    });

    return result;
  }, [reports, searchTerm, sortOption]);

  // Pagination logic
  const totalPages = Math.ceil(filteredAndSortedReports.length / itemsPerPage);
  const currentReports = filteredAndSortedReports.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const getScoreColor = (score) => {
    if (score >= 90) return '#10b981';
    if (score >= 70) return '#f59e0b';
    return '#ef4444';
  };

  const getScoreGrade = (score) => {
    if (score >= 90) return 'Excellent';
    if (score >= 70) return 'Good';
    return 'Needs Work';
  };

  if (loading) {
    return (
      <div className="history-page" style={{ textAlign: 'center', padding: '100px' }}>
        <h2>Loading Reports...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="history-page" style={{ textAlign: 'center', padding: '100px' }}>
        <h2 style={{ color: '#ef4444' }}>Error Loading History</h2>
        <p>{error}</p>
        <button onClick={fetchReports} className="btn btn-primary">Try Again</button>
      </div>
    );
  }

  if (reports.length === 0) {
    return (
      <div className="history-page" style={{ textAlign: 'center', padding: '100px' }}>
        <h2>No Reports Found</h2>
        <p style={{ color: '#666', marginBottom: '30px' }}>Start your first SEO analysis.</p>
        <Link to="/" className="btn btn-primary">Analyze Website</Link>
      </div>
    );
  }

  return (
    <div className="history-page" style={{ maxWidth: '1000px', margin: '0 auto', padding: '40px 20px' }}>
      <h1 style={{ marginBottom: '24px', color: '#111827' }}>Analysis History</h1>
      
      {/* Controls */}
      <div style={{ display: 'flex', gap: '16px', marginBottom: '32px', flexWrap: 'wrap' }}>
        <input 
          type="text" 
          placeholder="Search... (e.g. amazon)" 
          value={searchTerm}
          onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
          style={{ flex: '1', minWidth: '250px', padding: '12px', borderRadius: '8px', border: '1px solid #d1d5db' }}
        />
        <select 
          value={sortOption} 
          onChange={(e) => { setSortOption(e.target.value); setCurrentPage(1); }}
          style={{ padding: '12px', borderRadius: '8px', border: '1px solid #d1d5db', backgroundColor: 'white' }}
        >
          <option value="latest">Latest</option>
          <option value="oldest">Oldest</option>
          <option value="highest">Highest Score</option>
          <option value="lowest">Lowest Score</option>
        </select>
      </div>

      {/* Report List */}
      {currentReports.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px', color: '#6b7280' }}>
          No reports match your search.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {currentReports.map(report => {
            const score = report.summary?.totalScore || 0;
            const scoreColor = getScoreColor(score);
            const date = new Date(report.generatedAt).toLocaleDateString('en-GB', {
              day: 'numeric', month: 'short', year: 'numeric'
            });

            return (
              <div key={report._id} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                backgroundColor: 'white',
                padding: '24px',
                borderRadius: '12px',
                border: '1px solid #e5e7eb',
                boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
                flexWrap: 'wrap',
                gap: '16px'
              }}>
                <div style={{ flex: '1', minWidth: '200px' }}>
                  <h3 style={{ margin: '0 0 8px 0', fontSize: '1.25rem', color: '#111827' }}>
                    {report.website?.domain || report.website?.url || 'Unknown Website'}
                  </h3>
                  <div style={{ color: '#6b7280', fontSize: '0.875rem' }}>Generated: {date}</div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ color: '#6b7280', fontSize: '0.875rem', marginBottom: '4px' }}>SEO Score</div>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                      <span style={{ fontSize: '2rem', fontWeight: 'bold', color: scoreColor, lineHeight: '1' }}>{score}</span>
                      <span style={{ fontWeight: '600', color: scoreColor }}>{getScoreGrade(score)}</span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '12px' }}>
                    <button 
                      onClick={() => handleView(report._id)}
                      style={{ padding: '8px 16px', backgroundColor: '#eff6ff', color: '#3b82f6', border: '1px solid #bfdbfe', borderRadius: '6px', fontWeight: '500', cursor: 'pointer' }}
                    >
                      View
                    </button>
                    <button 
                      onClick={() => handleDelete(report._id)}
                      style={{ padding: '8px 16px', backgroundColor: '#fef2f2', color: '#ef4444', border: '1px solid #fecaca', borderRadius: '6px', fontWeight: '500', cursor: 'pointer' }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '40px' }}>
          <button 
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(p => p - 1)}
            style={{ padding: '8px 16px', border: '1px solid #d1d5db', borderRadius: '6px', backgroundColor: currentPage === 1 ? '#f3f4f6' : 'white', cursor: currentPage === 1 ? 'not-allowed' : 'pointer' }}
          >
            Previous
          </button>
          
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              style={{
                padding: '8px 16px',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                backgroundColor: currentPage === page ? '#3b82f6' : 'white',
                color: currentPage === page ? 'white' : '#374151',
                cursor: 'pointer'
              }}
            >
              {page}
            </button>
          ))}

          <button 
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(p => p + 1)}
            style={{ padding: '8px 16px', border: '1px solid #d1d5db', borderRadius: '6px', backgroundColor: currentPage === totalPages ? '#f3f4f6' : 'white', cursor: currentPage === totalPages ? 'not-allowed' : 'pointer' }}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default History;
