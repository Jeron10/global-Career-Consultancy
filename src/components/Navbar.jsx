import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageSquare, Share2 } from 'lucide-react';
import { brandDetails } from '../data/consultancyData';

export default function Navbar({ onOpenModal, onOpenJobsModal }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleShare = async () => {
    const shareData = {
      title: 'Global Careers Consultancy',
      text: 'Check out Global Careers Consultancy for personalized career guidance, resume optimization, and job search strategies!',
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        // User cancelled or share failed silently
      }
    } else {
      try {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      } catch (err) {
        // Fallback prompt
        window.prompt('Copy website link:', window.location.href);
      }
    }
  };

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
            alt="Global Careers Consultancy Logo" 
            style={{ 
              height: '44px', 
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
              lineHeight: 1.1,
              whiteSpace: 'nowrap'
            }}>
              GLOBAL <span style={{ color: '#F39A1A' }}>CAREERS</span>
            </div>
            <div style={{ 
              fontSize: '0.62rem', 
              fontWeight: 700, 
              color: '#64748B', 
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap'
            }}>
              CONSULTANCY
            </div>
          </div>
        </a>

        {/* Center Nav Links */}
        <nav style={{ display: 'none', gap: '1.6rem', alignItems: 'center' }} className="desktop-nav">
          <a href="#pain-points" className="nav-link">Challenges</a>
          <a href="#journey" className="nav-link">Our Process</a>
          <a href="#services" className="nav-link">Services</a>
          
          {/* Latest Vacancies Link */}
          <button 
            onClick={onOpenJobsModal}
            className="nav-link nav-jobs-btn"
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              color: '#D97706',
              fontWeight: 700
            }}
          >
            <span>Latest Vacancies</span>
            <span style={{
              backgroundColor: '#FFFBEB',
              color: '#D97706',
              fontSize: '0.65rem',
              fontWeight: 800,
              padding: '0.1rem 0.45rem',
              borderRadius: '9999px',
              border: '1px solid #FDE68A'
            }}>
              NEW
            </span>
          </button>

          <a href="#strategy" className="nav-link">Our Strategy</a>
          <a href="#who-we-help" className="nav-link">Who We Help</a>
          <a href="#results" className="nav-link">Results</a>
        </nav>

        {/* Right Action Buttons */}
        <div style={{ display: 'none', alignItems: 'center', gap: '0.8rem' }} className="desktop-cta">
          {/* Share Site Button */}
          <button 
            onClick={handleShare}
            style={{
              padding: '0.6rem 1rem',
              fontSize: '0.88rem',
              fontWeight: 700,
              color: '#0B1B3D',
              backgroundColor: '#F1F5F9',
              border: '1px solid #CBD5E1',
              borderRadius: '12px',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              transition: 'all 0.2s ease'
            }}
            title="Share website with logo preview"
          >
            <Share2 size={15} color="#0B1B3D" />
            <span>{copied ? 'Link Copied!' : 'Share'}</span>
          </button>

          {/* Expert Call CTA */}
          <button 
            className="btn btn-navy" 
            onClick={() => onOpenModal("Navbar: Talk to an Expert")}
            style={{ padding: '0.65rem 1.4rem', fontSize: '0.88rem', whiteSpace: 'nowrap' }}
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
          <button 
            onClick={() => { setMobileMenuOpen(false); onOpenJobsModal(); }}
            className="mobile-link"
            style={{
              textAlign: 'left',
              background: '#FFFBEB',
              border: '1px solid #FDE68A',
              borderRadius: '10px',
              padding: '0.7rem 1rem',
              color: '#D97706',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              cursor: 'pointer'
            }}
          >
            <span>🔥 Latest Vacancies & Openings</span>
            <span style={{ fontSize: '0.7rem', backgroundColor: '#F39A1A', color: '#FFF', padding: '0.1rem 0.4rem', borderRadius: '4px' }}>VIEW</span>
          </button>

          <a href="#pain-points" onClick={() => setMobileMenuOpen(false)} className="mobile-link">Challenges</a>
          <a href="#journey" onClick={() => setMobileMenuOpen(false)} className="mobile-link">Our Process</a>
          <a href="#services" onClick={() => setMobileMenuOpen(false)} className="mobile-link">Services</a>
          <a href="#strategy" onClick={() => setMobileMenuOpen(false)} className="mobile-link">Our Strategy</a>
          <a href="#who-we-help" onClick={() => setMobileMenuOpen(false)} className="mobile-link">Who We Help</a>
          <a href="#results" onClick={() => setMobileMenuOpen(false)} className="mobile-link">Results</a>

          <button
            onClick={() => { setMobileMenuOpen(false); handleShare(); }}
            style={{
              padding: '0.75rem 1rem',
              borderRadius: '12px',
              border: '1px solid #CBD5E1',
              backgroundColor: '#F8FAFC',
              color: '#0B1B3D',
              fontWeight: 700,
              fontSize: '0.9rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              cursor: 'pointer'
            }}
          >
            <Share2 size={16} />
            <span>{copied ? 'Link Copied to Clipboard!' : 'Share Website'}</span>
          </button>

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
          font-size: 0.88rem;
          font-weight: 600;
          white-space: nowrap;
          display: inline-flex;
          align-items: center;
          line-height: 1;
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
