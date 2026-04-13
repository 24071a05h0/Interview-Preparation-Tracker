import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const ProblemList = () => {
  const [problems, setProblems] = useState([]);
  const [filterTopic, setFilterTopic] = useState('');
  const [filterDifficulty, setFilterDifficulty] = useState('');
  const [expandedProblemId, setExpandedProblemId] = useState(null);
  const [editingNotesId, setEditingNotesId] = useState(null);
  const [editingNotesContent, setEditingNotesContent] = useState('');

  useEffect(() => {
    fetchProblems();
  }, []);

  const fetchProblems = async () => {
    try {
      const { data } = await api.get('/problems/get');
      setProblems(data);
    } catch (error) {
      console.error('Error fetching problems:', error);
    }
  };

  const deleteProblem = async (id) => {
    if (window.confirm('Are you sure you want to delete this problem?')) {
      try {
        await api.delete(`/problems/delete/${id}`);
        setProblems(problems.filter(p => p._id !== id));
      } catch (error) {
        console.error('Error deleting problem:', error);
      }
    }
  };

  const handleUpdateNotes = async (id) => {
    try {
      const { data } = await api.put(`/problems/update/${id}`, { notes: editingNotesContent });
      setProblems(problems.map(p => p._id === id ? { ...p, notes: data.notes } : p));
      setEditingNotesId(null);
    } catch (error) {
      console.error('Error updating notes:', error);
      alert('Failed to update notes');
    }
  };

  const filteredProblems = problems.filter(p => {
    return (filterTopic ? p.topic === filterTopic : true) &&
           (filterDifficulty ? p.difficulty === filterDifficulty : true);
  });

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold m-0">All Solved Problems</h2>
        <Link to="/add-problem" className="btn btn-primary">Add New Problem</Link>
      </div>

      <div className="d-flex flex-wrap gap-3 mb-4 align-items-center">
        {/* Topic Dropdown remains for space efficiency since there are many */}
        <div style={{ minWidth: '200px' }}>
          <select 
            className="form-select border-0 shadow-sm" 
            value={filterTopic} 
            onChange={e => setFilterTopic(e.target.value)}
            style={{ fontWeight: '500' }}
          >
            <option value="">All Topics</option>
            <option value="DSA">DSA</option>
            <option value="DBMS">DBMS</option>
            <option value="OS">Operating Systems</option>
            <option value="CN">Computer Networks</option>
            <option value="Aptitude">Aptitude</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {/* Difficulty Filter Pills for quick access */}
        <div className="bg-white rounded-3 shadow-sm p-1 d-flex gap-1" style={{ border: '1px solid var(--card-border)' }}>
          <button 
            className={`btn btn-sm ${filterDifficulty === '' ? 'bg-primary bg-opacity-10 text-primary fw-bold' : 'btn-light text-muted bg-transparent border-0'}`}
            onClick={() => setFilterDifficulty('')}
            style={{ borderRadius: '6px' }}
          >
            All Difficulties
          </button>
          <button 
            className={`btn btn-sm ${filterDifficulty === 'Easy' ? 'bg-success bg-opacity-10 text-success fw-bold' : 'btn-light text-muted bg-transparent border-0'}`}
            onClick={() => setFilterDifficulty('Easy')}
            style={{ borderRadius: '6px' }}
          >
            Easy
          </button>
          <button 
            className={`btn btn-sm ${filterDifficulty === 'Medium' ? 'bg-warning bg-opacity-10 text-warning fw-bold' : 'btn-light text-muted bg-transparent border-0'}`}
            onClick={() => setFilterDifficulty('Medium')}
            style={{ borderRadius: '6px' }}
          >
            Medium
          </button>
          <button 
            className={`btn btn-sm ${filterDifficulty === 'Hard' ? 'bg-danger bg-opacity-10 text-danger fw-bold' : 'btn-light text-muted bg-transparent border-0'}`}
            onClick={() => setFilterDifficulty('Hard')}
            style={{ borderRadius: '6px' }}
          >
            Hard
          </button>
        </div>
        
        {/* Clear Filters (shows only if a filter is active) */}
        {(filterTopic || filterDifficulty) && (
          <button 
            className="btn btn-sm btn-outline-secondary ms-auto"
            onClick={() => { setFilterTopic(''); setFilterDifficulty(''); }}
          >
            <i className="bi bi-x-circle me-1"></i> Clear Filters
          </button>
        )}
      </div>

      <div className="dashboard-card overflow-hidden">
        <div className="table-responsive">
          <table className="table table-hover m-0">
            <thead>
              <tr style={{ backgroundColor: 'var(--bg-dark)' }}>
                <th>Title</th>
                <th>Platform</th>
                <th>Topic</th>
                <th>Difficulty</th>
                <th>Date Solved</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProblems.length > 0 ? (
                filteredProblems.map((problem) => (
                  <React.Fragment key={problem._id}>
                    <tr onClick={() => setExpandedProblemId(expandedProblemId === problem._id ? null : problem._id)} style={{cursor: 'pointer'}}>
                      <td className="fw-medium text-light">{problem.title}</td>
                      <td>{problem.platform}</td>
                      <td>{problem.topic}</td>
                      <td>
                        <span className={`badge ${
                          problem.difficulty === 'Easy' ? 'bg-success bg-opacity-10 text-success border border-success' : 
                          problem.difficulty === 'Medium' ? 'bg-warning bg-opacity-10 text-warning border border-warning' : 
                          'bg-danger bg-opacity-10 text-danger border border-danger'
                        }`}>
                          {problem.difficulty}
                        </span>
                      </td>
                      <td>{new Date(problem.dateSolved).toLocaleDateString()}</td>
                      <td>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteProblem(problem._id);
                          }} 
                          className="btn btn-sm btn-outline-danger"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                    {expandedProblemId === problem._id && (
                      <tr style={{ backgroundColor: '#f8fafc' }}>
                        <td colSpan="6" className="p-3 border-bottom-0">
                          <div className="border rounded p-3 bg-white position-relative shadow-sm" style={{ borderColor: 'var(--card-border)' }}>
                            
                            {editingNotesId === problem._id ? (
                              <div className="mt-2">
                                <h6 className="text-muted mb-2"><i className="bi bi-pencil-square me-2"></i>Editing Notes</h6>
                                <textarea 
                                  className="form-control mb-2" 
                                  rows="6" 
                                  value={editingNotesContent} 
                                  onChange={(e) => setEditingNotesContent(e.target.value)}
                                  placeholder="Type your notes here..."
                                  style={{ backgroundColor: '#ffffff', color: 'var(--text-light)' }}
                                ></textarea>
                                <div className="d-flex gap-2">
                                  <button 
                                    className="btn btn-sm btn-success text-white" 
                                    onClick={(e) => { e.stopPropagation(); handleUpdateNotes(problem._id); }}
                                  >
                                    Save Notes
                                  </button>
                                  <button 
                                    className="btn btn-sm btn-secondary" 
                                    onClick={(e) => { e.stopPropagation(); setEditingNotesId(null); }}
                                  >
                                    Cancel
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <>
                                <div className="d-flex justify-content-between align-items-center mb-2">
                                  <h6 className="text-muted m-0"><i className="bi bi-journal-text me-2"></i>Notes & Approach</h6>
                                  <button 
                                    className="btn btn-sm btn-outline-primary py-0 px-2"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setEditingNotesId(problem._id);
                                      setEditingNotesContent(problem.notes || '');
                                    }}
                                  >
                                    Edit
                                  </button>
                                </div>
                                <div style={{ whiteSpace: 'pre-wrap' }} className="text-light mt-2 p-2 bg-light rounded border border-light">
                                  {problem.notes ? problem.notes : <span className="text-muted fst-italic">No notes added for this problem. Click 'Edit' to add some.</span>}
                                </div>
                              </>
                            )}
                            
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-4 text-muted">No problems found. Start practicing!</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProblemList;
