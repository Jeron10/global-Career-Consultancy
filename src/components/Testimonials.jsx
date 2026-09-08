import React, { useState, useEffect, useRef } from 'react';
import { Quote, Star, CheckCircle, ChevronLeft, ChevronRight, Sparkles, MapPin, Pause, Play, Award } from 'lucide-react';
import { testimonials } from '../data/consultancyData';

export default function Testimonials({ onOpenModal }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [cardsPerPage, setCardsPerPage] = useState(3);
  const autoPlayRef = useRef(null);

  const categories = [
    { label: 'All Stories', value: 'All' },
    { label: 'Tech & Data', value: 'Tech & Data' },
    { label: 'Career Switchers', value: 'Career Switchers' },
    { label: 'Corporate & Exec', value: 'Corporate' },
    { label: 'Study Abroad', value: 'Study Abroad' },
    { label: 'Freshers', value: 'Freshers' },
    { label: 'Gulf & Overseas', value: 'Abroad & Overseas' }
  ];

  // Filter items
  const filteredTestimonials = selectedCategory === 'All'
    ? testimonials
    : testimonials.filter(t => t.category === selectedCategory);

  // Responsive cards per page
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setCardsPerPage(1);
      } else if (window.innerWidth < 1024) {
        setCardsPerPage(2);
      } else {
        setCardsPerPage(3);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const totalPages = Math.max(1, Math.ceil(filteredTestimonials.length / cardsPerPage));

  // Reset page when category changes
  const handleCategoryChange = (catValue) => {
    setSelectedCategory(catValue);
    setCurrentPage(0);
  };

  const handleNext = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages);
  };

  const handlePrev = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  // Auto-play interval
  useEffect(() => {
    if (isPlaying && totalPages > 1) {
      autoPlayRef.current = setInterval(() => {
        setCurrentPage((prev) => (prev + 1) % totalPages);
      }, 5500);
    }
    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [isPlaying, totalPages, currentPage]);

  // Items for current page slide
  const startIndex = currentPage * cardsPerPage;
  const currentItems = filteredTestimonials.slice(startIndex, startIndex + cardsPerPage);

  return (
    <section id="results" className="section-padding" style={{ backgroundColor: '#F8FAFC', position: 'relative', overflow: 'hidden' }}>
      
      {/* Background Accent Decorative Elements */}
      <div style={{
        position: 'absolute',
        top: '-10%',
        left: '-5%',
        width: '400px',
        height: '400px',
        background: 'radial-gradient(circle, rgba(37, 99, 235, 0.05) 0%, rgba(255, 255, 255, 0) 70%)',
        pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '-10%',
        right: '-5%',
        width: '500px',
        height: '500px',
        background: 'radial-gradient(circle, rgba(243, 154, 26, 0.06) 0%, rgba(255, 255, 255, 0) 70%)',
        pointerEvents: 'none'
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 2.5rem auto' }}>
          <div className="badge-pill" style={{ marginBottom: '1rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            <Sparkles size={14} color="#F39A1A" />
            <span>Verified Track Record ({testimonials.length}+ Success Stories)</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2.1rem, 4vw, 2.9rem)', fontWeight: 800, color: '#0B1B3D', marginBottom: '1rem', lineHeight: 1.2 }}>
            Real Client <span style={{ color: '#F39A1A' }}>Transformations</span> & Feedback
          </h2>
          <p style={{ fontSize: '1.08rem', color: '#475569', lineHeight: 1.6 }}>
            Explore verified reviews from candidates who transformed their career trajectories, secured high-paying offers, and successfully switched industries.
          </p>
        </div>

        {/* Category Filter Navigation */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '0.6rem',
          marginBottom: '2.5rem'
        }}>
          {categories.map((cat) => {
            const count = cat.value === 'All' 
              ? testimonials.length 
              : testimonials.filter(t => t.category === cat.value).length;
            const isActive = selectedCategory === cat.value;

            return (
              <button
                key={cat.value}
                onClick={() => handleCategoryChange(cat.value)}
                style={{
                  padding: '0.55rem 1.2rem',
                  borderRadius: '9999px',
                  fontSize: '0.88rem',
                  fontWeight: isActive ? 700 : 500,
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                  border: isActive ? '1px solid #2563EB' : '1px solid #E2E8F0',
                  backgroundColor: isActive ? '#2563EB' : '#FFFFFF',
                  color: isActive ? '#FFFFFF' : '#475569',
                  boxShadow: isActive ? '0 4px 14px rgba(37, 99, 235, 0.25)' : '0 2px 4px rgba(0,0,0,0.02)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem'
                }}
              >
                <span>{cat.label}</span>
                <span style={{
                  fontSize: '0.75rem',
                  padding: '0.15rem 0.45rem',
                  borderRadius: '9999px',
                  backgroundColor: isActive ? 'rgba(255, 255, 255, 0.25)' : '#F1F5F9',
                  color: isActive ? '#FFFFFF' : '#64748B',
                  fontWeight: 700
                }}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Top Controls Bar: Carousel Status & Arrows */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1.5rem',
          padding: '0.8rem 1.2rem',
          backgroundColor: '#FFFFFF',
          borderRadius: '16px',
          border: '1px solid #E2E8F0',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.03)'
        }}>
          {/* Status & Page Counter */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ fontSize: '0.88rem', fontWeight: 700, color: '#0B1B3D', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Award size={18} color="#F39A1A" />
              Showing page {currentPage + 1} of {totalPages}
            </span>
            <span style={{ fontSize: '0.82rem', color: '#64748B' }}>
              ({filteredTestimonials.length} stories available)
            </span>
          </div>

          {/* Slider Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {/* Auto Play Toggle */}
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              title={isPlaying ? "Pause Slideshow" : "Play Slideshow"}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                padding: '0.45rem 0.85rem',
                borderRadius: '10px',
                border: '1px solid #E2E8F0',
                backgroundColor: isPlaying ? '#EFF6FF' : '#F8FAFC',
                color: isPlaying ? '#2563EB' : '#64748B',
                fontSize: '0.8rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              {isPlaying ? <Pause size={14} /> : <Play size={14} />}
              <span className="hide-mobile">{isPlaying ? 'Auto-sliding' : 'Paused'}</span>
            </button>

            {/* Prev Arrow */}
            <button
              onClick={handlePrev}
              disabled={totalPages <= 1}
              aria-label="Previous Page"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                border: '1px solid #CBD5E1',
                backgroundColor: totalPages <= 1 ? '#F1F5F9' : '#FFFFFF',
                color: totalPages <= 1 ? '#94A3B8' : '#0B1B3D',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: totalPages <= 1 ? 'not-allowed' : 'pointer',
                transition: 'all 0.2s ease',
                boxShadow: totalPages > 1 ? '0 2px 6px rgba(0,0,0,0.06)' : 'none'
              }}
            >
              <ChevronLeft size={20} />
            </button>

            {/* Next Arrow */}
            <button
              onClick={handleNext}
              disabled={totalPages <= 1}
              aria-label="Next Page"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                border: '1px solid #2563EB',
                backgroundColor: totalPages <= 1 ? '#F1F5F9' : '#2563EB',
                color: totalPages <= 1 ? '#94A3B8' : '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: totalPages <= 1 ? 'not-allowed' : 'pointer',
                transition: 'all 0.2s ease',
                boxShadow: totalPages > 1 ? '0 4px 12px rgba(37, 99, 235, 0.3)' : 'none'
              }}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Carousel Slide Cards Grid */}
        <div 
          onMouseEnter={() => setIsPlaying(false)}
          onMouseLeave={() => setIsPlaying(true)}
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${cardsPerPage}, 1fr)`,
            gap: '1.5rem',
            minHeight: '340px',
            transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
          }}
        >
          {currentItems.map((t) => (
            <div
              key={t.id}
              className="clean-card"
              style={{
                padding: '2rem 1.8rem',
                borderRadius: '24px',
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 10px 30px rgba(11, 27, 61, 0.05)',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                position: 'relative'
              }}
            >
              <div>
                {/* Header Row: Metric Badge & Category */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem' }}>
                  <span style={{
                    fontSize: '0.78rem',
                    fontWeight: 800,
                    padding: '0.35rem 0.85rem',
                    borderRadius: '9999px',
                    backgroundColor: '#EFF6FF',
                    color: '#2563EB',
                    border: '1px solid #DBEAFE',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.3rem'
                  }}>
                    <Sparkles size={12} />
                    {t.metric}
                  </span>

                  <div style={{ display: 'flex', gap: '2px' }}>
                    {[...Array(t.stars || 5)].map((_, i) => (
                      <Star key={i} size={14} fill="#F39A1A" color="#F39A1A" />
                    ))}
                  </div>
                </div>

                {/* Quote Icon */}
                <Quote size={28} color="#2563EB" opacity={0.25} style={{ marginBottom: '0.6rem' }} />

                {/* Quote Text */}
                <p style={{
                  fontSize: '0.96rem',
                  color: '#334155',
                  lineHeight: 1.65,
                  marginBottom: '1.5rem',
                  fontStyle: 'normal'
                }}>
                  "{t.quote}"
                </p>
              </div>

              {/* Author Footer Info */}
              <div style={{
                borderTop: '1px dashed #E2E8F0',
                paddingTop: '1.2rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.9rem'
              }}>
                {/* Avatar Initials Badge */}
                <div style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '50%',
                  backgroundColor: t.avatarColor || '#2563EB',
                  color: '#FFFFFF',
                  fontWeight: 800,
                  fontSize: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
                }}>
                  {t.avatarInitials || t.author.substring(0, 2).toUpperCase()}
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <span style={{ fontSize: '1rem', fontWeight: 800, color: '#0B1B3D', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {t.author}
                    </span>
                    {t.verified && (
                      <CheckCircle size={15} color="#2563EB" title="Verified Client" />
                    )}
                  </div>

                  <div style={{ fontSize: '0.82rem', color: '#64748B', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {t.role}
                  </div>

                  <div style={{ fontSize: '0.76rem', color: '#94A3B8', display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.15rem' }}>
                    <MapPin size={11} />
                    <span>{t.location}</span>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Carousel Pagination Dots */}
        {totalPages > 1 && (
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '0.5rem',
            marginTop: '2.5rem'
          }}>
            {[...Array(totalPages)].map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentPage(idx)}
                aria-label={`Go to slide page ${idx + 1}`}
                style={{
                  width: currentPage === idx ? '28px' : '10px',
                  height: '10px',
                  borderRadius: '9999px',
                  backgroundColor: currentPage === idx ? '#2563EB' : '#CBD5E1',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                }}
              />
            ))}
          </div>
        )}

        {/* Bottom CTA Banner */}
        <div style={{
          marginTop: '4rem',
          padding: '2.2rem 2.5rem',
          borderRadius: '24px',
          background: 'linear-gradient(135deg, #0B1B3D 0%, #1E3A8A 100%)',
          color: '#FFFFFF',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1.5rem',
          textAlign: 'center',
          boxShadow: '0 20px 40px rgba(11, 27, 61, 0.15)'
        }} className="cta-banner">
          <div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '0.4rem' }}>
              Ready to Be Our Next Career Success Story?
            </h3>
            <p style={{ fontSize: '0.98rem', color: '#93C5FD', maxWidth: '600px' }}>
              Book a 1-on-1 diagnostic consultation with our senior consultants in HSR Layout, Bangalore or online.
            </p>
          </div>
          <button
            onClick={onOpenModal}
            className="btn-primary"
            style={{
              backgroundColor: '#F39A1A',
              color: '#0B1B3D',
              fontWeight: 800,
              padding: '0.85rem 2rem',
              borderRadius: '9999px',
              border: 'none',
              cursor: 'pointer',
              fontSize: '1rem',
              boxShadow: '0 4px 15px rgba(243, 154, 26, 0.4)',
              whiteSpace: 'nowrap'
            }}
          >
            Get Free Career Guidance
          </button>
        </div>

      </div>

      <style>{`
        @media (min-width: 768px) {
          .cta-banner {
            flex-direction: row !important;
            text-align: left !important;
          }
        }
        @media (max-width: 640px) {
          .hide-mobile {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}
