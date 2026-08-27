import React from 'react';
import { MessageSquare } from 'lucide-react';
import { brandDetails } from '../data/consultancyData';

export default function WhatsAppWidget() {
  return (
    <a
      href={brandDetails.whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        zIndex: 999,
        backgroundColor: '#25D366',
        color: '#FFFFFF',
        borderRadius: '50px',
        padding: '0.75rem 1.3rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        boxShadow: '0 10px 25px rgba(37, 211, 102, 0.4)',
        textDecoration: 'none',
        fontWeight: 700,
        fontSize: '0.88rem',
        transition: 'all 0.3s ease'
      }}
      className="whatsapp-widget-btn"
      aria-label="Chat on WhatsApp"
    >
      <MessageSquare size={20} fill="#FFFFFF" color="#25D366" />
      <span className="whatsapp-text">Chat on WhatsApp</span>

      <style>{`
        .whatsapp-widget-btn:hover {
          transform: translateY(-3px) scale(1.03);
          box-shadow: 0 14px 30px rgba(37, 211, 102, 0.5);
        }
        @media (max-width: 480px) {
          .whatsapp-text {
            display: none !important;
          }
          .whatsapp-widget-btn {
            padding: 0.8rem !important;
            border-radius: 50% !important;
          }
        }
      `}</style>
    </a>
  );
}
