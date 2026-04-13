import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ProblemList from './pages/ProblemList';
import AddProblem from './pages/AddProblem';
import Roadmap from './pages/Roadmap';
import Notes from './pages/Notes';
import Profile from './pages/Profile';
import Resume from './pages/Resume';
import Sidebar from './components/Sidebar';

function App() {
  const token = localStorage.getItem('token');

  return (
    <Router>
      <div className="d-flex" style={{ backgroundColor: 'var(--bg-dark)', minHeight: '100vh' }}>
        {token && <Sidebar />}
        <div className="flex-grow-1 p-4" style={{ marginLeft: token ? '250px' : '0' }}>
          <Routes>
            <Route path="/login" element={!token ? <Login /> : <Navigate to="/" />} />
            <Route path="/register" element={!token ? <Register /> : <Navigate to="/" />} />
            <Route path="/" element={token ? <Dashboard /> : <Navigate to="/login" />} />
            <Route path="/problems" element={token ? <ProblemList /> : <Navigate to="/login" />} />
            <Route path="/add-problem" element={token ? <AddProblem /> : <Navigate to="/login" />} />
            <Route path="/roadmap" element={token ? <Roadmap /> : <Navigate to="/login" />} />
            <Route path="/notes" element={token ? <Notes /> : <Navigate to="/login" />} />
            <Route path="/resume" element={token ? <Resume /> : <Navigate to="/login" />} />
            <Route path="/profile" element={token ? <Profile /> : <Navigate to="/login" />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
