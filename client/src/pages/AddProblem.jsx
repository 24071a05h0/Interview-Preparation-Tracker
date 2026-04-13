import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const AddProblem = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    platform: 'LeetCode',
    topic: 'DSA',
    difficulty: 'Medium',
    notes: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/problems/add', formData);
      navigate('/problems');
    } catch (error) {
      console.error('Failed to add problem:', error);
      alert('Failed to add problem. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto" style={{ maxWidth: '600px' }}>
      <h2 className="fw-bold mb-4">Log a Solved Problem</h2>
      
      <div className="dashboard-card p-4">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-medium">Problem Title</label>
            <input 
              type="text" 
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="form-control" 
              required 
              placeholder="e.g. Two Sum"
            />
          </div>

          <div className="row mb-3">
            <div className="col-md-4">
              <label className="form-label fw-medium">Platform</label>
              <select name="platform" value={formData.platform} onChange={handleChange} className="form-select">
                <option value="LeetCode">LeetCode</option>
                <option value="Codeforces">Codeforces</option>
                <option value="HackerRank">HackerRank</option>
                <option value="GeeksforGeeks">GeeksforGeeks</option>
                <option value="Other">Other</option>
              </select>
            </div>
            
            <div className="col-md-4">
              <label className="form-label fw-medium">Topic</label>
              <select name="topic" value={formData.topic} onChange={handleChange} className="form-select">
                <option value="DSA">DSA</option>
                <option value="DBMS">DBMS</option>
                <option value="OS">Operating Systems</option>
                <option value="CN">Computer Networks</option>
                <option value="Aptitude">Aptitude</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="col-md-4">
              <label className="form-label fw-medium">Difficulty</label>
              <select name="difficulty" value={formData.difficulty} onChange={handleChange} className="form-select">
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
          </div>

          <div className="mb-4">
            <label className="form-label fw-medium">Personal Notes / Approach</label>
            <textarea 
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              className="form-control" 
              rows="8"
              placeholder="How did you solve this? Any edge cases to remember?"
            ></textarea>
          </div>

          <button type="submit" className="btn btn-primary py-2 px-4 shadow-sm" disabled={loading}>
            {loading ? 'Saving...' : 'Save Problem'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddProblem;
