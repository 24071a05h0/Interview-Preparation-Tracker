import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

const Dashboard = () => {
  const [problems, setProblems] = useState([]);
  const [streak, setStreak] = useState({ currentStreak: 0, longestStreak: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [problemsRes, streakRes] = await Promise.all([
          api.get('/problems/get'),
          api.get('/streak/get')
        ]);
        setProblems(problemsRes.data);
        setStreak(streakRes.data);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="text-center mt-5 text-muted">Loading Dashboard...</div>;

  // Calculate Statistics
  const totalSolved = problems.length;
  const easyCount = problems.filter(p => p.difficulty === 'Easy').length;
  const mediumCount = problems.filter(p => p.difficulty === 'Medium').length;
  const hardCount = problems.filter(p => p.difficulty === 'Hard').length;

  // Topic Data for Pie Chart
  const topicCounts = problems.reduce((acc, curr) => {
    acc[curr.topic] = (acc[curr.topic] || 0) + 1;
    return acc;
  }, {});
  
  const pieData = Object.keys(topicCounts).map(key => ({
    name: key, value: topicCounts[key]
  }));

  // Find Weak Areas
  const allTopics = ['DSA', 'DBMS', 'OS', 'CN', 'Aptitude'];
  const weakAreas = allTopics.filter(topic => (topicCounts[topic] || 0) < 5);

  return (
    <div>
      <h2 className="mb-4 fw-bold text-light m-0">Dashboard</h2>

      {/* Motivational Banner */}
      <div className="dashboard-card mb-4 bg-primary bg-opacity-10 border-0 shadow-sm overflow-hidden position-relative">
        <div className="position-absolute top-0 start-0 h-100" style={{ width: '4px', backgroundColor: 'var(--primary-color)' }}></div>
        <div className="p-3 ps-4 d-flex align-items-center">
          <div className="bg-white rounded-circle d-flex align-items-center justify-content-center shadow-sm me-3" style={{ width: '36px', height: '36px' }}>
            <i className="bi bi-rocket-takeoff-fill text-primary"></i>
          </div>
          <div>
            <p className="text-primary fw-bold m-0" style={{ fontSize: '1.05rem' }}>
              Consistency is the architecture of success.
            </p>
          </div>
        </div>
      </div>
      
      {/* Stats Row */}
      <div className="row g-4 mb-4">
        <div className="col-md-4">
          <div className="dashboard-card p-4 text-center">
            <h5 className="text-muted">Total Solved</h5>
            <h2 className="text-primary fw-bold m-0">{totalSolved}</h2>
          </div>
        </div>
        <div className="col-md-4">
          <div className="dashboard-card p-4 text-center">
            <h5 className="text-muted">Current Streak</h5>
            <h2 className="text-success fw-bold m-0">{streak.currentStreak} 🔥</h2>
          </div>
        </div>
        <div className="col-md-4">
          <div className="dashboard-card p-4 text-center">
            <h5 className="text-muted">Longest Streak</h5>
            <h2 className="text-warning fw-bold m-0">{streak.longestStreak} ⭐</h2>
          </div>
        </div>
      </div>

      <div className="row g-4 mb-4">
        {/* Difficulty Breakdown */}
        <div className="col-md-6">
          <div className="dashboard-card p-4 h-100">
            <h5 className="mb-4 text-light">Difficulty Breakdown</h5>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={[
                { name: 'Easy', count: easyCount, fill: '#059669' },
                { name: 'Medium', count: mediumCount, fill: '#d97706' },
                { name: 'Hard', count: hardCount, fill: '#dc2626' }
              ]}>
                <XAxis dataKey="name" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', color: '#0f172a' }} itemStyle={{ color: '#0f172a' }} />
                <Bar dataKey="count" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Topic Distribution */}
        <div className="col-md-6">
          <div className="dashboard-card p-4 h-100">
            <h5 className="mb-4 text-light">Topic Distribution</h5>
            {pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height={250}>
                <PieChart margin={{ top: 0, right: 0, bottom: 20, left: 0 }}>
                  <Pie 
                    data={pieData} 
                    cx="50%" 
                    cy="50%" 
                    innerRadius={45} 
                    outerRadius={75} 
                    paddingAngle={5} 
                    dataKey="value"
                    labelLine={false}
                    label={({ name, percent }) => percent > 0.05 ? `${name} (${(percent * 100).toFixed(0)}%)` : null}
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', color: '#0f172a', borderRadius: '8px' }} itemStyle={{ color: '#0f172a' }} />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '12px', color: '#64748b' }} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="d-flex align-items-center justify-content-center h-100 text-muted">
                No topic data available
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Weak Areas Alert */}
      {weakAreas.length > 0 && (
        <div className="dashboard-card p-4 border-start border-warning border-4">
          <h5 className="text-warning mb-2">Needs Attention: Weak Areas</h5>
          <p className="text-muted m-0">
            You have solved fewer than 5 problems in these topics: 
            <strong className="text-light ms-2">{weakAreas.join(', ')}</strong>
          </p>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
