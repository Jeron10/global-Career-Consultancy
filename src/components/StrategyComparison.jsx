import React from 'react';
import { XCircle, CheckCircle2, ArrowDown, Target, Zap } from 'lucide-react';
import { strategyComparison } from '../data/consultancyData';

export default function StrategyComparison({ onOpenModal }) {
  return (
    <section id="strategy" className="section-padding" style={{ backgroundColor: '#FAFAFC' }}>
      <div className="container">
        
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto 3.5rem auto' }}>
          <div className="badge-pill" style={{ marginBottom: '1rem' }}>
            <span>Proven Job Search Strategy</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: 800, color: '#0B1B3D', marginBottom: '1rem' }}>
            You Don't Need More Job Applications. <br />
            <span style={{ color: '#F39A1A' }}>You Need a Better Strategy.</span>
          </h2>
          <p style={{ fontSize: '1.05rem', color: '#475569' }}>
            Stop burning time sending hundreds of standard resumes. Compare the traditional trial-and-error approach with our structured consulting framework.
          </p>
        </div>

        {/* Comparison Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '2.5rem',
          alignItems: 'stretch'
        }} className="comparison-grid">
          
          {/* Old Approach */}
          <div 
            style={{
              padding: '2.5rem 2rem',
              borderRadius: '24px',
              backgroundColor: '#FFFFFF',
              border: '1px solid #FCA5A5',
              boxShadow: '0 10px 30px rgba(239, 68, 68, 0.05)'
            }}
          >
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.4rem 0.9rem',
              borderRadius: '9999px',
              backgroundColor: '#FEF2F2',
              color: '#DC2626',
              fontSize: '0.82rem',
              fontWeight: 700,
              marginBottom: '1.5rem'
            }}>
              <XCircle size={15} />
              <span>THE RANDOM APPROACH</span>
            </div>

            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0B1B3D', marginBottom: '1.8rem' }}>
              {strategyComparison.randomApproach.title}
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {strategyComparison.randomApproach.steps.map((step, i) => (
                <React.Fragment key={i}>
                  <div style={{
                    padding: '1rem 1.2rem',
                    borderRadius: '12px',
                    backgroundColor: '#F8FAFC',
                    border: '1px solid #E2E8F0',
                    color: i === strategyComparison.randomApproach.steps.length - 1 ? '#DC2626' : '#475569',
                    fontWeight: i === strategyComparison.randomApproach.steps.length - 1 ? 700 : 500,
                    fontSize: '0.94rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.8rem'
                  }}>
                    <div style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      backgroundColor: i === strategyComparison.randomApproach.steps.length - 1 ? '#DC2626' : '#94A3B8'
                    }} />
                    <span>{step}</span>
                  </div>
                  {i < strategyComparison.randomApproach.steps.length - 1 && (
                    <div style={{ display: 'flex', justifyContent: 'center', margin: '-0.3rem 0' }}>
                      <ArrowDown size={16} color="#CBD5E1" />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Our Strategic Approach */}
          <div 
            style={{
              padding: '2.5rem 2rem',
              borderRadius: '24px',
              backgroundColor: '#FFFFFF',
              border: '2px solid #2563EB',
              boxShadow: '0 20px 40px rgba(37, 99, 235, 0.12)'
            }}
          >
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.4rem 0.9rem',
              borderRadius: '9999px',
              backgroundColor: '#EFF6FF',
              color: '#2563EB',
              fontSize: '0.82rem',
              fontWeight: 700,
              marginBottom: '1.5rem'
            }}>
              <Zap size={15} />
              <span>OUR STRATEGIC APPROACH</span>
            </div>

            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0B1B3D', marginBottom: '1.8rem' }}>
              {strategyComparison.ourApproach.title}
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              {strategyComparison.ourApproach.steps.map((step, i) => (
                <React.Fragment key={i}>
                  <div style={{
                    padding: '0.95rem 1.2rem',
                    borderRadius: '12px',
                    backgroundColor: i === strategyComparison.ourApproach.steps.length - 1 ? '#0B1B3D' : '#EFF6FF',
                    border: i === strategyComparison.ourApproach.steps.length - 1 ? '1px solid #0B1B3D' : '1px solid #DBEAFE',
                    color: i === strategyComparison.ourApproach.steps.length - 1 ? '#FFFFFF' : '#0B1B3D',
                    fontWeight: i === strategyComparison.ourApproach.steps.length - 1 ? 800 : 600,
                    fontSize: i === strategyComparison.ourApproach.steps.length - 1 ? '1.02rem' : '0.94rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.8rem'
                  }}>
                    <CheckCircle2 size={18} color={i === strategyComparison.ourApproach.steps.length - 1 ? '#FFB800' : '#2563EB'} style={{ flexShrink: 0 }} />
                    <span>{step}</span>
                  </div>
                  {i < strategyComparison.ourApproach.steps.length - 1 && (
                    <div style={{ display: 'flex', justifyContent: 'center', margin: '-0.3rem 0' }}>
                      <ArrowDown size={15} color="#2563EB" opacity={0.5} />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>

            <button 
              className="btn btn-navy" 
              onClick={() => onOpenModal("Switch to Strategic Approach")}
              style={{ width: '100%', marginTop: '2rem', padding: '0.9rem' }}
            >
              <Target size={18} />
              <span>Switch to Structured Job Search</span>
            </button>
          </div>

        </div>

      </div>

      <style>{`
        @media (min-width: 992px) {
          .comparison-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
