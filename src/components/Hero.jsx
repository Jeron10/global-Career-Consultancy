import React from 'react';
import { ArrowRight, Phone, Users, TrendingUp } from 'lucide-react';
import { brandDetails } from '../data/consultancyData';

export default function Hero({ onOpenModal, onOpenJobsModal }) {
  return (
    <section 
      style={{ 
        paddingTop: 'clamp(6rem, 10vw, 8.5rem)',
        paddingBottom: 'clamp(3rem, 6vw, 4rem)',
        position: 'relative',
        backgroundColor: '#FAFAFC',
        overflow: 'hidden'
      }}
    >
      <div className="container">
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '3rem',
            alignItems: 'center'
          }} 
          className="hero-grid"
        >
          
          {/* Left Column Content */}
          <div>
            
            {/* Top Pill Badge */}
            <div 
              className="badge-pill" 
              style={{ marginBottom: '1.2rem', cursor: 'pointer' }}
              onClick={onOpenJobsModal}
            >
              <Users size={15} />
              <span>⚡ Latest Vacancies & Strategy</span>
            </div>

            {/* Main Title */}
            <h1 style={{
              fontSize: 'clamp(2.1rem, 5vw, 3.8rem)',
              fontWeight: 800,
              color: '#0B1B3D',
              letterSpacing: '-0.03em',
              lineHeight: 1.15,
              marginBottom: '1.2rem'
            }}>
              Your Next Job Starts <br />
              With the Right <br />
              <span style={{ color: '#F39A1A' }}>Strategy.</span>
            </h1>

            {/* Subtitle */}
            <p style={{
              fontSize: 'clamp(0.98rem, 2vw, 1.08rem)',
              color: '#475569',
              lineHeight: 1.6,
              maxWidth: '540px',
              marginBottom: '2rem'
            }}>
              {brandDetails.subtext}
            </p>

            {/* Action Buttons */}
            <div 
              style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}
              className="hero-btn-group"
            >
              <button 
                className="btn btn-navy" 
                onClick={onOpenJobsModal}
                style={{ padding: '0.9rem 1.8rem', fontSize: '0.95rem', backgroundColor: '#F39A1A', color: '#FFFFFF' }}
              >
                <span>Browse Latest Vacancies</span>
                <ArrowRight size={18} />
              </button>

              <button 
                className="btn btn-navy" 
                onClick={() => onOpenModal("Hero: Get Career Guidance")}
                style={{ padding: '0.9rem 1.8rem', fontSize: '0.95rem' }}
              >
                <span>Get Career Guidance</span>
              </button>
            </div>

          </div>

          {/* Right Column Image & Floating Badges */}
          <div style={{ position: 'relative', marginTop: '1rem' }}>
            
            {/* Background Dots */}
            <div 
              className="bg-dots"
              style={{
                position: 'absolute',
                top: '-20px',
                right: '-20px',
                width: '160px',
                height: '160px',
                zIndex: 0,
                opacity: 0.6
              }}
            />

            {/* Hero Image Container */}
            <div style={{
              position: 'relative',
              zIndex: 1,
              borderRadius: '24px',
              overflow: 'hidden',
              boxShadow: '0 20px 40px rgba(11, 27, 61, 0.12)',
              border: '1px solid #E2E8F0',
              backgroundColor: '#FFFFFF'
            }}>
              <img 
                src="/assets/hero-professional.jpg" 
                alt="Young Indian Professional working on job search" 
                style={{
                  width: '100%',
                  height: 'auto',
                  maxHeight: '480px',
                  display: 'block',
                  objectFit: 'cover'
                }}
              />
            </div>

            {/* Floating Card 1: Top Right */}
            <div 
              className="hero-floating-card-1"
              style={{
                position: 'absolute',
                top: '-15px',
                right: '-15px',
                zIndex: 2,
                background: '#FFFFFF',
                borderRadius: '16px',
                padding: '0.85rem 1.2rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.8rem',
                boxShadow: '0 12px 30px rgba(11, 27, 61, 0.12)',
                border: '1px solid #E2E8F0'
              }}
            >
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '12px',
                backgroundColor: '#2563EB',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                flexShrink: 0
              }}>
                <Users size={18} />
              </div>
              <div>
                <div style={{ fontSize: '1rem', fontWeight: 800, color: '#0B1B3D', lineHeight: 1.2 }}>
                  2,400+ Candidates
                </div>
                <div style={{ fontSize: '0.74rem', color: '#64748B', fontWeight: 500 }}>
                  Guided to Placement
                </div>
              </div>
            </div>

            {/* Floating Card 2: Bottom Left */}
            <div 
              className="hero-floating-card-2"
              style={{
                position: 'absolute',
                bottom: '20px',
                left: '-15px',
                zIndex: 2,
                background: '#FFFFFF',
                borderRadius: '16px',
                padding: '0.85rem 1.2rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.8rem',
                boxShadow: '0 12px 30px rgba(11, 27, 61, 0.12)',
                border: '1px solid #E2E8F0'
              }}
            >
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '12px',
                backgroundColor: '#2563EB',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                flexShrink: 0
              }}>
                <TrendingUp size={18} />
              </div>
              <div>
                <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0B1B3D', lineHeight: 1.2 }}>
                  3.5x
                </div>
                <div style={{ fontSize: '0.74rem', color: '#64748B', fontWeight: 500 }}>
                  More Interview Calls
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>

      <style>{`
        @media (min-width: 992px) {
          .hero-grid {
            grid-template-columns: 1.05fr 0.95fr !important;
          }
        }
        @media (max-width: 576px) {
          .hero-btn-group .btn {
            width: 100% !important;
          }
          .hero-floating-card-1 {
            top: 10px !important;
            right: 10px !important;
            padding: 0.6rem 0.9rem !important;
          }
          .hero-floating-card-2 {
            bottom: 10px !important;
            left: 10px !important;
            padding: 0.6rem 0.9rem !important;
          }
        }
      `}</style>
    </section>
  );
}
