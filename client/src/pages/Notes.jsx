import React, { useState, useEffect } from 'react';
import api from '../services/api';

const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentNote, setCurrentNote] = useState({ topic: 'DSA', content: '', _id: null });

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const { data } = await api.get('/notes/get');
      setNotes(data);
    } catch (error) {
      console.error('Error fetching notes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handeOpenModal = (note = { topic: 'DSA', content: '', _id: null }) => {
    setCurrentNote(note);
    setIsModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (currentNote._id) {
        // Update
        const { data } = await api.put(`/notes/update/${currentNote._id}`, currentNote);
        setNotes(notes.map(n => n._id === data._id ? data : n));
      } else {
        // Create
        const { data } = await api.post('/notes/add', currentNote);
        setNotes([data, ...notes]);
      }
      setIsModalOpen(false);
    } catch (error) {
      console.error('Error saving note:', error);
      alert('Failed to save note');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this note?')) {
      try {
        await api.delete(`/notes/delete/${id}`);
        setNotes(notes.filter(n => n._id !== id));
      } catch (error) {
        console.error('Error deleting note:', error);
      }
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold m-0">Study Notes</h2>
        <button onClick={() => handeOpenModal()} className="btn btn-primary">
          + New Note
        </button>
      </div>

      {loading ? (
        <div className="text-center text-muted mt-5">Loading notes...</div>
      ) : notes.length === 0 ? (
        <div className="dashboard-card p-5 text-center text-muted border border-secondary border-dashed border-opacity-25">
          <p className="fs-5 mb-0">No notes yet. Start writing some important concepts!</p>
        </div>
      ) : (
        <div className="row g-4">
          {notes.map(note => (
            <div className="col-md-6 col-lg-4" key={note._id}>
              <div className="dashboard-card p-4 h-100 d-flex flex-column">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <span className="badge bg-secondary">{note.topic}</span>
                  <small className="text-muted">{new Date(note.updatedAt).toLocaleDateString()}</small>
                </div>
                <p className="flex-grow-1 text-light mb-4" style={{ whiteSpace: 'pre-wrap' }}>
                  {note.content}
                </p>
                <div className="d-flex justify-content-end gap-2 border-top border-secondary border-opacity-25 pt-3">
                  <button onClick={() => handeOpenModal(note)} className="btn btn-sm btn-outline-secondary">Edit</button>
                  <button onClick={() => handleDelete(note._id)} className="btn btn-sm btn-outline-danger">Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Basic Bootstrap Modal Replacement using absolute positioning */}
      {isModalOpen && (
        <div className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center" style={{ zIndex: 1050, backgroundColor: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(4px)' }}>
          <div className="dashboard-card p-4 shadow-lg" style={{ width: '90%', maxWidth: '500px' }}>
            <h4 className="mb-4 fw-bold">{currentNote._id ? 'Edit Note' : 'New Note'}</h4>
            <form onSubmit={handleSave}>
              <div className="mb-3">
                <label className="form-label fw-medium">Topic</label>
                <select 
                  className="form-select"
                  value={currentNote.topic}
                  onChange={e => setCurrentNote({...currentNote, topic: e.target.value})}
                >
                  <option value="DSA">DSA</option>
                  <option value="DBMS">DBMS</option>
                  <option value="OS">Operating Systems</option>
                  <option value="CN">Computer Networks</option>
                  <option value="SystemDesign">System Design</option>
                  <option value="Aptitude">Aptitude</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="mb-4">
                <label className="form-label fw-medium">Content</label>
                <textarea 
                  className="form-control font-monospace"
                  rows="6"
                  required
                  value={currentNote.content}
                  onChange={e => setCurrentNote({...currentNote, content: e.target.value})}
                  placeholder="Type your notes here..."
                ></textarea>
              </div>
              <div className="d-flex justify-content-end gap-3">
                <button type="button" className="btn btn-light border shadow-sm" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary shadow-sm">Save Note</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Notes;
