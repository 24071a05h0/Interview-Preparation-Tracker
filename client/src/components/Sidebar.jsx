import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { FaTachometerAlt, FaList, FaPlus, FaMap, FaBook, FaUser, FaSignOutAlt, FaFileAlt } from 'react-icons/fa';

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  };

  return (
    <div className="sidebar p-3 position-fixed" style={{ width: '250px' }}>
      <div 
        className="d-flex align-items-center mb-5 mt-2 px-1" 
        style={{ cursor: 'pointer' }}
        onClick={() => navigate('/profile')}
        title="Go to Profile"
      >
        <div 
          className="d-flex align-items-center justify-content-center bg-white rounded-circle shadow-sm me-3 flex-shrink-0" 
          style={{ width: '60px', height: '60px', overflow: 'hidden', border: '1px solid var(--card-border)' }}
        >
          <img 
            src="/logo.png" 
            alt="Interview Tracker Logo" 
            className="img-fluid" 
            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.2s ease-in-out' }}
            onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'}
            onMouseOut={(e) => e.target.style.transform = 'scale(1)'} 
          />
        </div>
        <h5 className="text-primary fw-bold m-0" style={{ letterSpacing: '0.2px', fontSize: '1.05rem', lineHeight: '1.2' }}>
          Interview<br />Tracker
        </h5>
      </div>
      <ul className="nav flex-column">
        <li className="nav-item">
          <NavLink to="/" className={({ isActive }) => `nav-link d-flex align-items-center ${isActive ? 'active' : ''}`}>
            <FaTachometerAlt className="me-2" /> Dashboard
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/problems" className={({ isActive }) => `nav-link d-flex align-items-center ${isActive ? 'active' : ''}`}>
            <FaList className="me-2" /> All Problems
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/add-problem" className={({ isActive }) => `nav-link d-flex align-items-center ${isActive ? 'active' : ''}`}>
            <FaPlus className="me-2" /> Add Problem
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/roadmap" className={({ isActive }) => `nav-link d-flex align-items-center ${isActive ? 'active' : ''}`}>
            <FaMap className="me-2" /> Roadmap
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/notes" className={({ isActive }) => `nav-link d-flex align-items-center ${isActive ? 'active' : ''}`}>
            <FaBook className="me-2" /> Notes
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/resume" className={({ isActive }) => `nav-link d-flex align-items-center ${isActive ? 'active' : ''}`}>
            <FaFileAlt className="me-2" /> My Resume
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/profile" className={({ isActive }) => `nav-link d-flex align-items-center ${isActive ? 'active' : ''}`}>
            <FaUser className="me-2" /> Profile
          </NavLink>
        </li>
      </ul>
      <div className="position-absolute bottom-0 w-100 pb-4 pe-4">
        <button onClick={handleLogout} className="btn btn-danger w-100 d-flex align-items-center justify-content-center py-2">
          <FaSignOutAlt className="me-2" /> Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
