import React from 'react';
import { ArrowRight, Mail, Phone, MapPin, MessageSquare } from 'lucide-react';
import { brandDetails } from '../data/consultancyData';

export default function Footer({ onOpenModal }) {
  return (
    <footer style={{ position: 'relative', backgroundColor: '#0B1B3D', color: '#FFFFFF' }}>
      
      {/* Final Powerful CTA Banner Floating over Footer */}
      <div className="container" style={{ position: 'relative', top: '-40px' }}>
        <div 
          style={{
            padding: 'clamp(2rem, 5vw, 3.5rem) clamp(1.2rem, 4vw, 2.5rem)',
            borderRadius: '24px',
            background: '#FFFFFF',
            border: '1px solid #E2E8F0',
            boxShadow: '0 20px 50px rgba(11, 27, 61, 0.15)',
            textAlign: 'center'
          }}
        >
          <div className="badge-pill" style={{ marginBottom: '1rem' }}>
            <span>Take Action Today</span>
          </div>

          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, color: '#0B1B3D', marginBottom: '0.8rem' }}>
            Stop Guessing. <span style={{ color: '#F39A1A' }}>Start Building Your Career.</span>
          </h2>

          <p style={{ fontSize: 'clamp(0.95rem, 2vw, 1.1rem)', color: '#475569', maxWidth: '640px', margin: '0 auto 1.8rem auto' }}>
            Your next opportunity could begin with one conversation. Speak with our career guidance team at <strong style={{ color: '#0B1B3D' }}>{brandDetails.phone}</strong> and understand your exact next steps.
          </p>

          <button 
            className="btn btn-navy" 
            onClick={() => onOpenModal("Final CTA: Book Career Consultation")}
            style={{ padding: '0.9rem 2.2rem', fontSize: '1rem', boxShadow: '0 8px 25px rgba(11, 27, 61, 0.25)' }}
          >
            <span>Book a Career Consultation</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="container" style={{ paddingTop: '0.5rem', paddingBottom: '3.5rem' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '2.5rem'
        }}>
          
          {/* Brand Info */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.2rem' }}>
              <img 
                src="/assets/logo.png" 
                alt="Global Careers Consultancy Logo" 
                style={{ 
                  height: '46px', 
                  width: 'auto', 
                  display: 'block', 
                  objectFit: 'contain',
                  backgroundColor: '#FFFFFF',
                  padding: '4px 8px',
                  borderRadius: '10px'
                }} 
              />
              <div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#FFFFFF', letterSpacing: '0.02em', lineHeight: 1.1 }}>
                  GLOBAL <span style={{ color: '#F39A1A' }}>CAREERS</span>
                </div>
                <div style={{ fontSize: '0.62rem', fontWeight: 700, color: '#94A3B8', letterSpacing: '0.12em' }}>
                  CONSULTANCY
                </div>
              </div>
            </div>

            <p style={{ fontSize: '0.9rem', color: '#CBD5E1', lineHeight: 1.6, marginBottom: '1.5rem' }}>
              {brandDetails.tagline}
            </p>

            <div style={{ fontSize: '0.88rem', color: '#94A3B8', display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Phone size={16} color="#60A5FA" />
                <a href={`tel:${brandDetails.phone.replace(/\s+/g, '')}`} style={{ color: '#FFFFFF', textDecoration: 'none', fontWeight: 700 }}>
                  Phone: {brandDetails.phone}
                </a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <MessageSquare size={16} color="#25D366" />
                <a href={brandDetails.whatsappLink} target="_blank" rel="noopener noreferrer" style={{ color: '#25D366', textDecoration: 'none', fontWeight: 700 }}>
                  WhatsApp: {brandDetails.whatsapp}
                </a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Mail size={15} color="#60A5FA" />
                <span>{brandDetails.contactEmail}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <MapPin size={15} color="#60A5FA" />
                <span>{brandDetails.address}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#FFFFFF', marginBottom: '1.2rem' }}>
              Quick Navigation
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.7rem', padding: 0 }}>
              <li><a href="#pain-points" className="footer-link">Job Search Challenges</a></li>
              <li><a href="#journey" className="footer-link">6-Step Guidance Process</a></li>
              <li><a href="#services" className="footer-link">Specialized Services</a></li>
              <li><a href="#strategy" className="footer-link">Our Approach vs Random</a></li>
              <li><a href="#who-we-help" className="footer-link">Target Job Seeker Profiles</a></li>
              <li><a href="#results" className="footer-link">Client Results & Testimonials</a></li>
            </ul>
          </div>

          {/* Core Services */}
          <div>
            <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#FFFFFF', marginBottom: '1.2rem' }}>
              Core Services
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.7rem', padding: 0 }}>
              <li><a href="#services" className="footer-link">Resume & CV Optimization</a></li>
              <li><a href="#services" className="footer-link">1-on-1 Interview Preparation</a></li>
              <li><a href="#services" className="footer-link">Career Direction Counselling</a></li>
              <li><a href="#services" className="footer-link">Strategic Job Search Execution</a></li>
              <li><a href="#services" className="footer-link">LinkedIn Recruiter Positioning</a></li>
              <li><a href="#services" className="footer-link">Skill Gap Analysis & Roadmap</a></li>
            </ul>
          </div>

          {/* Location & Notice */}
          <div>
            <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#FFFFFF', marginBottom: '1.2rem' }}>
              Bangalore Office
            </h4>
            <p style={{ fontSize: '0.85rem', color: '#94A3B8', lineHeight: 1.6, marginBottom: '1rem' }}>
              📍 <strong>Address:</strong> {brandDetails.address}
            </p>
            <div style={{
              padding: '0.8rem',
              borderRadius: '10px',
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              fontSize: '0.78rem',
              color: '#CBD5E1'
            }}>
              ✓ Call / WhatsApp: <strong>{brandDetails.phone}</strong> <br />
              ✓ Bringing Talent to Global Opportunities
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          marginTop: '3.5rem',
          paddingTop: '1.8rem',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          fontSize: '0.85rem',
          color: '#94A3B8'
        }}>
          <div>
            © {new Date().getFullYear()} Global Careers Consultancy. All rights reserved.
          </div>
          <div>
            {brandDetails.address}
          </div>
        </div>

      </div>

      <style>{`
        .footer-link {
          color: #94A3B8;
          text-decoration: none;
          font-size: 0.9rem;
          transition: color 0.2s ease;
        }
        .footer-link:hover {
          color: #60A5FA;
        }
      `}</style>
    </footer>
  );
}
