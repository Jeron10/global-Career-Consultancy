import React, { useState } from 'react';
import { ArrowRight, FileText, Users, Target, Search, Share2, Zap, Shuffle, Star, Check } from 'lucide-react';
import { servicesList } from '../data/consultancyData';

const iconMap = {
  "resume-guidance": FileText,
  "interview-prep": Users,
  "career-counselling": Target,
  "job-search-strategy": Search,
  "linkedin-guidance": Share2,
  "skill-gap-analysis": Zap,
  "career-switching": Shuffle,
  "personal-mentorship": Star
};

export default function Services({ onOpenModal }) {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <section id="services" className="section-padding" style={{ backgroundColor: '#FFFFFF' }}>
      <div className="container">
        
        {/* Header split matching reference screenshot */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '1.5rem',
          alignItems: 'flex-end',
          marginBottom: '3rem'
        }} className="services-header-grid">
          
          <div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              fontSize: '0.78rem',
              fontWeight: 800,
              color: '#64748B',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginBottom: '0.8rem'
            }}>
              <span>WHAT WE DO</span>
              <div style={{ width: '40px', height: '2px', backgroundColor: '#2563EB' }} />
            </div>

            <h2 style={{
              fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
              fontWeight: 800,
              color: '#0B1B3D',
              lineHeight: 1.15
            }}>
              Comprehensive Support <br />
              For Your <span style={{ color: '#2563EB' }}>Career Success</span>
            </h2>
          </div>

          <div>
            <p style={{
              fontSize: 'clamp(0.95rem, 2vw, 1.05rem)',
              color: '#475569',
              lineHeight: 1.6,
              maxWidth: '520px'
            }}>
              From identifying the right opportunities to preparing you for interviews, we provide end-to-end support to help you achieve your career goals.
            </p>
          </div>

        </div>

        {/* Services Cards Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
          gap: '1.5rem'
        }}>
          {servicesList.map((service) => {
            const IconComponent = iconMap[service.id] || FileText;
            return (
              <div
                key={service.id}
                className="clean-card"
                style={{
                  padding: '1.6rem 1.4rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  borderRadius: '16px',
                  cursor: 'pointer',
                  border: '1px solid #E2E8F0',
                  background: '#FFFFFF'
                }}
                onClick={() => setSelectedService(service)}
              >
                <div>
                  {/* Icon Container */}
                  <div style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '12px',
                    backgroundColor: '#EFF6FF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#2563EB',
                    marginBottom: '1.2rem'
                  }}>
                    <IconComponent size={22} />
                  </div>

                  {/* Title */}
                  <h3 style={{
                    fontSize: '1.1rem',
                    fontWeight: 700,
                    color: '#0B1B3D',
                    marginBottom: '0.5rem',
                    lineHeight: 1.3
                  }}>
                    {service.title}
                  </h3>

                  {/* Summary */}
                  <p style={{
                    fontSize: '0.88rem',
                    color: '#64748B',
                    lineHeight: 1.55,
                    marginBottom: '1.4rem'
                  }}>
                    {service.summary}
                  </p>
                </div>

                {/* Bottom Arrow Indicator */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  color: '#0B1B3D',
                  paddingTop: '0.4rem'
                }}>
                  <ArrowRight size={18} />
                </div>

              </div>
            );
          })}
        </div>

        {/* Detailed Service Modal */}
        {selectedService && (
          <div style={{
            position: 'fixed',
            inset: 0,
            zIndex: 200,
            background: 'rgba(15, 23, 42, 0.6)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.2rem'
          }}>
            <div 
              style={{
                maxWidth: '560px',
                width: '100%',
                padding: 'clamp(1.5rem, 4vw, 2.2rem)',
                background: '#FFFFFF',
                borderRadius: '20px',
                boxShadow: '0 25px 50px rgba(0, 0, 0, 0.2)',
                position: 'relative',
                maxHeight: '85vh',
                overflowY: 'auto'
              }}
            >
              <button 
                onClick={() => setSelectedService(null)}
                style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  background: 'none',
                  border: 'none',
                  color: '#64748B',
                  fontSize: '1.5rem',
                  cursor: 'pointer',
                  padding: '0.2rem'
                }}
              >
                &times;
              </button>

              <div className="badge-pill" style={{ marginBottom: '0.8rem' }}>
                <span>{selectedService.category} Service</span>
              </div>

              <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0B1B3D', marginBottom: '0.8rem' }}>
                {selectedService.title}
              </h3>

              <p style={{ fontSize: '0.95rem', color: '#475569', marginBottom: '1.4rem', lineHeight: 1.6 }}>
                {selectedService.summary}
              </p>

              <div style={{ marginBottom: '1.8rem' }}>
                <h4 style={{ fontSize: '0.98rem', fontWeight: 700, color: '#0B1B3D', marginBottom: '0.8rem' }}>
                  What's Included:
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  {selectedService.details.map((point, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', fontSize: '0.9rem', color: '#334155' }}>
                      <Check size={16} color="#2563EB" style={{ flexShrink: 0, marginTop: '3px' }} />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                className="btn btn-navy"
                onClick={() => {
                  const title = selectedService.title;
                  setSelectedService(null);
                  onOpenModal(`Book Service: ${title}`);
                }}
                style={{ width: '100%' }}
              >
                Book Consultation For This Service
              </button>

            </div>
          </div>
        )}

      </div>

      <style>{`
        @media (min-width: 992px) {
          .services-header-grid {
            grid-template-columns: 1.2fr 0.8fr !important;
          }
        }
      `}</style>
    </section>
  );
}
