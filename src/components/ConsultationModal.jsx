import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, Phone, Mail, User, Sparkles, Clock, Calendar } from 'lucide-react';
import { brandDetails } from '../data/consultancyData';

export default function ConsultationModal({ isOpen, onClose, initialTopic = "" }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    experienceLevel: 'Fresh Graduate',
    primaryChallenge: 'Resumes / No Callback Calls',
    notes: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialTopic) {
      setFormData(prev => ({ ...prev, notes: `Interested in: ${initialTopic}` }));
    }
  }, [initialTopic]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 700);
  };

  const resetForm = () => {
    setSubmitted(false);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      experienceLevel: 'Fresh Graduate',
      primaryChallenge: 'Resumes / No Callback Calls',
      notes: ''
    });
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 1000,
      backgroundColor: 'rgba(15, 23, 42, 0.6)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1.2rem'
    }}>
      <div 
        style={{
          maxWidth: '540px',
          width: '100%',
          padding: '2.4rem',
          backgroundColor: '#FFFFFF',
          borderRadius: '24px',
          boxShadow: '0 25px 60px rgba(11, 27, 61, 0.2)',
          position: 'relative',
          maxHeight: '90vh',
          overflowY: 'auto'
        }}
      >
        {/* Close Button */}
        <button 
          onClick={resetForm}
          style={{
            position: 'absolute',
            top: '18px',
            right: '18px',
            background: 'none',
            border: 'none',
            color: '#64748B',
            cursor: 'pointer',
            padding: '0.4rem',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
          aria-label="Close Modal"
        >
          <X size={22} />
        </button>

        {!submitted ? (
          <div>
            <div style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
              <img 
                src="/assets/logo.png" 
                alt="Global Careers Consultancy Logo" 
                style={{ height: '48px', width: 'auto', objectFit: 'contain' }} 
              />
            </div>

            <div className="badge-pill" style={{ marginBottom: '0.9rem' }}>
              <Sparkles size={14} />
              <span>1-on-1 Career Consultation</span>
            </div>

            <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0B1B3D', marginBottom: '0.4rem' }}>
              Book Your Career Session
            </h2>

            <p style={{ fontSize: '0.92rem', color: '#64748B', marginBottom: '1.8rem' }}>
              Speak directly with our guidance team at <strong style={{ color: '#0B1B3D' }}>{brandDetails.phone}</strong> to evaluate your profile.
            </p>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
              
              {/* Full Name */}
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#334155', marginBottom: '0.35rem' }}>
                  Full Name *
                </label>
                <div style={{ position: 'relative' }}>
                  <User size={18} color="#94A3B8" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
                  <input 
                    type="text" 
                    required 
                    placeholder="e.g. Rahul Sharma"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    style={inputStyle}
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#334155', marginBottom: '0.35rem' }}>
                  Phone / WhatsApp Number *
                </label>
                <div style={{ position: 'relative' }}>
                  <Phone size={18} color="#94A3B8" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
                  <input 
                    type="tel" 
                    required 
                    placeholder="+91 78998 44598"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    style={inputStyle}
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#334155', marginBottom: '0.35rem' }}>
                  Email Address *
                </label>
                <div style={{ position: 'relative' }}>
                  <Mail size={18} color="#94A3B8" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
                  <input 
                    type="email" 
                    required 
                    placeholder="rahul@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    style={inputStyle}
                  />
                </div>
              </div>

              {/* Grid Selectors */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="form-grid">
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#334155', marginBottom: '0.35rem' }}>
                    Current Experience
                  </label>
                  <select 
                    value={formData.experienceLevel}
                    onChange={(e) => setFormData({ ...formData, experienceLevel: e.target.value })}
                    style={inputStyle}
                  >
                    <option value="Fresh Graduate">Fresh Graduate</option>
                    <option value="1-3 Years Experience">1-3 Years Exp</option>
                    <option value="3-7 Years Experience">3-7 Years Exp</option>
                    <option value="7+ Years Experience">7+ Years Exp</option>
                    <option value="Unemployed / Career Gap">Unemployed / Gap</option>
                    <option value="Career Transition">Career Switcher</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#334155', marginBottom: '0.35rem' }}>
                    Primary Challenge
                  </label>
                  <select 
                    value={formData.primaryChallenge}
                    onChange={(e) => setFormData({ ...formData, primaryChallenge: e.target.value })}
                    style={inputStyle}
                  >
                    <option value="Resumes / No Callback Calls">No Interview Calls</option>
                    <option value="Failing Final Interviews">Failing Interviews</option>
                    <option value="Confused Career Path">Confused Direction</option>
                    <option value="Career Switch / Transition">Career Switch</option>
                    <option value="Salary Negotiation & Growth">Salary Growth</option>
                  </select>
                </div>
              </div>

              {/* Notes */}
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#334155', marginBottom: '0.35rem' }}>
                  Additional Notes (Optional)
                </label>
                <textarea 
                  rows={3}
                  placeholder="Tell us briefly about your current situation..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  style={{ ...inputStyle, paddingLeft: '0.9rem', resize: 'vertical' }}
                />
              </div>

              {/* Submit */}
              <button 
                type="submit" 
                className="btn btn-navy"
                disabled={loading}
                style={{ width: '100%', padding: '0.95rem', fontSize: '1rem', marginTop: '0.4rem' }}
              >
                {loading ? 'Scheduling...' : 'Schedule My Consultation'}
              </button>

              <div style={{ fontSize: '0.78rem', color: '#64748B', textAlign: 'center' }}>
                🔒 Privacy guaranteed. Our team will reach out within 24 business hours.
              </div>

            </form>
          </div>
        ) : (
          /* Success State */
          <div style={{ textAlign: 'center', padding: '1rem 0' }}>
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              backgroundColor: '#EFF6FF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.2rem auto',
              color: '#2563EB'
            }}>
              <CheckCircle2 size={36} />
            </div>

            <h3 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0B1B3D', marginBottom: '0.6rem' }}>
              Consultation Requested!
            </h3>

            <p style={{ fontSize: '0.98rem', color: '#475569', marginBottom: '1.6rem', lineHeight: 1.6 }}>
              Thank you, <strong style={{ color: '#0B1B3D' }}>{formData.fullName}</strong>. Our senior consultant will contact you at <strong style={{ color: '#2563EB' }}>{formData.phone}</strong> shortly.
            </p>

            <button className="btn btn-navy" onClick={resetForm} style={{ width: '100%' }}>
              Done
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

const inputStyle = {
  width: '100%',
  padding: '0.75rem 0.9rem 0.75rem 2.6rem',
  borderRadius: '10px',
  backgroundColor: '#F8FAFC',
  border: '1px solid #E2E8F0',
  color: '#0F172A',
  fontFamily: 'var(--font-body)',
  fontSize: '0.92rem',
  outline: 'none'
};
