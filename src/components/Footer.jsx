import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronRight, faChevronDown, faPhoneAlt, faEnvelope, faMapPin, faPaperPlane, faCut, faEye, faPaintBrush, faWind, faTooth } from '@fortawesome/free-solid-svg-icons';
import { faInstagram, faTiktok, faWhatsapp } from '@fortawesome/free-brands-svg-icons';

export default function Footer() {
  const [isTreatmentOpen, setIsTreatmentOpen] = useState(false);
  const [isMobileTreatmentOpen, setIsMobileTreatmentOpen] = useState(false);

  const handleWhatsAppClick = () => {
    const phoneNumber = "6285866646829";
    const message = "Halo Keina Lash Studio, saya ingin bertanya tentang layanan yang tersedia. Terima kasih.";
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const treatmentLinks = [
    { name: 'Hair Treatment', path: '/treatment/hair', icon: faCut },
    { name: 'Eyelash Treatment', path: '/treatment/eyelash', icon: faEye },
    { name: 'Nails Treatment', path: '/treatment/nails', icon: faPaintBrush },
    { name: 'Waxing Treatment', path: '/treatment/waxing', icon: faWind },
    { name: 'Dental Treatment', path: '/treatment/dental', icon: faTooth },
  ];

  return (
    <>
      <style>{`
        .footer-icon {
          transition: transform 0.2s, color 0.2s, background 0.2s;
        }
        .footer-icon:hover {
          transform: translateY(-2px);
          color: #ffffff;
          background: #8b5cf6 !important;
        }
        .brand-font {
          font-family: 'Montserrat', sans-serif;
          font-weight: 700;
          letter-spacing: -0.02em;
        }
        .footer-heading {
          font-size: 0.875rem;
          font-weight: 600;
          color: #ffffff;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .footer-heading-line {
          width: 1.5rem;
          height: 0.125rem;
          background: linear-gradient(135deg, #a78bfa, #c4b5fd);
          display: inline-block;
        }
        .footer-link {
          color: #e9d5ff;
          transition: color 0.2s;
        }
        .footer-link:hover {
          color: #ffffff;
        }
        .footer-text {
          color: #e9d5ff;
        }
        
        /* Treatment Dropdown */
        .treatment-dropdown-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #e9d5ff;
          transition: color 0.2s;
          cursor: pointer;
          background: none;
          border: none;
          font-size: 0.875rem;
          font-weight: 500;
          padding: 0;
        }
        .treatment-dropdown-btn:hover {
          color: #ffffff;
        }
        .treatment-dropdown-btn .chevron {
          transition: transform 0.3s ease;
          font-size: 0.7rem;
        }
        .treatment-dropdown-btn .chevron.rotated {
          transform: rotate(180deg);
        }
        .treatment-submenu {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.3s ease-in-out;
        }
        .treatment-submenu.open {
          max-height: 300px;
        }
        .treatment-submenu-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #c4b5fd;
          transition: all 0.2s;
          font-size: 0.813rem;
          padding: 0.3rem 0;
        }
        .treatment-submenu-item:hover {
          color: #ffffff;
          padding-left: 0.5rem;
        }
        .treatment-submenu-item svg {
          font-size: 0.7rem;
          width: 14px;
        }
        
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
          }
          .footer-brand {
            grid-column: 1 / -1;
            text-align: center;
          }
          .footer-social {
            justify-content: center;
          }
          .footer-bottom {
            flex-direction: column;
            text-align: center;
            gap: 1rem;
          }
        }
        @media (max-width: 480px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
          .footer-brand {
            grid-column: auto;
          }
        }
      `}</style>

      <footer className="bg-gradient-to-br from-[#4c1d95] via-[#5b21b6] to-[#6d28d9] border-t border-[#7c3aed]/30 shadow-inner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
          <div className="footer-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
            
            {/* brand */}
            <div className="footer-brand md:col-span-1">
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <div className="flex items-center gap-2">
                  <span className="brand-font text-2xl md:text-3xl text-white">Keina Lash</span>
                  <span className="hidden sm:inline-block h-6 w-1 bg-gradient-to-b from-[#a78bfa] to-[#c4b5fd] mx-1 rounded-full"></span>
                  <span className="hidden sm:inline-block text-xs uppercase tracking-[0.25em] text-[#c4b5fd] font-light">studio</span>
                </div>
              </div>
              <p className="text-sm footer-text mt-3 leading-relaxed max-w-xs mx-auto lg:mx-0">
                Where health & beauty meet. <br /> 
                Elevate your self-care ritual.
              </p>
              <div className="footer-social flex gap-3 mt-5 justify-center lg:justify-start">
                <a 
                  href="https://www.instagram.com/keina.lash.studio/" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-icon text-white bg-[#7c3aed]/50 p-2.5 rounded-full shadow-sm hover:shadow-md transition border border-white/20"
                  aria-label="Instagram"
                >
                  <FontAwesomeIcon icon={faInstagram} className="text-base" />
                </a>
                <a 
                  href="https://www.tiktok.com/@keina.lash.studio?is_from_webapp=1&sender_device=pc" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-icon text-white bg-[#7c3aed]/50 p-2.5 rounded-full shadow-sm hover:shadow-md transition border border-white/20"
                  aria-label="TikTok"
                >
                  <FontAwesomeIcon icon={faTiktok} className="text-base" />
                </a>
                <button 
                  onClick={handleWhatsAppClick}
                  className="footer-icon text-white bg-[#7c3aed]/50 p-2.5 rounded-full shadow-sm hover:shadow-md transition border border-white/20"
                  aria-label="WhatsApp"
                >
                  <FontAwesomeIcon icon={faWhatsapp} className="text-base" />
                </button>
              </div>
            </div>

            {/* quick links with treatment dropdown */}
            <div className="text-center lg:text-left">
              <h4 className="footer-heading justify-center lg:justify-start">
                <span className="footer-heading-line"></span> Discover
              </h4>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <button 
                    onClick={() => setIsTreatmentOpen(!isTreatmentOpen)}
                    className="treatment-dropdown-btn justify-center lg:justify-start w-full"
                  >
                    Treatments
                    <FontAwesomeIcon 
                      icon={faChevronDown} 
                      className={`chevron ${isTreatmentOpen ? 'rotated' : ''}`}
                    />
                  </button>
                  
                  {/* Treatment Submenu */}
                  <div className={`treatment-submenu ${isTreatmentOpen ? 'open' : ''} mt-2 ml-0 lg:ml-4 space-y-1`}>
                    {treatmentLinks.map((link, index) => (
                      <Link 
                        key={index}
                        to={link.path} 
                        className="treatment-submenu-item justify-center lg:justify-start"
                      >
                        <FontAwesomeIcon icon={link.icon} />
                        {link.name}
                      </Link>
                    ))}
                  </div>
                </li>
                <li>
                  <Link to="/promosi" className="footer-link flex items-center gap-2 justify-center lg:justify-start">
                    <FontAwesomeIcon icon={faChevronRight} className="text-[10px] text-[#c4b5fd]" /> Promosi
                  </Link>
                </li>
                <li>
                  <Link to="/cabang" className="footer-link flex items-center gap-2 justify-center lg:justify-start">
                    <FontAwesomeIcon icon={faChevronRight} className="text-[10px] text-[#c4b5fd]" /> Cabang
                  </Link>
                </li>
              </ul>
            </div>

            {/* contact */}
            <div className="text-center lg:text-left">
              <h4 className="footer-heading justify-center lg:justify-start">
                <span className="footer-heading-line"></span> Contact
              </h4>
              <ul className="mt-4 space-y-3 text-sm footer-text">
                <li className="flex items-center gap-3 justify-center lg:justify-start">
                  <FontAwesomeIcon icon={faPhoneAlt} className="w-4 text-[#c4b5fd]" /> 0858-6664-6829
                </li>
                <li className="flex items-center gap-3 justify-center lg:justify-start">
                  <FontAwesomeIcon icon={faEnvelope} className="w-4 text-[#c4b5fd]" /> iyunyuni100@gmail.com
                </li>
                <li className="flex items-center gap-3 justify-center lg:justify-start">
                  <FontAwesomeIcon icon={faMapPin} className="w-4 text-[#c4b5fd]" /> Karanganyar
                </li>
              </ul>
            </div>

            {/* hours */}
            <div className="text-center lg:text-left">
              <h4 className="footer-heading justify-center lg:justify-start">
                <span className="footer-heading-line"></span> Open hours
              </h4>
              <ul className="mt-4 space-y-2 text-sm footer-text">
                <li>Buka Setiap Hari</li>
                <li>09:00 - 21:00</li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom mt-10 md:mt-12 pt-6 border-t border-white/20 text-xs text-[#c4b5fd] flex flex-col sm:flex-row justify-between items-center gap-3">
            <span>&copy; 2026 Keina Lash Studio. All rights reserved.</span>
            <span className="flex gap-4">
              <a href="#" className="footer-link">Privacy</a>
              <a href="#" className="footer-link">Terms</a>
              <a href="#" className="footer-link">Cookies</a>
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}