import React, { useState } from 'react';
import { ArrowRight, ChevronRight, Info } from 'lucide-react';
import { journeySteps } from '../data/consultancyData';

export default function CareerJourney({ onOpenModal }) {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="journey" className="section-padding" style={{ backgroundColor: '#FFFFFF' }}>
      <div className="container">
        
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 3.5rem auto' }}>
          <div className="badge-pill" style={{ marginBottom: '1rem' }}>
            <span>Structured Roadmap</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: 800, color: '#0B1B3D', marginBottom: '1rem' }}>
            Your Career <span style={{ color: '#2563EB' }}>Guidance Process</span>
          </h2>
          <p style={{ fontSize: '1.05rem', color: '#475569' }}>
            A clear 6-step framework designed to take you from application frustration to active job offers.
          </p>
        </div>

        {/* Step Buttons */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: '1rem',
          marginBottom: '2.5rem'
        }}>
          {journeySteps.map((item, index) => {
            const isSelected = activeStep === index;
            return (
              <div
                key={item.step}
                onClick={() => setActiveStep(index)}
                style={{
                  padding: '1.2rem 1rem',
                  borderRadius: '16px',
                  backgroundColor: isSelected ? '#0B1B3D' : '#F8FAFC',
                  border: isSelected ? '1px solid #0B1B3D' : '1px solid #E2E8F0',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                  textAlign: 'center',
                  color: isSelected ? '#FFFFFF' : '#0B1B3D',
                  boxShadow: isSelected ? '0 10px 25px rgba(11, 27, 61, 0.15)' : 'none'
                }}
              >
                <div style={{
                  fontSize: '0.8rem',
                  fontWeight: 800,
                  color: isSelected ? '#60A5FA' : '#64748B',
                  marginBottom: '0.3rem',
                  letterSpacing: '0.08em'
                }}>
                  STEP {item.step}
                </div>
                <div style={{
                  fontSize: '1.05rem',
                  fontWeight: 700
                }}>
                  {item.title}
                </div>
              </div>
            );
          })}
        </div>

        {/* Active Detail Display */}
        <div 
          style={{
            padding: '2.5rem',
            borderRadius: '24px',
            backgroundColor: '#FAFAFC',
            border: '1px solid #E2E8F0',
            boxShadow: '0 10px 30px rgba(15, 23, 42, 0.05)'
          }}
        >
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '2rem',
            alignItems: 'center'
          }} className="journey-detail-grid">
            
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <span style={{
                  fontSize: '2.5rem',
                  fontWeight: 800,
                  color: '#2563EB',
                  fontFamily: 'var(--font-heading)'
                }}>
                  {journeySteps[activeStep].step}
                </span>
                <div>
                  <h3 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#0B1B3D' }}>
                    {journeySteps[activeStep].title}
                  </h3>
                  <div style={{ fontSize: '0.85rem', color: '#64748B' }}>
                    Phase {activeStep + 1} of 6
                  </div>
                </div>
              </div>

              <p style={{
                fontSize: '1.08rem',
                color: '#334155',
                marginBottom: '1.2rem',
                lineHeight: 1.6
              }}>
                {journeySteps[activeStep].desc}
              </p>

              <div style={{
                padding: '1rem 1.2rem',
                borderRadius: '12px',
                backgroundColor: '#FFFFFF',
                borderLeft: '4px solid #2563EB',
                borderTop: '1px solid #E2E8F0',
                borderRight: '1px solid #E2E8F0',
                borderBottom: '1px solid #E2E8F0',
                marginBottom: '1.8rem',
                fontSize: '0.94rem',
                color: '#475569',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.8rem'
              }}>
                <Info size={18} color="#2563EB" style={{ flexShrink: 0, marginTop: '3px' }} />
                <span>{journeySteps[activeStep].detail}</span>
              </div>

              <button 
                className="btn btn-navy" 
                onClick={() => onOpenModal(`Start Step ${journeySteps[activeStep].step}: ${journeySteps[activeStep].title}`)}
              >
                <span>Start Step {journeySteps[activeStep].step}</span>
                <ArrowRight size={16} />
              </button>
            </div>

            {/* List selector */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.6rem',
              borderLeft: '1px solid #E2E8F0',
              paddingLeft: '1.5rem'
            }} className="step-dots-list">
              {journeySteps.map((s, idx) => (
                <div 
                  key={s.step} 
                  onClick={() => setActiveStep(idx)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.6rem 0.9rem',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    backgroundColor: activeStep === idx ? '#EFF6FF' : 'transparent',
                    color: activeStep === idx ? '#2563EB' : '#64748B',
                    fontWeight: activeStep === idx ? 700 : 500
                  }}
                >
                  <span style={{ fontSize: '0.92rem' }}>{s.step}. {s.title}</span>
                  <ChevronRight size={16} opacity={activeStep === idx ? 1 : 0.4} />
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>

      <style>{`
        @media (min-width: 992px) {
          .journey-detail-grid {
            grid-template-columns: 1.4fr 0.8fr !important;
          }
        }
        @media (max-width: 768px) {
          .step-dots-list {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}
