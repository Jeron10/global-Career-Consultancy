import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageSquare } from 'lucide-react';
import { brandDetails } from '../data/consultancyData';

export default function Navbar({ onOpenModal }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        backgroundColor: '#FFFFFF',
        borderBottom: scrolled ? '1px solid #E2E8F0' : '1px solid #F1F5F9',
        boxShadow: scrolled ? '0 4px 20px rgba(15, 23, 42, 0.05)' : 'none',
        transition: 'all 0.25s ease',
        padding: '0.8rem 0'
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        
        {/* Brand Logo */}
        <a href="#" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
          <img 
            src="/assets/logo.png" 
            alt="Global Career Consultancy Logo" 
            style={{ 
              height: '42px', 
              width: 'auto',
              display: 'block',
              objectFit: 'contain'
            }} 
          />
          <div>
            <div style={{ 
              fontSize: '1.15rem', 
              fontWeight: 800, 
              color: '#0B1B3D', 
              letterSpacing: '0.02em',
              lineHeight: 1.1 
            }}>
              GLOBAL <span style={{ color: '#2563EB' }}>CAREER</span>
            </div>
            <div style={{ 
              fontSize: '0.62rem', 
              fontWeight: 700, 
              color: '#64748B', 
              letterSpacing: '0.14em',
              textTransform: 'uppercase' 
            }}>
              CONSULTANCY
            </div>
          </div>
        </a>

        {/* Center Nav Links */}
        <nav style={{ display: 'none', gap: '2rem', alignItems: 'center' }} className="desktop-nav">
          <a href="#pain-points" className="nav-link">Challenges</a>
          <a href="#journey" className="nav-link">Our Process</a>
          <a href="#services" className="nav-link">Services</a>
          <a href="#strategy" className="nav-link">Our Strategy</a>
          <a href="#who-we-help" className="nav-link">Who We Help</a>
          <a href="#results" className="nav-link">Results</a>
        </nav>

        {/* Right Action Buttons */}
        <div style={{ display: 'none', alignItems: 'center', gap: '0.8rem' }} className="desktop-cta">
          
          {/* WhatsApp Action */}
          <a 
            href={brandDetails.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.6rem 1rem',
              borderRadius: '9999px',
              backgroundColor: '#25D366',
              color: '#FFFFFF',
              textDecoration: 'none',
              fontWeight: 700,
              fontSize: '0.85rem'
            }}
          >
            <MessageSquare size={16} fill="#FFFFFF" color="#25D366" />
            <span>WhatsApp</span>
          </a>

          {/* Expert Call CTA */}
          <button 
            className="btn btn-navy" 
            onClick={() => onOpenModal("Navbar: Talk to an Expert")}
            style={{ padding: '0.65rem 1.4rem', fontSize: '0.88rem' }}
          >
            <Phone size={15} />
            <span>Talk to an Expert</span>
          </button>
        </div>

        {/* Mobile Toggle Button */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{
            background: 'none',
            border: 'none',
            color: '#0B1B3D',
            cursor: 'pointer',
            padding: '0.4rem',
            display: 'flex',
            alignItems: 'center'
          }}
          className="mobile-toggle"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          background: '#FFFFFF',
          borderBottom: '1px solid #E2E8F0',
          boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem'
        }}>
          <a href="#pain-points" onClick={() => setMobileMenuOpen(false)} className="mobile-link">Challenges</a>
          <a href="#journey" onClick={() => setMobileMenuOpen(false)} className="mobile-link">Our Process</a>
          <a href="#services" onClick={() => setMobileMenuOpen(false)} className="mobile-link">Services</a>
          <a href="#strategy" onClick={() => setMobileMenuOpen(false)} className="mobile-link">Our Strategy</a>
          <a href="#who-we-help" onClick={() => setMobileMenuOpen(false)} className="mobile-link">Who We Help</a>
          <a href="#results" onClick={() => setMobileMenuOpen(false)} className="mobile-link">Results</a>
          
          <a 
            href={brandDetails.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.6rem',
              padding: '0.8rem',
              borderRadius: '9999px',
              backgroundColor: '#25D366',
              color: '#FFFFFF',
              textDecoration: 'none',
              fontWeight: 700,
              fontSize: '0.95rem'
            }}
          >
            <MessageSquare size={18} fill="#FFFFFF" color="#25D366" />
            <span>WhatsApp Us (+91 78998 44598)</span>
          </a>

          <button 
            className="btn btn-navy" 
            onClick={() => { setMobileMenuOpen(false); onOpenModal(); }}
            style={{ width: '100%' }}
          >
            <Phone size={16} />
            <span>Talk to an Expert</span>
          </button>
        </div>
      )}

      <style>{`
        .nav-link {
          color: #475569;
          text-decoration: none;
          font-size: 0.9rem;
          font-weight: 600;
          transition: color 0.2s ease;
        }
        .nav-link:hover {
          color: #0B1B3D;
        }
        .mobile-link {
          color: #0F172A;
          text-decoration: none;
          font-size: 1rem;
          font-weight: 600;
          padding: 0.4rem 0;
        }
        @media (min-width: 992px) {
          .desktop-nav { display: flex !important; }
          .desktop-cta { display: flex !important; }
          .mobile-toggle { display: none !important; }
        }
      `}</style>
    </header>
  );
}
