import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';

export default function WhatsAppButton() {
  const phoneNumber = "6281560390390"; // Ganti dengan nomor WhatsApp Anda
  const message = "Halo, saya ingin bertanya tentang layanan di Keina Lash Studio";

  const handleClick = () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <>
      <style>{`
        .whatsapp-float {
          position: fixed;
          bottom: 28px;
          right: 28px;
          z-index: 999;
          background: #25D366;
          color: white;
          width: 60px;
          height: 60px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 6px 30px rgba(37, 211, 102, 0.4);
          cursor: pointer;
          transition: all 0.3s ease;
          border: none;
          text-decoration: none;
        }
        
        .whatsapp-float:hover {
          transform: scale(1.1);
          box-shadow: 0 8px 40px rgba(37, 211, 102, 0.5);
        }
        
        .whatsapp-float svg {
          font-size: 32px;
        }
        
        /* Tooltip */
        .whatsapp-tooltip {
          position: fixed;
          bottom: 95px;
          right: 28px;
          z-index: 998;
          background: #1a1510;
          color: white;
          padding: 0.6rem 1.2rem;
          border-radius: 8px;
          font-size: 0.8rem;
          font-weight: 500;
          opacity: 0;
          transform: translateY(10px);
          transition: all 0.3s ease;
          pointer-events: none;
          white-space: nowrap;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.15);
        }
        
        .whatsapp-tooltip::after {
          content: '';
          position: absolute;
          bottom: -6px;
          right: 24px;
          width: 12px;
          height: 12px;
          background: #1a1510;
          transform: rotate(45deg);
        }
        
        .whatsapp-tooltip.show {
          opacity: 1;
          transform: translateY(0);
        }
        
        /* Pulse Animation */
        .whatsapp-pulse {
          position: absolute;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background: #25D366;
          opacity: 0.3;
          animation: pulse 2s ease-in-out infinite;
        }
        
        @keyframes pulse {
          0% {
            transform: scale(1);
            opacity: 0.3;
          }
          50% {
            transform: scale(1.3);
            opacity: 0;
          }
          100% {
            transform: scale(1.3);
            opacity: 0;
          }
        }
        
        @media (max-width: 768px) {
          .whatsapp-float {
            width: 54px;
            height: 54px;
            bottom: 20px;
            right: 20px;
          }
          .whatsapp-float svg {
            font-size: 28px;
          }
          .whatsapp-tooltip {
            right: 20px;
            bottom: 80px;
            font-size: 0.7rem;
            padding: 0.4rem 1rem;
          }
        }
        
        @media (max-width: 480px) {
          .whatsapp-float {
            width: 48px;
            height: 48px;
            bottom: 16px;
            right: 16px;
          }
          .whatsapp-float svg {
            font-size: 24px;
          }
          .whatsapp-tooltip {
            right: 16px;
            bottom: 72px;
            font-size: 0.65rem;
            padding: 0.3rem 0.8rem;
          }
        }
      `}</style>


      {/* WhatsApp Button */}
      <button 
        className="whatsapp-float" 
        onClick={handleClick}
        aria-label="Chat on WhatsApp"
      >
        <span className="whatsapp-pulse"></span>
        <FontAwesomeIcon icon={faWhatsapp} />
      </button>
    </>
  );
}