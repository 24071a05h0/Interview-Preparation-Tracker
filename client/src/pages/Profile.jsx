import React, { useState, useEffect } from 'react';
import api from '../services/api';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', oldPassword: '' });
  const [updateMsg, setUpdateMsg] = useState({ text: '', type: '' });
  const [stats, setStats] = useState({ totalSolved: 0 });

  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        const localUser = JSON.parse(localStorage.getItem('user'));
        
        // Fetch streak and problems concurrently for extended stats
        const [streakRes, problemsRes] = await Promise.all([
          api.get('/streak/get'),
          api.get('/problems/get')
        ]);
        
        setUser({
          ...localUser,
          currentStreak: streakRes.data.currentStreak,
          longestStreak: streakRes.data.longestStreak,
          lastActive: streakRes.data.lastActive
        });
        
        setStats({ totalSolved: problemsRes.data.length });
        
        setFormData({ name: localUser.name || '', email: localUser.email || '', password: '', oldPassword: '' });
      } catch (error) {
        console.error('Error fetching profile:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfileData();
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setUpdateMsg({ text: '', type: '' });
    
    try {
      const { data } = await api.put('/auth/update', formData);
      localStorage.setItem('user', JSON.stringify({ ...user, name: data.name, email: data.email }));
      setUser({ ...user, name: data.name, email: data.email });
      setIsEditing(false);
      setUpdateMsg({ text: 'Profile updated successfully!', type: 'success' });
      setFormData({ ...formData, password: '', oldPassword: '' }); // clear passwords
      setTimeout(() => setUpdateMsg({ text: '', type: '' }), 4000);
    } catch (error) {
      console.error('Error updating profile:', error);
      const errorMsg = error.response?.data?.message || 'Failed to update profile.';
      setUpdateMsg({ text: errorMsg, type: 'danger' });
    }
  };

  if (loading) return <div className="text-center mt-5">Loading Profile Data...</div>;

  return (
    <div className="max-w-md mx-auto mb-5" style={{ maxWidth: '650px' }}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold m-0 text-light">My Profile</h2>
        {!isEditing && (
          <button className="btn btn-outline-primary" onClick={() => setIsEditing(true)}>
            <i className="bi bi-pencil-square me-2"></i> Edit Profile
          </button>
        )}
      </div>
      
      {updateMsg.text && (
        <div className={`alert alert-${updateMsg.type} py-2 mb-3 shadow-sm d-flex align-items-center`}>
          <i className={`bi ${updateMsg.type === 'success' ? 'bi-check-circle-fill' : 'bi-exclamation-triangle-fill'} me-2`}></i>
          {updateMsg.text}
        </div>
      )}

      <div className="dashboard-card p-5">
        <div className="row align-items-center mb-4 pb-4 border-bottom" style={{ borderColor: 'var(--card-border)' }}>
          <div className="col-sm-4 text-center text-sm-start mb-3 mb-sm-0">
             <div className="bg-primary rounded-circle d-flex align-items-center justify-content-center mx-auto mx-sm-0 shadow" style={{ width: '120px', height: '120px' }}>
              <h1 className="m-0 text-white fw-bolder display-3">{user?.name ? user.name[0].toUpperCase() : 'U'}</h1>
            </div>
          </div>
          <div className="col-sm-8 text-center text-sm-start">
            {!isEditing ? (
              <>
                <h2 className="fw-bold mb-1 text-primary">{user?.name}</h2>
                <p className="text-muted m-0 fs-5 mb-2"><i className="bi bi-envelope-fill me-2"></i>{user?.email}</p>
                <span className="badge bg-success bg-opacity-10 text-success border border-success px-3 py-2 rounded-pill">
                  <i className="bi bi-shield-check me-1"></i> Verified Account
                </span>
              </>
            ) : (
              <h3 className="fw-bold text-muted mb-0"><i className="bi bi-gear-fill me-2"></i>Editing Settings</h3>
            )}
          </div>
        </div>
        
        {isEditing ? (
          <form onSubmit={handleUpdate} className="animate__animated animate__fadeIn">
            <h5 className="text-primary fw-bold mb-3">Basic Information</h5>
            <div className="row g-3 mb-4">
              <div className="col-md-6 text-start">
                <label className="form-label fw-bold text-muted">Full Name</label>
                <input 
                  type="text" 
                  className="form-control" 
                  value={formData.name} 
                  onChange={(e) => setFormData({...formData, name: e.target.value})} 
                  required 
                />
              </div>
              <div className="col-md-6 text-start">
                <label className="form-label fw-bold text-muted">Email Address</label>
                <input 
                  type="email" 
                  className="form-control" 
                  value={formData.email} 
                  onChange={(e) => setFormData({...formData, email: e.target.value})} 
                  required 
                />
              </div>
            </div>

            <hr className="my-4" />
            <h5 className="text-danger fw-bold mb-3"><i className="bi bi-lock-fill me-2"></i>Security Settings</h5>

            <div className="border border-danger border-opacity-25 rounded p-3 bg-danger bg-opacity-10 mb-4 text-start">
              <p className="text-muted small mb-3">To change your password, you must enter your current password first.</p>
              
              <div className="mb-3">
                <label className="form-label fw-bold text-danger">Current Password</label>
                <input 
                  type="password" 
                  className="form-control border-danger" 
                  placeholder="Required if changing password"
                  value={formData.oldPassword} 
                  onChange={(e) => setFormData({...formData, oldPassword: e.target.value})} 
                  required={formData.password.length > 0} 
                />
              </div>
              <div className="mb-1">
                <label className="form-label fw-bold text-danger">New Password</label>
                <input 
                  type="password" 
                  className="form-control border-danger" 
                  placeholder="Leave blank to keep current password"
                  value={formData.password} 
                  onChange={(e) => setFormData({...formData, password: e.target.value})} 
                />
              </div>
            </div>

            <div className="d-flex gap-2 justify-content-end mt-4">
              <button type="button" className="btn btn-outline-secondary px-4" onClick={() => {
                setIsEditing(false);
                setFormData({ name: user.name, email: user.email, password: '', oldPassword: '' });
                setUpdateMsg({ text: '', type: '' });
              }}>Cancel</button>
              <button type="submit" className="btn btn-primary px-4 fw-bold">Save Changes</button>
            </div>
          </form>
        ) : (
          <div className="animate__animated animate__fadeIn">
             <h5 className="text-primary fw-bold mb-3 mt-2"><i className="bi bi-bar-chart-fill me-2"></i>Your Statistics</h5>
             <div className="row g-3 text-start">
                <div className="col-md-4">
                  <div className="p-3 rounded text-center h-100 d-flex flex-column justify-content-center" style={{ backgroundColor: '#f0f9ff', border: '1px solid #bae6fd' }}>
                    <h6 className="text-secondary mb-1 fw-bold">Problems Solved</h6>
                    <h2 className="text-primary m-0 fw-bolder">{stats.totalSolved} <i className="bi bi-code-slash ms-1 fs-5"></i></h2>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="p-3 rounded text-center h-100 d-flex flex-column justify-content-center" style={{ backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0' }}>
                    <h6 className="text-secondary mb-1 fw-bold">Current Streak</h6>
                    <h2 className="text-success m-0 fw-bolder">{user?.currentStreak} 🔥</h2>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="p-3 rounded text-center h-100 d-flex flex-column justify-content-center" style={{ backgroundColor: '#fef3c7', border: '1px solid #fde68a' }}>
                    <h6 className="text-secondary mb-1 fw-bold">Longest Streak</h6>
                    <h2 className="text-warning m-0 fw-bolder">{user?.longestStreak} ⭐</h2>
                  </div>
                </div>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
