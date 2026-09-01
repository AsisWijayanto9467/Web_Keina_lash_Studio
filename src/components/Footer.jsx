import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronRight, faPhoneAlt, faEnvelope, faMapPin, faPaperPlane } from '@fortawesome/free-solid-svg-icons';
import { faInstagram, faTiktok, faYoutube, faWhatsapp } from '@fortawesome/free-brands-svg-icons';

export default function Footer() {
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
                <span className="brand-font text-2xl md:text-3xl text-white">Keina Lash</span>
                <span className="hidden sm:inline-block h-6 w-1 bg-gradient-to-b from-[#a78bfa] to-[#c4b5fd] mx-1 rounded-full"></span>
                <span className="hidden sm:inline-block text-xs uppercase tracking-[0.25em] text-[#c4b5fd] font-light">studio</span>
              </div>
              <p className="text-sm footer-text mt-3 leading-relaxed max-w-xs mx-auto lg:mx-0">
                Where health & beauty meet. <br /> 
                Elevate your self-care ritual.
              </p>
              <div className="footer-social flex gap-3 mt-5 justify-center lg:justify-start">
                <a href="#" className="footer-icon text-white bg-[#7c3aed]/50 p-2.5 rounded-full shadow-sm hover:shadow-md transition border border-white/20">
                  <FontAwesomeIcon icon={faInstagram} className="text-base" />
                </a>
                <a href="#" className="footer-icon text-white bg-[#7c3aed]/50 p-2.5 rounded-full shadow-sm hover:shadow-md transition border border-white/20">
                  <FontAwesomeIcon icon={faTiktok} className="text-base" />
                </a>
                <a href="#" className="footer-icon text-white bg-[#7c3aed]/50 p-2.5 rounded-full shadow-sm hover:shadow-md transition border border-white/20">
                  <FontAwesomeIcon icon={faYoutube} className="text-base" />
                </a>
                <a href="#" className="footer-icon text-white bg-[#7c3aed]/50 p-2.5 rounded-full shadow-sm hover:shadow-md transition border border-white/20">
                  <FontAwesomeIcon icon={faWhatsapp} className="text-base" />
                </a>
              </div>
            </div>

            {/* quick links */}
            <div className="text-center lg:text-left">
              <h4 className="footer-heading justify-center lg:justify-start">
                <span className="footer-heading-line"></span> Discover
              </h4>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <Link to="/treatment" className="footer-link flex items-center gap-2 justify-center lg:justify-start">
                    <FontAwesomeIcon icon={faChevronRight} className="text-[10px] text-[#c4b5fd]" /> Treatments
                  </Link>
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
                  <FontAwesomeIcon icon={faPhoneAlt} className="w-4 text-[#c4b5fd]" /> +62 21 740 1289
                </li>
                <li className="flex items-center gap-3 justify-center lg:justify-start">
                  <FontAwesomeIcon icon={faEnvelope} className="w-4 text-[#c4b5fd]" /> hello@keinalash.com
                </li>
                <li className="flex items-center gap-3 justify-center lg:justify-start">
                  <FontAwesomeIcon icon={faMapPin} className="w-4 text-[#c4b5fd]" /> Jakarta · Bandung · Surabaya
                </li>
              </ul>
            </div>

            {/* hours & newsletter */}
            <div className="text-center lg:text-left">
              <h4 className="footer-heading justify-center lg:justify-start">
                <span className="footer-heading-line"></span> Open hours
              </h4>
              <ul className="mt-4 space-y-2 text-sm footer-text">
                <li>Mon - Fri: 9:00 – 20:00</li>
                <li>Sat: 9:00 – 18:00</li>
                <li>Sun: closed</li>
              </ul>
              <div className="mt-5">
                <p className="text-xs footer-text font-medium uppercase tracking-wider mb-3">Stay updated</p>
                <form className="flex justify-center lg:justify-start" onSubmit={(e) => e.preventDefault()}>
                  <input 
                    type="email" 
                    placeholder="Email address" 
                    className="text-sm px-4 py-2.5 rounded-l-full border border-white/30 bg-white/10 placeholder-[#c4b5fd] text-white focus:outline-none focus:border-[#a78bfa] focus:bg-white/20 w-full max-w-[200px] transition-colors"
                    required
                  />
                  <button 
                    type="submit"
                    className="bg-white text-[#6d28d9] px-4 py-2.5 rounded-r-full text-sm hover:bg-[#ede9fe] transition-colors"
                    aria-label="Subscribe"
                  >
                    <FontAwesomeIcon icon={faPaperPlane} />
                  </button>
                </form>
              </div>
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