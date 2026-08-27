import React from 'react';
import { Users, TrendingUp, Briefcase, ShieldCheck } from 'lucide-react';

export default function MetricsBar() {
  const metrics = [
    {
      icon: Users,
      value: "2,400+",
      title: "Candidates",
      subtitle: "Guided to Placement"
    },
    {
      icon: TrendingUp,
      value: "3.5x",
      title: "More Interview Calls",
      subtitle: "Reported"
    },
    {
      icon: Briefcase,
      value: "150+",
      title: "Partner Companies",
      subtitle: "Across Industries"
    },
    {
      icon: ShieldCheck,
      value: "98%",
      title: "Client Satisfaction",
      subtitle: "Rate"
    }
  ];

  return (
    <section style={{ padding: '1rem 0', backgroundColor: '#FAFAFC' }}>
      <div className="container">
        <div 
          style={{
            backgroundColor: '#0B1B3D',
            borderRadius: '20px',
            padding: 'clamp(1.5rem, 4vw, 2.2rem) clamp(1.2rem, 4vw, 2.5rem)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1.8rem',
            alignItems: 'center',
            boxShadow: '0 15px 35px rgba(11, 27, 61, 0.18)'
          }}
          className="metrics-container-grid"
        >
          {metrics.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div 
                key={index} 
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  borderRight: index < metrics.length - 1 ? '1px solid rgba(255, 255, 255, 0.1)' : 'none',
                  paddingRight: '0.8rem'
                }}
                className="metric-item"
              >
                <div style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(37, 99, 235, 0.25)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#60A5FA',
                  flexShrink: 0
                }}>
                  <IconComponent size={22} />
                </div>
                <div>
                  <div style={{
                    fontSize: 'clamp(1.3rem, 3vw, 1.6rem)',
                    fontWeight: 800,
                    color: '#FFFFFF',
                    lineHeight: 1.1,
                    fontFamily: 'var(--font-heading)'
                  }}>
                    {item.value}
                  </div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#E2E8F0', marginTop: '0.2rem' }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: '0.76rem', color: '#94A3B8' }}>
                    {item.subtitle}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .metric-item {
            border-right: none !important;
          }
        }
        @media (max-width: 576px) {
          .metrics-container-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 1.2rem !important;
          }
        }
        @media (max-width: 380px) {
          .metrics-container-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
