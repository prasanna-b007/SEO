import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { dashboardService } from "../services/dashboardService";
import StatCard from "../components/StatCard";
import LoadingSpinner from "../components/LoadingSpinner";
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
  BarChart, Bar
} from "recharts";

function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await dashboardService.getDashboardStats();
        setStats(data);
      } catch (err) {
        setError(err.message || "Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '100px' }}>
        <LoadingSpinner />
        <h2 style={{ marginTop: '20px' }}>Loading Dashboard...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ textAlign: 'center', padding: '100px' }}>
        <h2 style={{ color: '#ef4444' }}>Error Loading Dashboard</h2>
        <p>{error}</p>
      </div>
    );
  }

  // Pie Chart Data
  const pieData = [
    { name: 'Excellent', value: stats.excellent, color: '#10b981' },
    { name: 'Good', value: stats.good, color: '#3b82f6' },
    { name: 'Needs Improvement', value: stats.needsImprovement, color: '#f59e0b' },
    { name: 'Poor', value: stats.poor, color: '#ef4444' },
  ].filter(d => d.value > 0);

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px', fontFamily: 'sans-serif' }}>
      
      {/* Header & Quick Actions */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px', flexWrap: 'wrap', gap: '20px' }}>
        <h1 style={{ margin: 0, fontSize: '2.5rem', color: '#111827' }}>SEO Dashboard</h1>
        <div style={{ display: 'flex', gap: '12px' }}>
          <Link to="/" style={{ padding: '10px 20px', backgroundColor: '#3b82f6', color: 'white', textDecoration: 'none', borderRadius: '8px', fontWeight: '600' }}>
            New Analysis
          </Link>
          <Link to="/history" style={{ padding: '10px 20px', backgroundColor: '#f3f4f6', color: '#374151', textDecoration: 'none', borderRadius: '8px', fontWeight: '600' }}>
            History
          </Link>
          {/* Mock download report button for UI completeness */}
          <button style={{ padding: '10px 20px', backgroundColor: '#f3f4f6', color: '#374151', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' }}>
            Download Report
          </button>
        </div>
      </div>

      {/* Top Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px', marginBottom: '40px' }}>
        <StatCard title="Total Reports" value={stats.totalReports} icon="📊" color="#6366f1" />
        <StatCard title="Average Score" value={stats.averageScore} icon="📈" color="#3b82f6" />
        <StatCard title="Highest Score" value={stats.highestScore} icon="🏆" color="#10b981" />
        <StatCard title="Lowest Score" value={stats.lowestScore} icon="⚠️" color="#ef4444" />
      </div>

      {/* Charts Row 1 */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))', gap: '24px', marginBottom: '40px' }}>
        
        {/* Line Chart */}
        <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
          <h3 style={{ margin: '0 0 20px 0', color: '#374151' }}>Score History Over Time</h3>
          <div style={{ height: '300px', width: '100%' }}>
            {stats.scoreHistory.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={stats.scoreHistory}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                  <XAxis dataKey="date" tick={{fontSize: 12}} stroke="#9ca3af" />
                  <YAxis domain={[0, 100]} tick={{fontSize: 12}} stroke="#9ca3af" />
                  <RechartsTooltip />
                  <Line type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={3} dot={{r: 4, strokeWidth: 2}} activeDot={{r: 6}} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <p style={{ color: '#9ca3af', textAlign: 'center', marginTop: '100px' }}>Not enough data</p>
            )}
          </div>
        </div>

        {/* Pie Chart */}
        <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
          <h3 style={{ margin: '0 0 20px 0', color: '#374151' }}>Grade Distribution</h3>
          <div style={{ height: '300px', width: '100%' }}>
            {pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value">
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p style={{ color: '#9ca3af', textAlign: 'center', marginTop: '100px' }}>Not enough data</p>
            )}
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginTop: '16px' }}>
            {pieData.map((entry, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem', color: '#4b5563' }}>
                <span style={{ width: '12px', height: '12px', backgroundColor: entry.color, borderRadius: '50%' }}></span>
                {entry.name}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts Row 2 & Recent */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))', gap: '24px' }}>
        
        {/* Bar Chart */}
        <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
          <h3 style={{ margin: '0 0 20px 0', color: '#374151' }}>Average Score by Category (%)</h3>
          <div style={{ height: '300px', width: '100%' }}>
            {stats.categoryAverages.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.categoryAverages} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                  <XAxis dataKey="name" tick={{fontSize: 12}} stroke="#9ca3af" />
                  <YAxis domain={[0, 100]} tick={{fontSize: 12}} stroke="#9ca3af" />
                  <RechartsTooltip cursor={{fill: '#f3f4f6'}} />
                  <Bar dataKey="value" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p style={{ color: '#9ca3af', textAlign: 'center', marginTop: '100px' }}>Not enough data</p>
            )}
          </div>
        </div>

        {/* Recent Reports */}
        <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ margin: 0, color: '#374151' }}>Recent Reports</h3>
            <Link to="/history" style={{ fontSize: '0.875rem', color: '#3b82f6', textDecoration: 'none' }}>View All</Link>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {stats.recentReports.length > 0 ? (
              stats.recentReports.map(report => {
                const score = report.summary?.totalScore || 0;
                let color = '#ef4444';
                let grade = 'Poor';
                if (score >= 90) { color = '#10b981'; grade = 'Excellent'; }
                else if (score >= 70) { color = '#f59e0b'; grade = 'Good'; }
                else if (score >= 50) { color = '#f59e0b'; grade = 'Needs Work'; }

                return (
                  <div key={report._id} 
                    onClick={() => navigate('/report', { state: { report } })}
                    style={{ 
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
                      padding: '16px', border: '1px solid #f3f4f6', borderRadius: '8px',
                      cursor: 'pointer', transition: 'background-color 0.2s'
                    }}
                    onMouseOver={e => e.currentTarget.style.backgroundColor = '#f9fafb'}
                    onMouseOut={e => e.currentTarget.style.backgroundColor = 'white'}
                  >
                    <div>
                      <div style={{ fontWeight: '600', color: '#111827', marginBottom: '4px' }}>
                        {report.website?.domain || report.website?.url}
                      </div>
                      <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                        {new Date(report.generatedAt).toLocaleDateString()}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '1.25rem', fontWeight: 'bold', color: color }}>
                        {score}
                      </div>
                      <div style={{ fontSize: '0.75rem', fontWeight: '600', color: color }}>
                        {grade}
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <p style={{ color: '#9ca3af', textAlign: 'center', padding: '40px 0' }}>No recent reports</p>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;
