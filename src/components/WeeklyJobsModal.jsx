import React, { useState, useMemo } from 'react';
import { 
  X, Search, Briefcase, MapPin, Clock, DollarSign, Users, Sparkles, 
  ExternalLink, MessageSquare, ShieldCheck, Filter, AlertCircle, Settings, Share2 
} from 'lucide-react';
import { jobCategories, getJobImage } from '../data/jobsData';
import { brandDetails } from '../data/consultancyData';

export default function WeeklyJobsModal({ 
  isOpen, 
  onClose, 
  jobs = [], 
  weekInfo = {}, 
  onOpenModal,
  onOpenAdmin,
  initialSearch = ''
}) {
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedExp, setSelectedExp] = useState('All');

  React.useEffect(() => {
    if (isOpen) {
      setSearchTerm(initialSearch || '');
    }
  }, [isOpen, initialSearch]);

  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      const matchesSearch = 
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.skills.some(s => s.toLowerCase().includes(searchTerm.toLowerCase())) ||
        job.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.category.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = selectedCategory === 'All' || job.category === selectedCategory;

      let matchesExp = true;
      if (selectedExp === 'Freshers') {
        matchesExp = job.experience.toLowerCase().includes('0-') || job.experience.toLowerCase().includes('fresher');
      } else if (selectedExp === '1-3 Yrs') {
        matchesExp = job.experience.includes('1-') || job.experience.includes('2-') || job.experience.includes('1-3');
      } else if (selectedExp === '3-5+ Yrs') {
        matchesExp = job.experience.includes('3-') || job.experience.includes('4-') || job.experience.includes('5-');
      }

      return matchesSearch && matchesCategory && matchesExp;
    });
  }, [jobs, searchTerm, selectedCategory, selectedExp]);

  if (!isOpen) return null;

  const handleWhatsAppApply = (jobTitle, whatsappPhone) => {
    const phone = whatsappPhone || "917899844598";
    const text = encodeURIComponent(`Hello Global Careers Consultancy, I am interested in applying for the vacancy: "${jobTitle}". Please guide me on next steps.`);
    const url = `https://wa.me/${phone}?text=${text}`;
    window.open(url, '_blank');
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 250,
      backgroundColor: 'rgba(15, 23, 42, 0.75)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1rem',
      overflowY: 'auto'
    }}>
      <div style={{
        maxWidth: '960px',
        width: '100%',
        maxHeight: '90vh',
        backgroundColor: '#FFFFFF',
        borderRadius: '24px',
        boxShadow: '0 25px 60px rgba(0, 0, 0, 0.3)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        position: 'relative',
        animation: 'modalSlideUp 0.3s ease-out'
      }}>
        
        {/* Header */}
        <div style={{
          padding: '1.4rem 2rem',
          borderBottom: '1px solid #E2E8F0',
          backgroundColor: '#0B1B3D',
          color: '#FFFFFF',
          position: 'relative'
        }}>
          <button 
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '1.2rem',
              right: '1.4rem',
              background: 'rgba(255, 255, 255, 0.1)',
              border: 'none',
              color: '#FFFFFF',
              borderRadius: '50%',
              width: '36px',
              height: '36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'background 0.2s ease'
            }}
            aria-label="Close"
          >
            <X size={20} />
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.8rem' }}>
            <img 
              src="/assets/logo.png" 
              alt="Logo" 
              style={{ 
                height: '42px', 
                backgroundColor: '#FFFFFF', 
                padding: '4px 10px', 
                borderRadius: '8px', 
                objectFit: 'contain' 
              }} 
            />
            <div>
              <span style={{
                backgroundColor: '#F39A1A',
                color: '#FFFFFF',
                fontSize: '0.7rem',
                fontWeight: 800,
                padding: '0.15rem 0.55rem',
                borderRadius: '9999px',
                letterSpacing: '0.08em',
                textTransform: 'uppercase'
              }}>
                LATEST VACANCIES
              </span>
              <span style={{ fontSize: '0.8rem', color: '#94A3B8', marginLeft: '0.5rem' }}>
                • {weekInfo.weekLabel || "Current Openings"}
              </span>
            </div>
          </div>

          <h2 style={{ fontSize: 'clamp(1.4rem, 3vw, 1.8rem)', fontWeight: 800, margin: 0, color: '#FFFFFF' }}>
            Latest Job Vacancies & Active Openings
          </h2>
          
          <p style={{ fontSize: '0.88rem', color: '#CBD5E1', marginTop: '0.4rem', marginBottom: 0 }}>
            List updated regularly by Global Careers Consultancy. Connect with our experts to apply directly or get interview coaching.
          </p>
        </div>

        {/* Filter Toolbar */}
        <div style={{
          padding: '1.2rem 2rem',
          backgroundColor: '#F8FAFC',
          borderBottom: '1px solid #E2E8F0',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem'
        }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem', alignItems: 'center', justifyContent: 'space-between' }}>
            {/* Search Input & Search Button Group */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              flex: '1 1 340px',
              minWidth: '260px'
            }}>
              <div style={{
                position: 'relative',
                flex: 1
              }}>
                <Search size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#64748B' }} />
                <input 
                  type="text" 
                  placeholder="Search job title, skills, location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                    }
                  }}
                  style={{
                    width: '100%',
                    padding: '0.65rem 2.2rem 0.65rem 2.6rem',
                    borderRadius: '12px',
                    border: '1px solid #CBD5E1',
                    fontSize: '0.9rem',
                    backgroundColor: '#FFFFFF',
                    outline: 'none',
                    boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.03)'
                  }}
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    style={{
                      position: 'absolute',
                      right: '10px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      color: '#94A3B8',
                      cursor: 'pointer',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      padding: '2px 6px',
                      borderRadius: '50%'
                    }}
                    title="Clear search"
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* Explicit Search Button */}
              <button
                onClick={() => {
                  // Search triggers reactive filtering via state
                }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  backgroundColor: '#0B1B3D',
                  color: '#FFFFFF',
                  border: 'none',
                  padding: '0.65rem 1.2rem',
                  borderRadius: '12px',
                  fontSize: '0.88rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  boxShadow: '0 2px 8px rgba(11, 27, 61, 0.2)',
                  transition: 'all 0.2s ease',
                  whiteSpace: 'nowrap'
                }}
              >
                <Search size={15} />
                <span>Search</span>
              </button>
            </div>

            {/* Experience Filter & Reset */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Filter size={15} color="#64748B" />
                <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#475569' }}>Experience:</span>
                <select
                  value={selectedExp}
                  onChange={(e) => setSelectedExp(e.target.value)}
                  style={{
                    padding: '0.6rem 0.86rem',
                    borderRadius: '10px',
                    border: '1px solid #CBD5E1',
                    fontSize: '0.85rem',
                    backgroundColor: '#FFFFFF',
                    color: '#0F172A',
                    cursor: 'pointer',
                    outline: 'none'
                  }}
                >
                  <option value="All">All Levels</option>
                  <option value="Freshers">Freshers / Entry</option>
                  <option value="1-3 Yrs">1 - 3 Years</option>
                  <option value="3-5+ Yrs">3 - 5+ Years</option>
                </select>
              </div>

              {(searchTerm || selectedCategory !== 'All' || selectedExp !== 'All') && (
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('All');
                    setSelectedExp('All');
                  }}
                  style={{
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    color: '#DC2626',
                    backgroundColor: '#FEF2F2',
                    border: '1px solid #FCA5A5',
                    padding: '0.55rem 0.85rem',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap'
                  }}
                >
                  Clear Filters
                </button>
              )}
            </div>
          </div>

          {/* Category Chips */}
          <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.3rem', scrollbarWidth: 'thin' }}>
            {jobCategories.map(cat => {
              const count = cat === 'All' ? jobs.length : jobs.filter(j => j.category === cat).length;
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  style={{
                    padding: '0.45rem 1rem',
                    borderRadius: '9999px',
                    fontSize: '0.82rem',
                    fontWeight: isActive ? 700 : 500,
                    backgroundColor: isActive ? '#0B1B3D' : '#FFFFFF',
                    color: isActive ? '#FFFFFF' : '#475569',
                    border: isActive ? '1px solid #0B1B3D' : '1px solid #CBD5E1',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    transition: 'all 0.2s ease',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    boxShadow: isActive ? '0 4px 10px rgba(11, 27, 61, 0.15)' : 'none'
                  }}
                >
                  <span>{cat}</span>
                  <span style={{
                    fontSize: '0.72rem',
                    padding: '0.1rem 0.4rem',
                    borderRadius: '9999px',
                    backgroundColor: isActive ? 'rgba(255, 255, 255, 0.25)' : '#F1F5F9',
                    color: isActive ? '#FFFFFF' : '#64748B',
                    fontWeight: 700
                  }}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Jobs List Content Area */}
        <div style={{
          padding: '1.5rem 2rem',
          overflowY: 'auto',
          flex: 1,
          backgroundColor: '#FAFAFC'
        }}>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem', flexWrap: 'wrap', gap: '0.6rem' }}>
            <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#475569' }}>
              Showing <span style={{ color: '#2563EB' }}>{filteredJobs.length}</span> Vacancies Available
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <button
                onClick={async () => {
                  const shareData = {
                    title: 'Global Careers Consultancy - Vacancies',
                    text: 'Explore the latest active job vacancies curated by Global Careers Consultancy!',
                    url: window.location.href,
                  };
                  if (navigator.share) {
                    try { await navigator.share(shareData); } catch (e) {}
                  } else {
                    try {
                      await navigator.clipboard.writeText(window.location.href);
                      alert('Website link copied! Share it to send the logo preview.');
                    } catch (e) {
                      window.prompt('Copy website link:', window.location.href);
                    }
                  }
                }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  backgroundColor: '#F1F5F9',
                  border: '1px solid #CBD5E1',
                  borderRadius: '8px',
                  padding: '0.35rem 0.75rem',
                  color: '#0B1B3D',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                <Share2 size={14} color="#0B1B3D" />
                <span>Share Openings</span>
              </button>

              <button
                onClick={() => onOpenAdmin()}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  background: 'none',
                  border: 'none',
                  color: '#2563EB',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                <Settings size={15} />
                <span>Admin Job Manager</span>
              </button>
            </div>
          </div>

          {filteredJobs.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '3.5rem 1.5rem',
              backgroundColor: '#FFFFFF',
              borderRadius: '16px',
              border: '1px dashed #CBD5E1'
            }}>
              <AlertCircle size={44} color="#94A3B8" style={{ marginBottom: '0.8rem' }} />
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.5rem' }}>
                {jobs.length === 0 ? "No Active Vacancies Listed For This Week" : "No Jobs Match Your Filters"}
              </h3>
              <p style={{ fontSize: '0.9rem', color: '#64748B', maxWidth: '460px', margin: '0 auto 1.2rem auto' }}>
                {jobs.length === 0 
                  ? "The previous week's vacancies have been cleared or are being updated. Check back shortly or contact our consultants directly." 
                  : "Try clearing your search query or selecting a different job category."}
              </p>
              {jobs.length === 0 && (
                <button 
                  className="btn btn-navy"
                  onClick={() => { onClose(); onOpenModal("Weekly Jobs General Inquiry"); }}
                >
                  Ask Consultant for Custom Openings
                </button>
              )}
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              {filteredJobs.map(job => (
                <div 
                  key={job.id} 
                  style={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: '16px',
                    padding: '1.4rem 1.6rem',
                    border: '1px solid #E2E8F0',
                    boxShadow: '0 4px 12px rgba(15, 23, 42, 0.03)',
                    transition: 'all 0.2s ease'
                  }}
                  className="job-card-hover"
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', gap: '1.2rem', alignItems: 'center', flex: '1 1 300px' }}>
                      {/* Job Thumbnail Image */}
                      <div style={{
                        width: '110px',
                        height: '80px',
                        borderRadius: '12px',
                        overflow: 'hidden',
                        flexShrink: 0,
                        border: '1px solid #E2E8F0',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.06)',
                        backgroundColor: '#F8FAFC'
                      }}>
                        <img 
                          src={getJobImage(job)} 
                          alt={job.title}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      </div>

                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                          <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0B1B3D', margin: 0 }}>
                            {job.title}
                          </h3>
                          {job.urgent && (
                            <span style={{
                              backgroundColor: '#FEF2F2',
                              color: '#DC2626',
                              fontSize: '0.7rem',
                              fontWeight: 700,
                              padding: '0.15rem 0.5rem',
                              borderRadius: '9999px',
                              border: '1px solid #FCA5A5'
                            }}>
                              🔥 Urgent Hiring
                            </span>
                          )}
                        </div>
                        <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#2563EB', marginTop: '0.2rem', display: 'inline-block' }}>
                          {job.category}
                        </span>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <button
                        onClick={() => handleWhatsAppApply(job.title, job.whatsappPhone)}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.4rem',
                          backgroundColor: '#25D366',
                          color: '#FFFFFF',
                          border: 'none',
                          padding: '0.55rem 1rem',
                          borderRadius: '10px',
                          fontSize: '0.85rem',
                          fontWeight: 700,
                          cursor: 'pointer'
                        }}
                      >
                        <MessageSquare size={15} />
                        <span>Apply via WhatsApp</span>
                      </button>

                      <button
                        onClick={() => {
                          onClose();
                          onOpenModal(`Job Application: ${job.title}`);
                        }}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.4rem',
                          backgroundColor: '#0B1B3D',
                          color: '#FFFFFF',
                          border: 'none',
                          padding: '0.55rem 1rem',
                          borderRadius: '10px',
                          fontSize: '0.85rem',
                          fontWeight: 700,
                          cursor: 'pointer'
                        }}
                      >
                        <span>Guidance Call</span>
                      </button>
                    </div>
                  </div>

                  {/* Details Grid */}
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                    gap: '0.8rem',
                    backgroundColor: '#F8FAFC',
                    padding: '0.8rem 1rem',
                    borderRadius: '12px',
                    marginBottom: '1rem',
                    fontSize: '0.85rem',
                    color: '#334155'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <MapPin size={15} color="#64748B" />
                      <span><strong>Location:</strong> {job.location}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <Briefcase size={15} color="#64748B" />
                      <span><strong>Exp:</strong> {job.experience}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <DollarSign size={15} color="#059669" />
                      <span><strong>Package:</strong> <strong style={{ color: '#059669' }}>{job.salary}</strong></span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <Users size={15} color="#64748B" />
                      <span><strong>Openings:</strong> {job.openings} Positions</span>
                    </div>
                  </div>

                  {/* Perks & Benefits Pills */}
                  {job.perks && job.perks.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.8rem' }}>
                      {job.perks.map((perk, pIdx) => (
                        <span key={pIdx} style={{
                          backgroundColor: '#FFFBEB',
                          color: '#D97706',
                          border: '1px solid #FDE68A',
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          padding: '0.15rem 0.6rem',
                          borderRadius: '9999px',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.2rem'
                        }}>
                          <Sparkles size={11} />
                          {perk}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Description */}
                  <p style={{ fontSize: '0.88rem', color: '#475569', lineHeight: 1.55, marginBottom: '0.8rem' }}>
                    {job.description}
                  </p>

                  {/* Skills tags */}
                  {job.skills && job.skills.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#64748B' }}>Skills Required:</span>
                      {job.skills.map((skill, i) => (
                        <span key={i} style={{
                          backgroundColor: '#EFF6FF',
                          color: '#1E40AF',
                          fontSize: '0.76rem',
                          fontWeight: 600,
                          padding: '0.15rem 0.55rem',
                          borderRadius: '6px'
                        }}>
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}

                </div>
              ))}
            </div>
          )}

        </div>

        {/* Footer info bar */}
        <div style={{
          padding: '1rem 2rem',
          borderTop: '1px solid #E2E8F0',
          backgroundColor: '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.8rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem', color: '#64748B' }}>
            <ShieldCheck size={16} color="#2563EB" />
            <span>Resumes submitted are screened directly by Global Careers Consultancy team.</span>
          </div>

          <button
            onClick={() => onOpenAdmin()}
            style={{
              fontSize: '0.82rem',
              color: '#64748B',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              textDecoration: 'underline'
            }}
          >
            Owner/Admin Update Portal
          </button>
        </div>

      </div>

      <style>{`
        @keyframes modalSlideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .job-card-hover:hover {
          border-color: #2563EB !important;
          box-shadow: 0 10px 25px rgba(37, 99, 235, 0.08) !important;
        }
      `}</style>
    </div>
  );
}
