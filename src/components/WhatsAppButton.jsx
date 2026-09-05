import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';

export default function WhatsAppButton() {
  const phoneNumber = "6285866646829"; // Nomor WhatsApp: 085866646829
  const message = "Halo Keina Lash Studio, saya ingin bertanya tentang layanan yang tersedia. Terima kasih.";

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
          position: relative;
          z-index: 2;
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
          z-index: 1;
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