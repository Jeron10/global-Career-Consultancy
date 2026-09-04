import React from 'react';
import { GraduationCap, Search, Briefcase, Shuffle, TrendingUp, HelpCircle, ArrowRight } from 'lucide-react';
import { targetAudience } from '../data/consultancyData';

const iconMap = {
  GraduationCap: GraduationCap,
  Search: Search,
  Briefcase: Briefcase,
  Shuffle: Shuffle,
  TrendingUp: TrendingUp,
  HelpCircle: HelpCircle
};

export default function WhoWeHelp({ onOpenModal }) {
  return (
    <section id="who-we-help" className="section-padding" style={{ backgroundColor: '#FFFFFF' }}>
      <div className="container">
        
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 3.5rem auto' }}>
          <div className="badge-pill" style={{ marginBottom: '1rem' }}>
            <span>Target Profiles</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: 800, color: '#0B1B3D', marginBottom: '1rem' }}>
            Who We <span style={{ color: '#F39A1A' }}>Help Succeed</span>
          </h2>
          <p style={{ fontSize: '1.05rem', color: '#475569' }}>
            Whether you are taking your first career steps or aiming for executive advancement, our consulting strategies align with your stage.
          </p>
        </div>

        {/* Audience Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.8rem'
        }}>
          {targetAudience.map((persona, index) => {
            const IconComponent = iconMap[persona.icon] || Briefcase;
            return (
              <div 
                key={index}
                className="clean-card"
                style={{
                  padding: '2rem 1.8rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  borderRadius: '20px',
                  cursor: 'pointer',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E2E8F0'
                }}
                onClick={() => onOpenModal(`Guidance for: ${persona.title}`)}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.2rem' }}>
                    <div style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '12px',
                      backgroundColor: '#EFF6FF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#2563EB'
                    }}>
                      <IconComponent size={22} />
                    </div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0B1B3D' }}>
                      {persona.title}
                    </h3>
                  </div>

                  <p style={{
                    fontSize: '0.92rem',
                    fontWeight: 600,
                    color: '#2563EB',
                    fontStyle: 'italic',
                    marginBottom: '0.8rem',
                    lineHeight: 1.5
                  }}>
                    "{persona.quote}"
                  </p>

                  <p style={{
                    fontSize: '0.9rem',
                    color: '#64748B',
                    lineHeight: 1.6,
                    marginBottom: '1.5rem'
                  }}>
                    {persona.desc}
                  </p>
                </div>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontSize: '0.88rem',
                  fontWeight: 700,
                  color: '#0B1B3D',
                  borderTop: '1px solid #F1F5F9',
                  paddingTop: '0.9rem'
                }}>
                  <span>Get Targeted Guidance</span>
                  <ArrowRight size={15} />
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
