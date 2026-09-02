import React, { useState } from 'react';
import { 
  X, Trash2, PlusCircle, Upload, RefreshCw, Check, AlertTriangle, 
  Lock, Unlock, FileText, Layers 
} from 'lucide-react';
import { jobCategories, initialWeeklyJobs } from '../data/jobsData';

export default function JobsAdminModal({
  isOpen,
  onClose,
  jobs = [],
  weekInfo = {},
  onSaveJobs,
  onSaveWeekInfo,
  onClearAllJobs
}) {
  const [unlocked, setUnlocked] = useState(true);
  const [passcode, setPasscode] = useState('');
  const [passError, setPassError] = useState('');

  const [activeTab, setActiveTab] = useState('add'); // 'add', 'manage', 'bulk'
  
  // Week Meta State
  const [weekLabel, setWeekLabel] = useState(weekInfo.weekLabel || 'Week of Sept 02 - Sept 09, 2026');

  // Single Job Form State
  const [jobTitle, setJobTitle] = useState('');
  const [jobCategory, setJobCategory] = useState('IT & Software');
  const [jobLocation, setJobLocation] = useState('Bangalore (Hybrid)');
  const [jobExperience, setJobExperience] = useState('1-3 Years');
  const [jobSalary, setJobSalary] = useState('₹6 - ₹10 LPA');
  const [jobOpenings, setJobOpenings] = useState(2);
  const [jobSkills, setJobSkills] = useState('React, JavaScript, HTML, CSS');
  const [jobDesc, setJobDesc] = useState('');
  const [jobUrgent, setJobUrgent] = useState(false);

  // Bulk Upload JSON state
  const [bulkJson, setBulkJson] = useState('');
  const [statusMsg, setStatusMsg] = useState('');

  if (!isOpen) return null;

  const handleUnlock = (e) => {
    e.preventDefault();
    if (passcode === 'admin123' || passcode.trim() === 'admin') {
      setUnlocked(true);
      setPassError('');
    } else {
      setPassError('Invalid passcode. Use: admin123 (or click quick unlock below)');
    }
  };

  const handleAddJob = (e) => {
    e.preventDefault();
    if (!jobTitle.trim()) return;

    const newJob = {
      id: `job-${Date.now()}`,
      title: jobTitle.trim(),
      category: jobCategory,
      location: jobLocation.trim() || 'Flexible',
      experience: jobExperience.trim() || '0-2 Years',
      salary: jobSalary.trim() || 'Competitive',
      openings: parseInt(jobOpenings, 10) || 1,
      skills: jobSkills.split(',').map(s => s.trim()).filter(Boolean),
      description: jobDesc.trim() || 'Apply now to discuss full job role details with our career consultant.',
      postedDate: new Date().toISOString().split('T')[0],
      urgent: jobUrgent
    };

    const updatedJobs = [newJob, ...jobs];
    onSaveJobs(updatedJobs);
    
    // Reset form
    setJobTitle('');
    setJobDesc('');
    setJobSkills('');
    setStatusMsg('✅ New job added successfully!');
    setTimeout(() => setStatusMsg(''), 3000);
  };

  const handleDeleteJob = (id) => {
    const updated = jobs.filter(j => j.id !== id);
    onSaveJobs(updated);
  };

  const handleClearAll = () => {
    if (window.confirm("Are you sure you want to ERASE ALL previous jobs for this week? This action will clear the existing list.")) {
      onClearAllJobs();
      setStatusMsg('🗑️ All previous jobs have been erased.');
      setTimeout(() => setStatusMsg(''), 3000);
    }
  };

  const handleResetDefaults = () => {
    if (window.confirm("Reset job listings to default sample jobs?")) {
      onSaveJobs(initialWeeklyJobs);
      setStatusMsg('🔄 Reset to default job listings!');
      setTimeout(() => setStatusMsg(''), 3000);
    }
  };

  const handleSaveWeekLabel = () => {
    onSaveWeekInfo({
      weekLabel: weekLabel.trim(),
      updatedDate: `Updated ${new Date().toLocaleDateString()}`
    });
    setStatusMsg('✅ Week title updated successfully!');
    setTimeout(() => setStatusMsg(''), 3000);
  };

  const handleBulkImport = () => {
    try {
      const parsed = JSON.parse(bulkJson);
      if (Array.isArray(parsed)) {
        const formatted = parsed.map((item, index) => ({
          id: item.id || `bulk-job-${Date.now()}-${index}`,
          title: item.title || 'Untitled Vacancy',
          category: item.category || 'IT & Software',
          location: item.location || 'Bangalore',
          experience: item.experience || '1-3 Years',
          salary: item.salary || 'Best in Industry',
          openings: item.openings || 1,
          skills: Array.isArray(item.skills) ? item.skills : (item.skills ? String(item.skills).split(',') : []),
          description: item.description || '',
          postedDate: new Date().toISOString().split('T')[0],
          urgent: !!item.urgent
        }));
        onSaveJobs(formatted);
        setStatusMsg(`✅ Successfully imported ${formatted.length} jobs!`);
        setBulkJson('');
        setTimeout(() => setStatusMsg(''), 3000);
      } else {
        alert("Invalid format: Must be a JSON array of job objects.");
      }
    } catch (err) {
      alert("Invalid JSON format. Please check syntax.");
    }
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 300,
      backgroundColor: 'rgba(15, 23, 42, 0.8)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1rem',
      overflowY: 'auto'
    }}>
      <div style={{
        maxWidth: '840px',
        width: '100%',
        maxHeight: '90vh',
        backgroundColor: '#FFFFFF',
        borderRadius: '20px',
        boxShadow: '0 25px 60px rgba(0, 0, 0, 0.35)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden'
      }}>
        
        {/* Header */}
        <div style={{
          padding: '1.4rem 1.8rem',
          backgroundColor: '#1E293B',
          color: '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Layers size={22} color="#38BDF8" />
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800, margin: 0 }}>
                Weekly Jobs Admin Portal
              </h2>
              <span style={{ fontSize: '0.8rem', color: '#94A3B8' }}>
                Update, Erase, and Upload New Weekly Vacancies
              </span>
            </div>
          </div>

          <button 
            onClick={onClose}
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              border: 'none',
              color: '#FFFFFF',
              borderRadius: '50%',
              width: '34px',
              height: '34px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
          >
            <X size={18} />
          </button>
        </div>

        {!unlocked ? (
          /* Lock screen */
          <div style={{ padding: '3rem 2rem', textAlign: 'center' }}>
            <Lock size={48} color="#2563EB" style={{ marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#0F172A' }}>Admin Authorization Required</h3>
            <p style={{ fontSize: '0.88rem', color: '#64748B', marginBottom: '1.5rem' }}>
              Enter passcode to manage weekly vacancies list. (Default: <code>admin123</code>)
            </p>

            <form onSubmit={handleUnlock} style={{ maxWidth: '320px', margin: '0 auto' }}>
              <input 
                type="password" 
                placeholder="Enter admin passcode..." 
                value={passcode}
                onChange={e => setPasscode(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem',
                  borderRadius: '10px',
                  border: '1px solid #CBD5E1',
                  marginBottom: '0.8rem',
                  fontSize: '0.95rem'
                }}
              />
              {passError && <p style={{ color: '#DC2626', fontSize: '0.82rem', marginBottom: '0.8rem' }}>{passError}</p>}
              
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button type="submit" className="btn btn-navy" style={{ flex: 1 }}>
                  Unlock
                </button>
                <button 
                  type="button"
                  onClick={() => setUnlocked(true)}
                  style={{
                    padding: '0.75rem 1rem',
                    borderRadius: '10px',
                    border: '1px solid #CBD5E1',
                    background: '#F1F5F9',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  Quick Unlock
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* Unlocked Admin Panel */
          <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}>
            
            {/* Action Bar (Erase All & Week Label) */}
            <div style={{
              padding: '1rem 1.8rem',
              backgroundColor: '#FEF2F2',
              borderBottom: '1px solid #FCA5A5',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem'
            }}>
              {/* Week Label Editor */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flex: '1 1 300px' }}>
                <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#991B1B', whiteSpace: 'nowrap' }}>
                  Week Date Label:
                </span>
                <input 
                  type="text" 
                  value={weekLabel}
                  onChange={e => setWeekLabel(e.target.value)}
                  style={{
                    flex: 1,
                    padding: '0.4rem 0.7rem',
                    borderRadius: '8px',
                    border: '1px solid #F87171',
                    fontSize: '0.85rem',
                    backgroundColor: '#FFFFFF'
                  }}
                />
                <button 
                  onClick={handleSaveWeekLabel}
                  style={{
                    padding: '0.4rem 0.8rem',
                    borderRadius: '8px',
                    backgroundColor: '#DC2626',
                    color: '#FFFFFF',
                    border: 'none',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  Save Title
                </button>
              </div>

              {/* Erase All Button */}
              <button
                onClick={handleClearAll}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  backgroundColor: '#B91C1C',
                  color: '#FFFFFF',
                  border: 'none',
                  padding: '0.55rem 1rem',
                  borderRadius: '10px',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                <Trash2 size={16} />
                <span>Erase All Previous Jobs</span>
              </button>
            </div>

            {/* Sub Nav Tabs */}
            <div style={{
              display: 'flex',
              borderBottom: '1px solid #E2E8F0',
              backgroundColor: '#F8FAFC',
              padding: '0.4rem 1.8rem 0 1.8rem',
              gap: '0.8rem'
            }}>
              <button
                onClick={() => setActiveTab('add')}
                style={{
                  padding: '0.6rem 1rem',
                  borderBottom: activeTab === 'add' ? '3px solid #2563EB' : '3px solid transparent',
                  fontWeight: activeTab === 'add' ? 700 : 500,
                  color: activeTab === 'add' ? '#2563EB' : '#64748B',
                  background: 'none',
                  borderTop: 'none', borderLeft: 'none', borderRight: 'none',
                  cursor: 'pointer',
                  fontSize: '0.88rem'
                }}
              >
                ➕ Add New Vacancy
              </button>
              <button
                onClick={() => setActiveTab('manage')}
                style={{
                  padding: '0.6rem 1rem',
                  borderBottom: activeTab === 'manage' ? '3px solid #2563EB' : '3px solid transparent',
                  fontWeight: activeTab === 'manage' ? 700 : 500,
                  color: activeTab === 'manage' ? '#2563EB' : '#64748B',
                  background: 'none',
                  borderTop: 'none', borderLeft: 'none', borderRight: 'none',
                  cursor: 'pointer',
                  fontSize: '0.88rem'
                }}
              >
                📋 Manage Active ({jobs.length})
              </button>
              <button
                onClick={() => setActiveTab('bulk')}
                style={{
                  padding: '0.6rem 1rem',
                  borderBottom: activeTab === 'bulk' ? '3px solid #2563EB' : '3px solid transparent',
                  fontWeight: activeTab === 'bulk' ? 700 : 500,
                  color: activeTab === 'bulk' ? '#2563EB' : '#64748B',
                  background: 'none',
                  borderTop: 'none', borderLeft: 'none', borderRight: 'none',
                  cursor: 'pointer',
                  fontSize: '0.88rem'
                }}
              >
                📥 Bulk Upload / JSON
              </button>
            </div>

            {/* Status notification */}
            {statusMsg && (
              <div style={{
                padding: '0.6rem 1.8rem',
                backgroundColor: '#EFF6FF',
                color: '#1E40AF',
                fontSize: '0.85rem',
                fontWeight: 600
              }}>
                {statusMsg}
              </div>
            )}

            {/* Content Area */}
            <div style={{ flex: 1, padding: '1.5rem 1.8rem', overflowY: 'auto' }}>
              
              {/* TAB 1: ADD JOB */}
              {activeTab === 'add' && (
                <form onSubmit={handleAddJob} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div style={{ gridColumn: 'span 2' }}>
                    <label style={{ fontSize: '0.82rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '0.3rem' }}>
                      Job Title *
                    </label>
                    <input 
                      type="text" 
                      placeholder="e.g. Senior Software Engineer / Data Analyst"
                      required
                      value={jobTitle}
                      onChange={e => setJobTitle(e.target.value)}
                      style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid #CBD5E1' }}
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: '0.82rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '0.3rem' }}>
                      Category
                    </label>
                    <select
                      value={jobCategory}
                      onChange={e => setJobCategory(e.target.value)}
                      style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid #CBD5E1', backgroundColor: '#FFF' }}
                    >
                      {jobCategories.filter(c => c !== 'All').map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label style={{ fontSize: '0.82rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '0.3rem' }}>
                      Location & Mode
                    </label>
                    <input 
                      type="text" 
                      placeholder="e.g. Bangalore (Hybrid) / Remote"
                      value={jobLocation}
                      onChange={e => setJobLocation(e.target.value)}
                      style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid #CBD5E1' }}
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: '0.82rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '0.3rem' }}>
                      Experience Level
                    </label>
                    <input 
                      type="text" 
                      placeholder="e.g. 1-3 Years / Freshers Welcome"
                      value={jobExperience}
                      onChange={e => setJobExperience(e.target.value)}
                      style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid #CBD5E1' }}
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: '0.82rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '0.3rem' }}>
                      Salary / Package Range
                    </label>
                    <input 
                      type="text" 
                      placeholder="e.g. ₹8 - ₹12 LPA"
                      value={jobSalary}
                      onChange={e => setJobSalary(e.target.value)}
                      style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid #CBD5E1' }}
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: '0.82rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '0.3rem' }}>
                      Number of Openings
                    </label>
                    <input 
                      type="number" 
                      min="1"
                      value={jobOpenings}
                      onChange={e => setJobOpenings(e.target.value)}
                      style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid #CBD5E1' }}
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: '0.82rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '0.3rem' }}>
                      Urgent Hiring?
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', cursor: 'pointer', marginTop: '0.4rem' }}>
                      <input 
                        type="checkbox"
                        checked={jobUrgent}
                        onChange={e => setJobUrgent(e.target.checked)}
                      />
                      <span>Mark as 🔥 Urgent Vacancy</span>
                    </label>
                  </div>

                  <div style={{ gridColumn: 'span 2' }}>
                    <label style={{ fontSize: '0.82rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '0.3rem' }}>
                      Key Skills Required (Comma Separated)
                    </label>
                    <input 
                      type="text" 
                      placeholder="React, TypeScript, SQL, Excel"
                      value={jobSkills}
                      onChange={e => setJobSkills(e.target.value)}
                      style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid #CBD5E1' }}
                    />
                  </div>

                  <div style={{ gridColumn: 'span 2' }}>
                    <label style={{ fontSize: '0.82rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '0.3rem' }}>
                      Brief Job Description & Overview
                    </label>
                    <textarea 
                      rows={3}
                      placeholder="Enter job responsibility summary..."
                      value={jobDesc}
                      onChange={e => setJobDesc(e.target.value)}
                      style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '0.88rem' }}
                    />
                  </div>

                  <div style={{ gridColumn: 'span 2', marginTop: '0.5rem' }}>
                    <button type="submit" className="btn btn-navy" style={{ width: '100%' }}>
                      Publish Vacancy To Weekly List
                    </button>
                  </div>
                </form>
              )}

              {/* TAB 2: MANAGE ACTIVE JOBS */}
              {activeTab === 'manage' && (
                <div>
                  {jobs.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '2rem', color: '#64748B' }}>
                      No active jobs listed currently. Add new jobs above or click "Reset Demo Data".
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                      {jobs.map((j) => (
                        <div key={j.id} style={{
                          padding: '0.9rem 1.1rem',
                          border: '1px solid #E2E8F0',
                          borderRadius: '10px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          backgroundColor: '#F8FAFC'
                        }}>
                          <div>
                            <div style={{ fontWeight: 700, color: '#0F172A', fontSize: '0.95rem' }}>
                              {j.title} {j.urgent && <span style={{ color: '#DC2626', fontSize: '0.75rem' }}>(Urgent)</span>}
                            </div>
                            <div style={{ fontSize: '0.8rem', color: '#64748B' }}>
                              {j.category} • {j.location} • {j.experience} • {j.salary} ({j.openings} openings)
                            </div>
                          </div>

                          <button 
                            onClick={() => handleDeleteJob(j.id)}
                            style={{
                              backgroundColor: '#FEF2F2',
                              color: '#DC2626',
                              border: '1px solid #FCA5A5',
                              padding: '0.4rem 0.7rem',
                              borderRadius: '6px',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '0.3rem',
                              fontSize: '0.8rem',
                              fontWeight: 600
                            }}
                          >
                            <Trash2 size={14} />
                            <span>Remove</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: BULK UPLOAD */}
              {activeTab === 'bulk' && (
                <div>
                  <p style={{ fontSize: '0.85rem', color: '#475569', marginBottom: '0.8rem' }}>
                    Paste a JSON array of weekly job listings to replace the entire current job list at once.
                  </p>

                  <textarea
                    rows={8}
                    placeholder='[&#10;  { "title": "Data Engineer", "category": "Data & Analytics", "location": "Bangalore", "experience": "2-4 Yrs", "salary": "10 LPA", "openings": 2 }&#10;]'
                    value={bulkJson}
                    onChange={e => setBulkJson(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.8rem',
                      borderRadius: '10px',
                      border: '1px solid #CBD5E1',
                      fontFamily: 'monospace',
                      fontSize: '0.82rem',
                      marginBottom: '1rem'
                    }}
                  />

                  <div style={{ display: 'flex', gap: '0.8rem' }}>
                    <button
                      onClick={handleBulkImport}
                      className="btn btn-navy"
                      style={{ flex: 1 }}
                    >
                      Upload & Replace Job List
                    </button>

                    <button
                      onClick={() => setBulkJson(JSON.stringify(initialWeeklyJobs, null, 2))}
                      style={{
                        padding: '0.6rem 1rem',
                        borderRadius: '10px',
                        border: '1px solid #CBD5E1',
                        background: '#F1F5F9',
                        fontSize: '0.85rem',
                        fontWeight: 600,
                        cursor: 'pointer'
                      }}
                    >
                      Load Sample Template JSON
                    </button>
                  </div>
                </div>
              )}

            </div>

            {/* Footer Bottom Reset */}
            <div style={{
              padding: '1rem 1.8rem',
              borderTop: '1px solid #E2E8F0',
              backgroundColor: '#F8FAFC',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <button
                onClick={handleResetDefaults}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  background: 'none',
                  border: 'none',
                  color: '#475569',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                <RefreshCw size={14} />
                <span>Restore Sample Vacancies</span>
              </button>

              <button
                className="btn btn-navy"
                onClick={onClose}
                style={{ padding: '0.5rem 1.2rem', fontSize: '0.85rem' }}
              >
                Close Admin Panel
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
