import React, { useState, useEffect } from 'react';

const initialResumeData = {
  personalInfo: { 
    name: '', email: '', phone: '', location: '', linkedin: '', github: ''
  },
  codingProfiles: {
    leetcode: '',
    codechef: '',
    codeforces: '',
    hackerrank: ''
  },
  summary: '',
  skills: '',
  experience: [],
  education: {
    schooling: { institution: '', year: '', grade: '' },
    intermediate: { institution: '', year: '', grade: '' },
    btech: { institution: '', year: '', grade: '' }
  },
  projects: [],
  achievements: []
};

const Resume = () => {
  const [step, setStep] = useState(1);
  const totalSteps = 6; // Increased to 6 for Achievements
  const [resumeData, setResumeData] = useState(initialResumeData);
  const [viewState, setViewState] = useState('loading'); // 'loading', 'empty', 'editing', 'viewing'

  // Load from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('user_resume_data');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Ensure the nested education structure exists for backwards compatibility
        if (!parsed.education || Array.isArray(parsed.education)) {
           parsed.education = initialResumeData.education;
        }
        if (!parsed.codingProfiles || Array.isArray(parsed.codingProfiles)) {
          parsed.codingProfiles = initialResumeData.codingProfiles;
        }
        if (!parsed.achievements) parsed.achievements = [];
        setResumeData(parsed);
        setViewState('viewing');
      } catch (e) {
        setViewState('empty');
      }
    } else {
      setViewState('empty');
    }
  }, []);

  const handleSave = () => {
    localStorage.setItem('user_resume_data', JSON.stringify(resumeData));
    setViewState('viewing');
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete your resume? This cannot be undone.')) {
      localStorage.removeItem('user_resume_data');
      setResumeData(initialResumeData);
      setStep(1);
      setViewState('empty');
    }
  };

  const handleEdit = () => {
    setStep(1);
    setViewState('editing');
  };

  const handlePersonalInfo = (e) => {
    setResumeData({ ...resumeData, personalInfo: { ...resumeData.personalInfo, [e.target.name]: e.target.value } });
  };

  const handleCodingProfile = (platform, value) => {
    setResumeData({
      ...resumeData,
      codingProfiles: {
        ...resumeData.codingProfiles,
        [platform]: value
      }
    });
  };

  const handleEduChange = (level, field, value) => {
    setResumeData({
      ...resumeData,
      education: {
        ...resumeData.education,
        [level]: {
          ...resumeData.education[level],
          [field]: value
        }
      }
    });
  };

  const handleArrayChange = (field, index, e) => {
    const updatedArray = [...resumeData[field]];
    updatedArray[index] = { ...updatedArray[index], [e.target.name]: e.target.value };
    setResumeData({ ...resumeData, [field]: updatedArray });
  };
  
  const handleStringArrayChange = (field, index, value) => {
    const updatedArray = [...resumeData[field]];
    updatedArray[index] = value;
    setResumeData({ ...resumeData, [field]: updatedArray });
  };

  const addArrayItem = (field, emptyItem) => {
    setResumeData({ ...resumeData, [field]: [...resumeData[field], emptyItem] });
  };

  const removeArrayItem = (field, index) => {
    const updatedArray = [...resumeData[field]];
    updatedArray.splice(index, 1);
    setResumeData({ ...resumeData, [field]: updatedArray });
  };

  const renderFormStep = () => {
    switch(step) {
      case 1:
        return (
          <div className="animate__animated animate__fadeIn">
            <h4 className="mb-4 text-primary"><i className="bi bi-person-lines-fill me-2"></i>Personal Info & Profiles</h4>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label text-muted fw-bold">Full Name</label>
                <input type="text" className="form-control" name="name" value={resumeData.personalInfo.name} onChange={handlePersonalInfo} placeholder="John Doe" />
              </div>
              <div className="col-md-6">
                <label className="form-label text-muted fw-bold">Email</label>
                <input type="email" className="form-control" name="email" value={resumeData.personalInfo.email} onChange={handlePersonalInfo} placeholder="john@example.com" />
              </div>
              <div className="col-md-6">
                <label className="form-label text-muted fw-bold">Phone</label>
                <input type="text" className="form-control" name="phone" value={resumeData.personalInfo.phone} onChange={handlePersonalInfo} placeholder="+1 234 567 890" />
              </div>
              <div className="col-md-6">
                <label className="form-label text-muted fw-bold">Location</label>
                <input type="text" className="form-control" name="location" value={resumeData.personalInfo.location} onChange={handlePersonalInfo} placeholder="New York, NY" />
              </div>
              <div className="col-md-6">
                <label className="form-label text-muted fw-bold">LinkedIn URL</label>
                <input type="text" className="form-control" name="linkedin" value={resumeData.personalInfo.linkedin} onChange={handlePersonalInfo} placeholder="linkedin.com/in/johndoe" />
              </div>
              <div className="col-md-6">
                <label className="form-label text-muted fw-bold">GitHub URL</label>
                <input type="text" className="form-control" name="github" value={resumeData.personalInfo.github} onChange={handlePersonalInfo} placeholder="github.com/johndoe" />
              </div>
            </div>

            <hr className="my-4" />
            <h5 className="mb-3 text-secondary"><i className="bi bi-code-slash me-2"></i>Coding Platforms</h5>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label text-muted fw-bold">LeetCode URL</label>
                <input type="url" className="form-control" value={resumeData.codingProfiles.leetcode} onChange={(e) => handleCodingProfile('leetcode', e.target.value)} placeholder="https://leetcode.com/username" />
              </div>
              <div className="col-md-6">
                <label className="form-label text-muted fw-bold">CodeChef URL</label>
                <input type="url" className="form-control" value={resumeData.codingProfiles.codechef} onChange={(e) => handleCodingProfile('codechef', e.target.value)} placeholder="https://codechef.com/users/username" />
              </div>
              <div className="col-md-6">
                <label className="form-label text-muted fw-bold">Codeforces URL</label>
                <input type="url" className="form-control" value={resumeData.codingProfiles.codeforces} onChange={(e) => handleCodingProfile('codeforces', e.target.value)} placeholder="https://codeforces.com/profile/username" />
              </div>
              <div className="col-md-6">
                <label className="form-label text-muted fw-bold">HackerRank URL</label>
                <input type="url" className="form-control" value={resumeData.codingProfiles.hackerrank} onChange={(e) => handleCodingProfile('hackerrank', e.target.value)} placeholder="https://hackerrank.com/username" />
              </div>
            </div>

            <div className="mt-4">
              <label className="form-label text-muted fw-bold">Professional Summary</label>
              <textarea className="form-control" rows="4" value={resumeData.summary} onChange={(e) => setResumeData({...resumeData, summary: e.target.value})} placeholder="Passionate software engineer with experience in..."></textarea>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="animate__animated animate__fadeIn">
            <h4 className="mb-4 text-primary"><i className="bi bi-mortarboard-fill me-2"></i>Education</h4>
            
            {/* BTech */}
            <div className="border p-3 rounded mb-4 bg-light shadow-sm">
              <h6 className="fw-bold mb-3 text-primary">Undergraduate (B.Tech / Degree)</h6>
              <div className="row g-3">
                <div className="col-md-12">
                  <label className="form-label text-muted fw-bold">College / University Name</label>
                  <input type="text" className="form-control" value={resumeData.education.btech.institution} onChange={(e) => handleEduChange('btech', 'institution', e.target.value)} placeholder="University of Technology" />
                </div>
                <div className="col-md-6">
                  <label className="form-label text-muted fw-bold">Passing Year</label>
                  <input type="text" className="form-control" value={resumeData.education.btech.year} onChange={(e) => handleEduChange('btech', 'year', e.target.value)} placeholder="2024" />
                </div>
                <div className="col-md-6">
                  <label className="form-label text-muted fw-bold">CGPA / Percentage</label>
                  <input type="text" className="form-control" value={resumeData.education.btech.grade} onChange={(e) => handleEduChange('btech', 'grade', e.target.value)} placeholder="8.5 CGPA" />
                </div>
              </div>
            </div>

            {/* Intermediate */}
            <div className="border p-3 rounded mb-4 bg-light shadow-sm">
              <h6 className="fw-bold mb-3 text-primary">Intermediate (12th / Diploma)</h6>
              <div className="row g-3">
                <div className="col-md-12">
                  <label className="form-label text-muted fw-bold">College Name</label>
                  <input type="text" className="form-control" value={resumeData.education.intermediate.institution} onChange={(e) => handleEduChange('intermediate', 'institution', e.target.value)} placeholder="Junior College Name" />
                </div>
                <div className="col-md-6">
                  <label className="form-label text-muted fw-bold">Passing Year</label>
                  <input type="text" className="form-control" value={resumeData.education.intermediate.year} onChange={(e) => handleEduChange('intermediate', 'year', e.target.value)} placeholder="2020" />
                </div>
                <div className="col-md-6">
                  <label className="form-label text-muted fw-bold">Percentage / Grade</label>
                  <input type="text" className="form-control" value={resumeData.education.intermediate.grade} onChange={(e) => handleEduChange('intermediate', 'grade', e.target.value)} placeholder="90%" />
                </div>
              </div>
            </div>

            {/* Schooling */}
            <div className="border p-3 rounded mb-3 bg-light shadow-sm">
              <h6 className="fw-bold mb-3 text-primary">Schooling (10th)</h6>
              <div className="row g-3">
                <div className="col-md-12">
                  <label className="form-label text-muted fw-bold">School Name</label>
                  <input type="text" className="form-control" value={resumeData.education.schooling.institution} onChange={(e) => handleEduChange('schooling', 'institution', e.target.value)} placeholder="High School Name" />
                </div>
                <div className="col-md-6">
                  <label className="form-label text-muted fw-bold">Passing Year</label>
                  <input type="text" className="form-control" value={resumeData.education.schooling.year} onChange={(e) => handleEduChange('schooling', 'year', e.target.value)} placeholder="2018" />
                </div>
                <div className="col-md-6">
                  <label className="form-label text-muted fw-bold">Percentage / CGPA</label>
                  <input type="text" className="form-control" value={resumeData.education.schooling.grade} onChange={(e) => handleEduChange('schooling', 'grade', e.target.value)} placeholder="9.8 CGPA" />
                </div>
              </div>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="animate__animated animate__fadeIn">
            <h4 className="mb-4 text-primary"><i className="bi bi-briefcase-fill me-2"></i>Experience</h4>
            {resumeData.experience.map((exp, index) => (
              <div key={index} className="border p-3 rounded mb-3 position-relative bg-light shadow-sm">
                <button className="btn btn-outline-danger btn-icon-circular position-absolute top-0 end-0 m-2 shadow-sm border-0 bg-white" onClick={() => removeArrayItem('experience', index)} title="Remove Experience"><i className="bi bi-trash"></i></button>
                <div className="row g-3 mt-1">
                  <div className="col-md-6">
                    <label className="form-label text-muted fw-bold">Company</label>
                    <input type="text" className="form-control" name="company" value={exp.company} onChange={(e) => handleArrayChange('experience', index, e)} placeholder="Tech Corp" />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label text-muted fw-bold">Role</label>
                    <input type="text" className="form-control" name="role" value={exp.role} onChange={(e) => handleArrayChange('experience', index, e)} placeholder="Software Engineer Intern" />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label text-muted fw-bold">Duration</label>
                    <input type="text" className="form-control" name="duration" value={exp.duration} onChange={(e) => handleArrayChange('experience', index, e)} placeholder="May 2023 - Aug 2023" />
                  </div>
                  <div className="col-12">
                    <label className="form-label text-muted fw-bold">Description (Bulleted list recommended)</label>
                    <textarea className="form-control" name="description" rows="3" value={exp.description} onChange={(e) => handleArrayChange('experience', index, e)} placeholder="- Developed a REST API..."></textarea>
                  </div>
                </div>
              </div>
            ))}
            <button className="btn btn-dashed w-100 fw-bold p-3" onClick={() => addArrayItem('experience', { company: '', role: '', duration: '', description: '' })}>
              <i className="bi bi-plus-circle-fill me-2 fs-5"></i> Add Experience
            </button>
          </div>
        );
      case 4:
        return (
          <div className="animate__animated animate__fadeIn">
            <h4 className="mb-4 text-primary"><i className="bi bi-laptop me-2"></i>Projects</h4>
            {resumeData.projects.map((proj, index) => (
              <div key={index} className="border p-3 rounded mb-3 position-relative bg-light shadow-sm">
                <button className="btn btn-outline-danger btn-icon-circular position-absolute top-0 end-0 m-2 shadow-sm border-0 bg-white" onClick={() => removeArrayItem('projects', index)} title="Remove Project"><i className="bi bi-trash"></i></button>
                <div className="row g-3 mt-1">
                  <div className="col-md-6">
                    <label className="form-label text-muted fw-bold">Project Name</label>
                    <input type="text" className="form-control" name="name" value={proj.name} onChange={(e) => handleArrayChange('projects', index, e)} placeholder="E-commerce App" />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label text-muted fw-bold">Technologies Used</label>
                    <input type="text" className="form-control" name="tech" value={proj.tech} onChange={(e) => handleArrayChange('projects', index, e)} placeholder="React, Node.js, MongoDB" />
                  </div>
                  <div className="col-12">
                    <label className="form-label text-muted fw-bold">Description & Achievements</label>
                    <textarea className="form-control" name="description" rows="3" value={proj.description} onChange={(e) => handleArrayChange('projects', index, e)} placeholder="- Built a scalable backend that handled..."></textarea>
                  </div>
                </div>
              </div>
            ))}
            <button className="btn btn-dashed w-100 fw-bold p-3" onClick={() => addArrayItem('projects', { name: '', tech: '', description: '' })}>
              <i className="bi bi-plus-circle-fill me-2 fs-5"></i> Add Project
            </button>
          </div>
        );
      case 5:
        return (
          <div className="animate__animated animate__fadeIn">
            <h4 className="mb-4 text-primary"><i className="bi bi-tools me-2"></i>Technical Skills</h4>
            <div className="mb-4">
              <label className="form-label text-muted fw-bold">List your skills (comma separated)</label>
              <textarea 
                className="form-control" 
                rows="5" 
                value={resumeData.skills} 
                onChange={(e) => setResumeData({...resumeData, skills: e.target.value})} 
                placeholder="JavaScript, Python, C++, React, Node.js, SQL, Git, Docker..."
              ></textarea>
            </div>
          </div>
        );
      case 6:
        return (
          <div className="animate__animated animate__fadeIn">
            <h4 className="mb-4 text-primary"><i className="bi bi-trophy-fill me-2"></i>Achievements</h4>
            <div className="alert alert-info border-0 bg-primary bg-opacity-10 text-primary mb-4">
              <i className="bi bi-info-circle-fill me-2"></i>Add your hackathon wins, competitive programming ranks, or academic honors here.
            </div>
            {resumeData.achievements.map((achiev, index) => (
              <div key={index} className="d-flex mb-3 align-items-center">
                <input 
                  type="text" 
                  className="form-control me-2" 
                  value={achiev} 
                  onChange={(e) => handleStringArrayChange('achievements', index, e.target.value)} 
                  placeholder="e.g., Secured Global Rank 500 in Google Kickstart" 
                />
                <button className="btn btn-outline-danger btn-icon-circular shadow-sm border-0 bg-white" onClick={() => removeArrayItem('achievements', index)} title="Remove Achievement">
                  <i className="bi bi-trash"></i>
                </button>
              </div>
            ))}
            <button className="btn btn-dashed w-100 fw-bold p-3 mb-4" onClick={() => addArrayItem('achievements', '')}>
              <i className="bi bi-plus-circle-fill me-2 fs-5"></i> Add Achievement
            </button>
            <div className="text-center">
              <p className="text-muted"><i className="bi bi-check2-circle text-success me-1"></i> You've completed all steps!</p>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const renderGeneratedResume = () => {
    // Check if education slots are filled
    const hasSchooling = resumeData.education.schooling.institution.trim() !== '';
    const hasInter = resumeData.education.intermediate.institution.trim() !== '';
    const hasBtech = resumeData.education.btech.institution.trim() !== '';
    const hasAnyEducation = hasSchooling || hasInter || hasBtech;

    // Check if coding profiles have URLs
    const validAchievements = resumeData.achievements.filter(a => a.trim() !== '');

    return (
      <div className="resume-preview-container animate__animated animate__fadeIn" style={{ backgroundColor: '#ffffff', minHeight: '842px', width: '100%', maxWidth: '850px', margin: '0 auto', padding: '50px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', color: '#1e293b' }}>
        {/* Header */}
        <div className="text-center mb-4 pb-3" style={{ borderBottom: '2px solid #e2e8f0' }}>
          <h1 className="fw-bolder mb-2" style={{ fontSize: '2.5rem', color: '#0f172a', letterSpacing: '-0.5px' }}>
            {resumeData.personalInfo.name || 'Your Name'}
          </h1>
          <div className="d-flex justify-content-center flex-wrap gap-3 mb-2" style={{ fontSize: '0.95rem', color: '#475569' }}>
            {resumeData.personalInfo.email && <span><i className="bi bi-envelope-fill me-1 text-primary"></i>{resumeData.personalInfo.email}</span>}
            {resumeData.personalInfo.phone && <span><i className="bi bi-telephone-fill me-1 text-primary"></i>{resumeData.personalInfo.phone}</span>}
            {resumeData.personalInfo.location && <span><i className="bi bi-geo-alt-fill me-1 text-primary"></i>{resumeData.personalInfo.location}</span>}
          </div>
          <div className="d-flex justify-content-center flex-wrap gap-3" style={{ fontSize: '0.9rem', color: '#64748b' }}>
            {resumeData.personalInfo.linkedin && (
              <a href={resumeData.personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="text-decoration-none text-muted">
                <i className="bi bi-linkedin me-1 text-primary"></i>LinkedIn
              </a>
            )}
            {resumeData.personalInfo.github && (
              <a href={resumeData.personalInfo.github} target="_blank" rel="noopener noreferrer" className="text-decoration-none text-muted">
                <i className="bi bi-github me-1 text-primary"></i>GitHub
              </a>
            )}
            {/* Specific Coding Profiles Display */}
            {resumeData.codingProfiles?.leetcode && (
              <a href={resumeData.codingProfiles.leetcode} target="_blank" rel="noopener noreferrer" className="text-decoration-none text-muted">
                <i className="bi bi-code-slash me-1 text-primary"></i>LeetCode
              </a>
            )}
            {resumeData.codingProfiles?.codechef && (
              <a href={resumeData.codingProfiles.codechef} target="_blank" rel="noopener noreferrer" className="text-decoration-none text-muted">
                <i className="bi bi-code-slash me-1 text-primary"></i>CodeChef
              </a>
            )}
            {resumeData.codingProfiles?.codeforces && (
              <a href={resumeData.codingProfiles.codeforces} target="_blank" rel="noopener noreferrer" className="text-decoration-none text-muted">
                <i className="bi bi-code-slash me-1 text-primary"></i>Codeforces
              </a>
            )}
            {resumeData.codingProfiles?.hackerrank && (
              <a href={resumeData.codingProfiles.hackerrank} target="_blank" rel="noopener noreferrer" className="text-decoration-none text-muted">
                <i className="bi bi-code-slash me-1 text-primary"></i>HackerRank
              </a>
            )}
          </div>
        </div>

        {/* Summary */}
        {resumeData.summary && resumeData.summary.trim() !== '' && (
          <div className="mb-4">
            <h4 className="text-uppercase fw-bold pb-1 mb-2" style={{ color: '#0f172a', fontSize: '1.2rem', letterSpacing: '1px', borderBottom: '1px solid #cbd5e1' }}>Professional Summary</h4>
            <p className="m-0" style={{ color: '#334155', fontSize: '1rem', lineHeight: '1.6' }}>{resumeData.summary}</p>
          </div>
        )}

        {/* Skills */}
        {resumeData.skills && resumeData.skills.trim() !== '' && (
          <div className="mb-4">
            <h4 className="text-uppercase fw-bold pb-1 mb-2" style={{ color: '#0f172a', fontSize: '1.2rem', letterSpacing: '1px', borderBottom: '1px solid #cbd5e1' }}>Technical Skills</h4>
            <p className="m-0" style={{ color: '#334155', fontSize: '1rem', lineHeight: '1.6', fontWeight: '500' }}>{resumeData.skills}</p>
          </div>
        )}

        {/* Experience */}
        {resumeData.experience && resumeData.experience.length > 0 && resumeData.experience.some(e => e.company.trim() || e.role.trim()) && (
          <div className="mb-4">
            <h4 className="text-uppercase fw-bold pb-1 mb-3" style={{ color: '#0f172a', fontSize: '1.2rem', letterSpacing: '1px', borderBottom: '1px solid #cbd5e1' }}>Work Experience</h4>
            {resumeData.experience.map((exp, idx) => {
              if(!exp.company.trim() && !exp.role.trim()) return null;
              return (
                <div key={idx} className="mb-3">
                  <div className="d-flex justify-content-between align-items-baseline mb-1">
                    <h5 className="fw-bold m-0" style={{ color: '#0f172a', fontSize: '1.1rem' }}>{exp.role}</h5>
                    <span className="fw-medium px-2 py-1 rounded" style={{ fontSize: '0.85rem', backgroundColor: '#f1f5f9', color: '#475569' }}>{exp.duration}</span>
                  </div>
                  <div className="text-primary fw-bold mb-2" style={{ fontSize: '1rem' }}>{exp.company}</div>
                  <p className="m-0 ps-3" style={{ color: '#334155', fontSize: '0.95rem', whiteSpace: 'pre-wrap', lineHeight: '1.6', borderLeft: '2px solid #e2e8f0' }}>{exp.description}</p>
                </div>
              );
            })}
          </div>
        )}

        {/* Projects */}
        {resumeData.projects && resumeData.projects.length > 0 && resumeData.projects.some(p => p.name.trim()) && (
          <div className="mb-4">
            <h4 className="text-uppercase fw-bold pb-1 mb-3" style={{ color: '#0f172a', fontSize: '1.2rem', letterSpacing: '1px', borderBottom: '1px solid #cbd5e1' }}>Projects</h4>
            {resumeData.projects.map((proj, idx) => {
              if(!proj.name.trim()) return null;
              return (
                <div key={idx} className="mb-3">
                  <div className="d-flex align-items-baseline mb-1">
                    <h5 className="fw-bold m-0 me-2" style={{ color: '#0f172a', fontSize: '1.1rem' }}>{proj.name}</h5>
                    {proj.tech && <span className="text-primary fw-medium" style={{ fontSize: '0.9rem' }}>| {proj.tech}</span>}
                  </div>
                  {proj.description && <p className="m-0 mt-1" style={{ color: '#334155', fontSize: '0.95rem', whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>{proj.description}</p>}
                </div>
              );
            })}
          </div>
        )}
        
        {/* Achievements */}
        {validAchievements.length > 0 && (
          <div className="mb-4">
            <h4 className="text-uppercase fw-bold pb-1 mb-3" style={{ color: '#0f172a', fontSize: '1.2rem', letterSpacing: '1px', borderBottom: '1px solid #cbd5e1' }}>Achievements</h4>
            <ul className="mb-0 ps-3" style={{ color: '#334155', fontSize: '0.95rem', lineHeight: '1.6' }}>
              {validAchievements.map((achiev, idx) => (
                <li key={idx} className="mb-1">{achiev}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Education */}
        {hasAnyEducation && (
          <div className="mb-4">
            <h4 className="text-uppercase fw-bold pb-1 mb-3" style={{ color: '#0f172a', fontSize: '1.2rem', letterSpacing: '1px', borderBottom: '1px solid #cbd5e1' }}>Education</h4>
            
            {hasBtech && (
              <div className="mb-3">
                <div className="d-flex justify-content-between align-items-baseline mb-1">
                  <h6 className="fw-bold m-0" style={{ color: '#0f172a', fontSize: '1.05rem' }}>B.Tech / Undergraduate</h6>
                  <span className="fw-medium text-muted" style={{ fontSize: '0.9rem' }}>{resumeData.education.btech.year}</span>
                </div>
                <div className="d-flex justify-content-between align-items-baseline">
                  <span className="fw-medium" style={{ color: '#334155', fontSize: '1rem' }}>{resumeData.education.btech.institution}</span>
                  {resumeData.education.btech.grade && <span className="fw-bold px-2 py-1 rounded" style={{ fontSize: '0.85rem', backgroundColor: '#f0fdf4', color: '#166534' }}>{resumeData.education.btech.grade}</span>}
                </div>
              </div>
            )}

            {hasInter && (
              <div className="mb-3">
                <div className="d-flex justify-content-between align-items-baseline mb-1">
                  <h6 className="fw-bold m-0" style={{ color: '#0f172a', fontSize: '1.05rem' }}>Intermediate / 12th</h6>
                  <span className="fw-medium text-muted" style={{ fontSize: '0.9rem' }}>{resumeData.education.intermediate.year}</span>
                </div>
                <div className="d-flex justify-content-between align-items-baseline">
                  <span className="fw-medium" style={{ color: '#334155', fontSize: '1rem' }}>{resumeData.education.intermediate.institution}</span>
                  {resumeData.education.intermediate.grade && <span className="fw-bold px-2 py-1 rounded" style={{ fontSize: '0.85rem', backgroundColor: '#f0fdf4', color: '#166534' }}>{resumeData.education.intermediate.grade}</span>}
                </div>
              </div>
            )}

            {hasSchooling && (
              <div className="mb-2">
                <div className="d-flex justify-content-between align-items-baseline mb-1">
                  <h6 className="fw-bold m-0" style={{ color: '#0f172a', fontSize: '1.05rem' }}>Schooling / 10th</h6>
                  <span className="fw-medium text-muted" style={{ fontSize: '0.9rem' }}>{resumeData.education.schooling.year}</span>
                </div>
                <div className="d-flex justify-content-between align-items-baseline">
                  <span className="fw-medium" style={{ color: '#334155', fontSize: '1rem' }}>{resumeData.education.schooling.institution}</span>
                  {resumeData.education.schooling.grade && <span className="fw-bold px-2 py-1 rounded" style={{ fontSize: '0.85rem', backgroundColor: '#f0fdf4', color: '#166534' }}>{resumeData.education.schooling.grade}</span>}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  if (viewState === 'loading') {
    return <div className="text-center mt-5 text-muted">Loading...</div>;
  }

  return (
    <div>
      {viewState === 'empty' && (
        <div className="text-center py-5">
           <div className="dashboard-card p-5 mx-auto" style={{ maxWidth: '600px' }}>
             <i className="bi bi-file-earmark-person text-primary mb-3 d-block" style={{ fontSize: '4rem' }}></i>
             <h2 className="fw-bold text-light mb-3">Create Your Resume</h2>
             <p className="text-muted mb-4 fs-5">Build a professional, ATS-friendly resume in {totalSteps} easy steps to land your dream job.</p>
             <button className="btn btn-gradient btn-pill shadow-lg px-5 py-3 fs-5" onClick={() => setViewState('editing')}>
               <i className="bi bi-magic me-2"></i> Start Builder
             </button>
           </div>
        </div>
      )}

      {viewState === 'editing' && (
        <>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="fw-bold text-light m-0">Resume Builder</h2>
            <button className="btn btn-outline-secondary btn-pill" onClick={() => {
              if(localStorage.getItem('user_resume_data')) setViewState('viewing');
              else setViewState('empty');
            }}>
              <i className="bi bi-x-lg me-1"></i> Cancel
            </button>
          </div>
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="dashboard-card p-4">
                
                {/* Stepper Progress */}
                <div className="d-flex justify-content-between align-items-center mb-4 position-relative px-2">
                  <div className="progress position-absolute top-50 start-0 w-100" style={{ height: '4px', zIndex: 0, transform: 'translateY(-50%)' }}>
                    <div className="progress-bar bg-primary" role="progressbar" style={{ width: `${((step - 1) / (totalSteps - 1)) * 100}%`, transition: 'width 0.3s ease' }}></div>
                  </div>
                  {Array.from({length: totalSteps}, (_, i) => i + 1).map(s => (
                    <div key={s} className={`rounded-circle d-flex align-items-center justify-content-center fw-bold z-1 shadow-sm ${step >= s ? 'bg-primary text-white' : 'bg-white border text-muted'}`} style={{ width: '40px', height: '40px', transition: 'all 0.3s' }}>
                      {s}
                    </div>
                  ))}
                </div>

                <hr className="mb-4" />

                {/* Form Content */}
                <div className="min-vh-50">
                  {renderFormStep()}
                </div>

                <hr className="mt-4 mb-4" />

                {/* Navigation */}
                <div className="d-flex justify-content-between">
                  <button 
                    className="btn btn-outline-secondary btn-pill px-4" 
                    onClick={() => setStep(step - 1)} 
                    disabled={step === 1}
                  >
                    <i className="bi bi-arrow-left me-2"></i> Previous
                  </button>
                  
                  {step < totalSteps ? (
                    <button className="btn btn-gradient btn-pill px-5" onClick={() => setStep(step + 1)}>
                      Next <i className="bi bi-arrow-right ms-2"></i>
                    </button>
                  ) : (
                    <button 
                      className="btn btn-gradient btn-pill px-4 fw-bold" 
                      style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}
                      onClick={handleSave}
                    >
                      Save & View Resume <i className="bi bi-check-circle-fill ms-2"></i>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {viewState === 'viewing' && (
        <>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="fw-bold text-light m-0">My Resume</h2>
            <div className="d-flex gap-2">
              <button className="btn btn-outline-primary btn-pill shadow-sm" onClick={handleEdit}>
                <i className="bi bi-pencil-square me-2"></i> Edit
              </button>
              <button className="btn btn-gradient btn-pill shadow-sm px-4" onClick={() => window.print()}>
                <i className="bi bi-printer-fill me-2"></i> Print PDF
              </button>
              <button className="btn btn-outline-danger btn-pill shadow-sm" onClick={handleDelete}>
                <i className="bi bi-trash me-2"></i> Delete
              </button>
            </div>
          </div>
          <div className="bg-light p-4 rounded-3 d-flex justify-content-center overflow-auto" style={{ maxHeight: 'calc(100vh - 120px)' }}>
            {renderGeneratedResume()}
          </div>
        </>
      )}
    </div>
  );
};

export default Resume;
