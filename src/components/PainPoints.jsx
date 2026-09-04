import React from 'react';
import { FileX, UserX, Compass, RefreshCw, ArrowUpRight } from 'lucide-react';
import { painPoints } from '../data/consultancyData';

const iconMap = {
  FileX: FileX,
  UserX: UserX,
  Compass: Compass,
  RefreshCw: RefreshCw
};

export default function PainPoints({ onOpenModal }) {
  return (
    <section id="pain-points" className="section-padding" style={{ backgroundColor: '#FAFAFC' }}>
      <div className="container">
        
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 3.5rem auto' }}>
          <div className="badge-pill" style={{ marginBottom: '1rem' }}>
            <span>Recognize Your Barrier</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: 800, color: '#0B1B3D', marginBottom: '1rem' }}>
            Applying Everywhere. <span style={{ color: '#F39A1A' }}>Still No Job?</span>
          </h2>
          <p style={{ fontSize: '1.05rem', color: '#475569' }}>
            If you've been putting in maximum effort without landing the right offer, the problem isn't your capability — it's your current strategy.
          </p>
        </div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1.8rem'
        }}>
          {painPoints.map((item) => {
            const IconComponent = iconMap[item.icon] || FileX;
            return (
              <div 
                key={item.id} 
                className="clean-card"
                style={{
                  padding: '2rem 1.6rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  borderRadius: '20px',
                  cursor: 'pointer',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E2E8F0'
                }}
                onClick={() => onOpenModal(`Solution for: ${item.title}`)}
              >
                <div>
                  <div style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '14px',
                    backgroundColor: '#EFF6FF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#2563EB',
                    marginBottom: '1.2rem'
                  }}>
                    <IconComponent size={24} />
                  </div>

                  <h3 style={{
                    fontSize: '1.2rem',
                    fontWeight: 700,
                    color: '#0B1B3D',
                    marginBottom: '0.6rem'
                  }}>
                    {item.title}
                  </h3>

                  <p style={{
                    fontSize: '0.9rem',
                    color: '#64748B',
                    lineHeight: 1.55,
                    marginBottom: '1.4rem'
                  }}>
                    {item.desc}
                  </p>
                </div>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  borderTop: '1px solid #F1F5F9',
                  paddingTop: '0.9rem'
                }}>
                  <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#2563EB' }}>
                    {item.metric}
                  </span>
                  <div style={{
                    width: '30px',
                    height: '30px',
                    borderRadius: '50%',
                    backgroundColor: '#F8FAFC',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#0B1B3D'
                  }}>
                    <ArrowUpRight size={15} />
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Banner */}
        <div 
          style={{
            marginTop: '3.5rem',
            padding: '2rem 2.5rem',
            borderRadius: '20px',
            background: 'linear-gradient(135deg, #0B1B3D 0%, #142954 100%)',
            boxShadow: '0 15px 35px rgba(11, 27, 61, 0.15)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.5rem',
            color: '#FFFFFF'
          }}
        >
          <div style={{ maxWidth: '680px' }}>
            <h4 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.4rem', color: '#FFFFFF' }}>
              Sound familiar? You don't have to navigate this alone.
            </h4>
            <p style={{ fontSize: '0.94rem', color: '#CBD5E1' }}>
              Our career experts conduct a thorough profile diagnosis to identify where your application pipeline is breaking down.
            </p>
          </div>
          <button 
            className="btn btn-blue" 
            onClick={() => onOpenModal("Fix My Job Search Strategy")}
            style={{ padding: '0.8rem 1.8rem' }}
          >
            Fix My Strategy
          </button>
        </div>

      </div>
    </section>
  );
}
