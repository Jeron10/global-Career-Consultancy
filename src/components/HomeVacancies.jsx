import React, { useState, useMemo } from 'react';
import { Briefcase, MapPin, DollarSign, Users, ArrowRight, Sparkles, Flame, MessageSquare, ExternalLink, Search, Filter } from 'lucide-react';
import { jobCategories, getJobImage } from '../data/jobsData';

export default function HomeVacancies({ jobs = [], weekInfo = {}, onOpenModal, onOpenJobsModal }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedExp, setSelectedExp] = useState('All');

  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      const matchesSearch = 
        !searchTerm.trim() ||
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.skills.some(s => s.toLowerCase().includes(searchTerm.toLowerCase())) ||
        job.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.category.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = activeCategory === 'All' || job.category === activeCategory;

      let matchesExp = true;
      if (selectedExp === 'Freshers') {
        matchesExp = (job.experience || '').toLowerCase().includes('fresher') || (job.experience || '').toLowerCase().includes('entry');
      } else if (selectedExp === '1-3 Yrs') {
        matchesExp = (job.experience || '').includes('1-') || (job.experience || '').includes('2-') || (job.experience || '').includes('1 -');
      } else if (selectedExp === '3-5+ Yrs') {
        matchesExp = (job.experience || '').includes('3-') || (job.experience || '').includes('4-') || (job.experience || '').includes('5-');
      }

      return matchesSearch && matchesCategory && matchesExp;
    });
  }, [jobs, searchTerm, activeCategory, selectedExp]);

  // Show top featured vacancies on the homepage view
  const displayJobs = filteredJobs.slice(0, 6);

  const handleWhatsAppApply = (e, jobTitle, whatsappPhone) => {
    e.stopPropagation();
    const phone = whatsappPhone || "917899844598";
    const text = encodeURIComponent(`Hello Global Careers Consultancy, I am interested in applying for the vacancy: "${jobTitle}". Please guide me on next steps.`);
    const url = `https://wa.me/${phone}?text=${text}`;
    window.open(url, '_blank');
  };

  return (
    <section id="pain-points" className="section-padding" style={{ backgroundColor: '#FFFFFF', position: 'relative' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 2.5rem auto' }}>
          <div className="badge-pill" style={{ marginBottom: '1rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', backgroundColor: '#FFFBEB', color: '#D97706', border: '1px solid #FDE68A' }}>
            <Flame size={15} color="#D97706" />
            <span>{weekInfo.weekLabel || 'Active Hiring Drive'} • Updated Weekly</span>
          </div>

          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: 800, color: '#0B1B3D', marginBottom: '0.8rem', lineHeight: 1.2 }}>
            Latest Job Vacancies & <span style={{ color: '#F39A1A' }}>Active Openings</span>
          </h2>

          <p style={{ fontSize: '1.05rem', color: '#475569', lineHeight: 1.6 }}>
            Top featured openings updated regularly by Global Careers Consultancy. Use the search & filters to find your ideal vacancy.
          </p>
        </div>

        {/* Search & Experience Filter Toolbar */}
        <div style={{
          backgroundColor: '#F8FAFC',
          borderRadius: '20px',
          padding: '1.2rem 1.5rem',
          border: '1px solid #E2E8F0',
          marginBottom: '1.8rem',
          boxShadow: '0 4px 15px rgba(0,0,0,0.02)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem'
        }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem', alignItems: 'center', justifyContent: 'space-between' }}>
            
            {/* Search Box + Search Button */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              flex: '1 1 340px',
              minWidth: '260px'
            }}>
              <div style={{ position: 'relative', flex: 1 }}>
                <Search size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#64748B' }} />
                <input 
                  type="text" 
                  placeholder="Search job title, skills, location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      onOpenJobsModal(searchTerm);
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
                    boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.02)'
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
                      fontWeight: 700
                    }}
                    title="Clear search"
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* Search Button */}
              <button
                onClick={() => onOpenJobsModal(searchTerm)}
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

            {/* Experience Dropdown Filter */}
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

              {(searchTerm || activeCategory !== 'All' || selectedExp !== 'All') && (
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setActiveCategory('All');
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
                    cursor: 'pointer'
                  }}
                >
                  Clear Filters
                </button>
              )}
            </div>
          </div>

          {/* Category Filter Chips */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.5rem'
          }}>
            {jobCategories.map((cat) => {
              const count = cat === 'All' ? jobs.length : jobs.filter(j => j.category === cat).length;
              const isActive = activeCategory === cat;

              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    padding: '0.45rem 1rem',
                    borderRadius: '9999px',
                    fontSize: '0.83rem',
                    fontWeight: isActive ? 700 : 500,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    border: isActive ? '1px solid #0B1B3D' : '1px solid #E2E8F0',
                    backgroundColor: isActive ? '#0B1B3D' : '#FFFFFF',
                    color: isActive ? '#FFFFFF' : '#475569',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    boxShadow: isActive ? '0 4px 12px rgba(11, 27, 61, 0.2)' : 'none'
                  }}
                >
                  <span>{cat}</span>
                  <span style={{
                    fontSize: '0.72rem',
                    padding: '0.1rem 0.4rem',
                    borderRadius: '9999px',
                    backgroundColor: isActive ? 'rgba(255, 255, 255, 0.25)' : '#E2E8F0',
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

        {/* Subheader status bar */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1.2rem',
          flexWrap: 'wrap',
          gap: '0.8rem'
        }}>
          <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#475569' }}>
            Showing <span style={{ color: '#2563EB' }}>{filteredJobs.length}</span> Vacancies Available
          </div>

          <button
            onClick={() => onOpenJobsModal(searchTerm)}
            style={{
              fontSize: '0.88rem',
              fontWeight: 700,
              color: '#2563EB',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem'
            }}
          >
            <span>View All {jobs.length} Vacancies Modal</span>
            <ArrowRight size={15} />
          </button>
        </div>

        {/* Jobs Grid (Showing 5 to 6 Vacancies) */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1.2rem',
          marginBottom: '2.5rem'
        }}>
          {displayJobs.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem', backgroundColor: '#F8FAFC', borderRadius: '20px', border: '1px solid #E2E8F0' }}>
              <p style={{ fontSize: '1.1rem', color: '#64748B', marginBottom: '1rem' }}>No vacancies under "{activeCategory}" for this week.</p>
              <button onClick={() => onOpenJobsModal()} className="btn btn-navy">Open Full Vacancies View</button>
            </div>
          ) : (
            displayJobs.map((job) => (
              <div
                key={job.id}
                onClick={() => onOpenJobsModal(job.title)}
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: '18px',
                  padding: '1.5rem 1.8rem',
                  border: '1px solid #E2E8F0',
                  boxShadow: '0 4px 14px rgba(15, 23, 42, 0.03)',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                  position: 'relative'
                }}
                className="home-job-card-hover"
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
                        <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0B1B3D', margin: 0 }}>
                          {job.title}
                        </h3>
                        {job.urgent && (
                          <span style={{
                            backgroundColor: '#FEF2F2',
                            color: '#DC2626',
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            padding: '0.15rem 0.55rem',
                            borderRadius: '9999px',
                            border: '1px solid #FCA5A5',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.25rem'
                          }}>
                            <Flame size={12} />
                            Urgent Hiring
                          </span>
                        )}
                      </div>
                      <span style={{ fontSize: '0.84rem', fontWeight: 700, color: '#2563EB', marginTop: '0.25rem', display: 'inline-block' }}>
                        {job.category}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <button
                      onClick={(e) => handleWhatsAppApply(e, job.title, job.whatsappPhone)}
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
                        cursor: 'pointer',
                        boxShadow: '0 2px 8px rgba(37, 211, 102, 0.25)'
                      }}
                    >
                      <MessageSquare size={15} />
                      <span>Apply via WhatsApp</span>
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenModal(`Guidance Call for: ${job.title}`);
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

                {/* Details Banner */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                  gap: '0.8rem',
                  backgroundColor: '#F8FAFC',
                  padding: '0.85rem 1.1rem',
                  borderRadius: '12px',
                  marginBottom: '1rem',
                  fontSize: '0.86rem',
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
                <p style={{ fontSize: '0.9rem', color: '#475569', lineHeight: 1.55, marginBottom: '0.8rem' }}>
                  {job.description}
                </p>

                {/* Skills Tags */}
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
            ))
          )}
        </div>

        {/* View All Vacancies Big Click Banner */}
        <div 
          onClick={() => onOpenJobsModal()}
          style={{
            padding: '2.2rem 2.5rem',
            borderRadius: '24px',
            background: 'linear-gradient(135deg, #0B1B3D 0%, #1E3A8A 100%)',
            color: '#FFFFFF',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.5rem',
            textAlign: 'center',
            cursor: 'pointer',
            boxShadow: '0 16px 36px rgba(11, 27, 61, 0.12)',
            transition: 'transform 0.25s ease'
          }} 
          className="vacancies-banner"
        >
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'rgba(255, 255, 255, 0.12)', padding: '0.3rem 0.8rem', borderRadius: '9999px', fontSize: '0.8rem', fontWeight: 700, color: '#FDE68A', marginBottom: '0.6rem' }}>
              <Sparkles size={14} />
              <span>Full Vacancies Directory Active</span>
            </div>
            <h3 style={{ fontSize: '1.45rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '0.4rem' }}>
              View All {jobs.length}+ Vacancies in Full Page Portal View
            </h3>
            <p style={{ fontSize: '0.95rem', color: '#93C5FD', maxWidth: '580px' }}>
              Click here to search, filter by experience level, share openings, or talk with our career consultants.
            </p>
          </div>

          <div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onOpenJobsModal();
              }}
              style={{
                padding: '0.85rem 2rem',
                borderRadius: '9999px',
                backgroundColor: '#F39A1A',
                color: '#0B1B3D',
                fontWeight: 800,
                fontSize: '0.95rem',
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 4px 15px rgba(243, 154, 26, 0.35)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              <span>Click to Open Full Vacancies Page</span>
              <ExternalLink size={16} />
            </button>
          </div>
        </div>

      </div>

      <style>{`
        .home-job-card-hover:hover {
          border-color: #2563EB !important;
          box-shadow: 0 10px 25px rgba(37, 99, 235, 0.12) !important;
          transform: translateY(-2px);
        }
        @media (min-width: 768px) {
          .vacancies-banner {
            flex-direction: row !important;
            text-align: left !important;
          }
        }
      `}</style>
    </section>
  );
}
