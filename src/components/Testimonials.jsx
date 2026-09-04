import React from 'react';
import { Quote, Star, CheckCircle } from 'lucide-react';
import { testimonials } from '../data/consultancyData';

export default function Testimonials({ onOpenModal }) {
  return (
    <section id="results" className="section-padding" style={{ backgroundColor: '#FAFAFC' }}>
      <div className="container">
        
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 3.5rem auto' }}>
          <div className="badge-pill" style={{ marginBottom: '1rem' }}>
            <span>Verified Track Record</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: 800, color: '#0B1B3D', marginBottom: '1rem' }}>
            Real Client <span style={{ color: '#F39A1A' }}>Transformations</span>
          </h2>
          <p style={{ fontSize: '1.05rem', color: '#475569' }}>
            See how professionals shifted from unrewarding job searches to securing roles that match their true potential.
          </p>
        </div>

        {/* Mentorship Image Highlight & Testimonials Stack */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '3rem',
          alignItems: 'center'
        }} className="results-grid">
          
          {/* Mentorship Image */}
          <div style={{ position: 'relative' }}>
            <div style={{
              borderRadius: '24px',
              overflow: 'hidden',
              boxShadow: '0 20px 40px rgba(11, 27, 61, 0.12)',
              border: '1px solid #E2E8F0',
              backgroundColor: '#FFFFFF'
            }}>
              <img 
                src="/assets/mentorship-session.jpg" 
                alt="One-on-one career consultation meeting" 
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>
            
            <div 
              style={{
                position: 'absolute',
                bottom: '20px',
                right: '20px',
                padding: '0.9rem 1.4rem',
                borderRadius: '16px',
                backgroundColor: '#FFFFFF',
                boxShadow: '0 12px 30px rgba(11, 27, 61, 0.12)',
                border: '1px solid #E2E8F0',
                display: 'flex',
                alignItems: 'center',
                gap: '0.8rem'
              }}
            >
              <CheckCircle size={22} color="#2563EB" />
              <div>
                <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#0B1B3D' }}>1-on-1 Personalized Coaching</div>
                <div style={{ fontSize: '0.75rem', color: '#64748B' }}>Tailored to your specific domain</div>
              </div>
            </div>
          </div>

          {/* Testimonials List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {testimonials.map((t, idx) => (
              <div 
                key={idx}
                className="clean-card"
                style={{
                  padding: '1.8rem',
                  borderRadius: '20px',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E2E8F0'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <Quote size={28} color="#2563EB" opacity={0.4} />
                  <span style={{
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    padding: '0.3rem 0.8rem',
                    borderRadius: '9999px',
                    backgroundColor: '#EFF6FF',
                    color: '#2563EB'
                  }}>
                    {t.metric}
                  </span>
                </div>

                <p style={{
                  fontSize: '0.95rem',
                  color: '#334155',
                  lineHeight: 1.6,
                  fontStyle: 'italic',
                  marginBottom: '1.2rem'
                }}>
                  "{t.quote}"
                </p>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: '0.98rem', fontWeight: 800, color: '#0B1B3D' }}>
                      {t.author}
                    </div>
                    <div style={{ fontSize: '0.82rem', color: '#64748B' }}>
                      {t.role} • {t.location}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '2px' }}>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} fill="#FFB800" color="#FFB800" />
                    ))}
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>

      </div>

      <style>{`
        @media (min-width: 992px) {
          .results-grid {
            grid-template-columns: 0.9fr 1.1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
