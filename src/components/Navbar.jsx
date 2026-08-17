import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faChevronDown, 
  faStoreAlt, 
  faPhoneAlt, 
  faCalendarCheck, 
  faBars, 
  faTimes,
  faCut,
  faEye,
  faPaintBrush
} from '@fortawesome/free-solid-svg-icons';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCabangDropdownOpen, setIsCabangDropdownOpen] = useState(false);
  const [isTreatmentDropdownOpen, setIsTreatmentDropdownOpen] = useState(false);
  const [isMobileCabangOpen, setIsMobileCabangOpen] = useState(false);
  const [isMobileTreatmentOpen, setIsMobileTreatmentOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const mobileMenuRef = useRef(null);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsCabangDropdownOpen(false);
    setIsTreatmentDropdownOpen(false);
    setIsMobileCabangOpen(false);
    setIsMobileTreatmentOpen(false);
  }, [location]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest('.dropdown-container')) {
        setIsCabangDropdownOpen(false);
        setIsTreatmentDropdownOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const cabangData = [
    { name: 'Keina · Menteng', phone: '+62 21 740 1289' },
    { name: 'Keina · Senopati', phone: '+62 21 720 3456' },
    { name: 'Keina · Bandung', phone: '+62 22 860 7890' },
    { name: 'Keina · Surabaya', phone: '+62 31 567 4321' },
  ];

  const treatmentData = [
    { name: 'Hair', icon: faCut, path: '/treatment/hair' },
    { name: 'Eyelash', icon: faEye, path: '/treatment/eyelash' },
    { name: 'Nails Art', icon: faPaintBrush, path: '/treatment/nails' },
  ];

  return (
    <>
      <style>{`
        .navbar-font {
          font-family: 'Manrope', sans-serif;
          font-weight: 500;
        }
        .brand-font {
          font-family: 'Montserrat', sans-serif;
          font-weight: 700;
          letter-spacing: -0.02em;
        }
        .nav-link {
          position: relative;
          transition: color 0.2s;
          color: #4a4a4a;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 2px;
          background: #9e9e9e;
          transition: width 0.3s;
        }
        .nav-link:hover {
          color: #2d2d2d;
        }
        .nav-link:hover::after {
          width: 100%;
        }
        .btn-gray {
          background: #9e9e9e;
          color: white;
          transition: all 0.3s;
          border: 1.5px solid #9e9e9e;
        }
        .btn-gray:hover {
          background: #7a7a7a;
          border-color: #7a7a7a;
          transform: translateY(-2px);
          box-shadow: 0 12px 25px rgba(158, 158, 158, 0.4);
        }
        .dropdown-menu {
          transition: all 0.2s ease-in-out;
        }
        .dropdown-item {
          padding: 0.6rem 1.5rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 0.9rem;
          color: #4a4a4a;
          transition: all 0.2s ease;
        }
        .dropdown-item:hover {
          background: #f5f5f5;
          transform: translateX(4px);
          color: #2d2d2d;
        }
        .dropdown-item svg {
          width: 1.25rem;
          color: #9e9e9e;
          font-size: 0.9rem;
        }
        .dropdown-divider {
          height: 1px;
          background: #e8e8e8;
          margin: 0.2rem 1rem;
        }
        .branch-phone {
          font-size: 0.8rem;
          color: #888888;
          margin-left: auto;
          font-weight: 400;
        }

        /* Mobile menu animations */
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .mobile-menu-enter {
          animation: slideDown 0.3s ease-out forwards;
        }

        .mobile-menu-item {
          animation: slideInRight 0.3s ease-out forwards;
          opacity: 0;
        }

        .mobile-menu-item:nth-child(1) { animation-delay: 0.05s; }
        .mobile-menu-item:nth-child(2) { animation-delay: 0.1s; }
        .mobile-menu-item:nth-child(3) { animation-delay: 0.15s; }
        .mobile-menu-item:nth-child(4) { animation-delay: 0.2s; }
        .mobile-menu-item:nth-child(5) { animation-delay: 0.25s; }
        .mobile-menu-item:nth-child(6) { animation-delay: 0.3s; }

        .mobile-cabang-enter {
          animation: fadeIn 0.3s ease-out forwards;
        }

        /* Dropdown animation */
        .dropdown-enter {
          animation: fadeIn 0.2s ease-out forwards;
        }

        /* Icon rotation */
        .icon-rotate {
          transition: transform 0.3s ease;
        }
        .icon-rotate.rotated {
          transform: rotate(180deg);
        }

        /* Navbar scroll effect */
        .navbar-scrolled {
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
        }

        /* Hover effect for mobile menu items */
        .mobile-link {
          transition: all 0.2s ease;
          border-radius: 8px;
          padding: 0.5rem 0.75rem;
          color: #4a4a4a;
        }
        .mobile-link:hover {
          background: #f5f5f5;
          padding-left: 1rem;
          color: #2d2d2d;
        }

        /* Smooth height transition for mobile menu */
        .mobile-menu-container {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.3s ease-in-out;
        }
        .mobile-menu-container.open {
          max-height: 600px;
        }

        /* Treatment dropdown styles */
        .treatment-dropdown {
          min-width: 200px;
        }
        .treatment-dropdown .dropdown-item {
          padding: 0.6rem 1.5rem;
        }
        .treatment-dropdown .dropdown-item svg {
          width: 1.1rem;
          font-size: 0.85rem;
        }
      `}</style>

      <nav className={`bg-white/90 backdrop-blur-md shadow-sm border-b border-[#e8e8e8] sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'navbar-scrolled' : ''}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            
            {/* Brand / Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <span className="brand-font text-2xl md:text-3xl text-[#2d2d2d] tracking-tight transition-colors group-hover:text-[#9e9e9e]">
                Keina Lash
              </span>
              <span className="hidden sm:inline-block h-8 w-1 bg-[#9e9e9e] mx-1 rounded-full"></span>
              <span className="hidden sm:inline-block text-xs uppercase tracking-[0.25em] text-[#888888] font-light">studio</span>
            </Link>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-6 lg:gap-10 navbar-font text-[#4a4a4a]">
              <Link to="/" className="nav-link text-sm font-medium">Home</Link>
              
              {/* Treatment dropdown */}
              <div className="dropdown-container relative">
                <button 
                  onClick={() => setIsTreatmentDropdownOpen(!isTreatmentDropdownOpen)}
                  className="nav-link text-sm font-medium flex items-center gap-1.5 focus:outline-none"
                >
                  Treatment <FontAwesomeIcon icon={faChevronDown} className={`text-[10px] text-[#9e9e9e] icon-rotate ${isTreatmentDropdownOpen ? 'rotated' : ''}`} />
                </button>
                
                {isTreatmentDropdownOpen && (
                  <div className="dropdown-enter absolute top-[140%] left-1/2 transform -translate-x-1/2 bg-white min-w-[200px] rounded-[18px] shadow-[0_20px_40px_-12px_rgba(0,0,0,0.15)] py-2 z-50 backdrop-blur-md bg-white/95 border border-[#e0e0e0] treatment-dropdown">
                    {treatmentData.map((treatment, index) => (
                      <React.Fragment key={treatment.name}>
                        {index > 0 && <div className="dropdown-divider"></div>}
                        <Link to={treatment.path} className="dropdown-item">
                          <FontAwesomeIcon icon={treatment.icon} /> {treatment.name}
                        </Link>
                      </React.Fragment>
                    ))}
                  </div>
                )}
              </div>

              <Link to="/promosi" className="nav-link text-sm font-medium">Promosi</Link>
              
              {/* Cabang dropdown */}
              <div className="dropdown-container relative">
                <button 
                  onClick={() => setIsCabangDropdownOpen(!isCabangDropdownOpen)}
                  className="nav-link text-sm font-medium flex items-center gap-1.5 focus:outline-none"
                >
                  Cabang <FontAwesomeIcon icon={faChevronDown} className={`text-[10px] text-[#9e9e9e] icon-rotate ${isCabangDropdownOpen ? 'rotated' : ''}`} />
                </button>
                
                {isCabangDropdownOpen && (
                  <div className="dropdown-enter absolute top-[140%] left-1/2 transform -translate-x-1/2 bg-white min-w-[240px] rounded-[18px] shadow-[0_20px_40px_-12px_rgba(0,0,0,0.15)] py-2 z-50 backdrop-blur-md bg-white/95 border border-[#e0e0e0]">
                    {cabangData.map((cabang, index) => (
                      <React.Fragment key={cabang.name}>
                        {index > 0 && <div className="dropdown-divider"></div>}
                        <Link to="/cabang" className="dropdown-item">
                          <FontAwesomeIcon icon={faStoreAlt} /> {cabang.name}
                          <span className="branch-phone">
                            <FontAwesomeIcon icon={faPhoneAlt} className="mr-1" />{cabang.phone}
                          </span>
                        </Link>
                      </React.Fragment>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* right side: book now (desktop) */}
            <div className="hidden md:flex items-center">
              <Link to="/treatment" className="btn-gray text-sm font-medium px-5 py-2 rounded-full shadow-md">
                <FontAwesomeIcon icon={faCalendarCheck} className="mr-2" />Book Now
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center gap-3">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-2xl text-[#4a4a4a] focus:outline-none p-2 hover:bg-gray-100 rounded-full transition-all duration-300"
                aria-label="Toggle menu"
              >
                <FontAwesomeIcon 
                  icon={isMobileMenuOpen ? faTimes : faBars} 
                  className="transition-transform duration-300"
                />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile nav with smooth animation */}
        <div className={`mobile-menu-container md:hidden ${isMobileMenuOpen ? 'open' : ''}`}>
          <div className="mobile-menu-enter bg-white/95 backdrop-blur-sm border-t border-[#e8e8e8] px-4 pb-6 pt-2">
            <div className="flex flex-col space-y-1 navbar-font text-[#4a4a4a]">
              <div className="mobile-menu-item">
                <Link to="/" className="mobile-link nav-link py-2 text-sm font-medium block">Home</Link>
              </div>
              
              {/* mobile dropdown treatment */}
              <div className="mobile-menu-item">
                <button 
                  onClick={() => setIsMobileTreatmentOpen(!isMobileTreatmentOpen)}
                  className="mobile-link flex items-center justify-between gap-2 py-2 text-sm font-medium w-full text-left nav-link"
                >
                  <span>Treatment</span>
                  <FontAwesomeIcon 
                    icon={faChevronDown} 
                    className={`text-[10px] text-[#9e9e9e] icon-rotate ${isMobileTreatmentOpen ? 'rotated' : ''}`}
                  />
                </button>
                
                {isMobileTreatmentOpen && (
                  <div className="mobile-cabang-enter mt-2 ml-4 space-y-2 text-sm text-[#4a4a4a] bg-[#f7f7f7] rounded-lg p-3">
                    {treatmentData.map((treatment, index) => (
                      <Link 
                        to={treatment.path} 
                        key={treatment.name} 
                        className="flex items-center gap-2 py-1.5 px-2 rounded-md hover:bg-white transition-all duration-200"
                        style={{ animationDelay: `${index * 0.05}s` }}
                      >
                        <FontAwesomeIcon icon={treatment.icon} className="w-4 text-[#9e9e9e]" /> 
                        <span>{treatment.name}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div className="mobile-menu-item">
                <Link to="/promosi" className="mobile-link nav-link py-2 text-sm font-medium block">Promosi</Link>
              </div>
              
              {/* mobile dropdown cabang */}
              <div className="mobile-menu-item">
                <button 
                  onClick={() => setIsMobileCabangOpen(!isMobileCabangOpen)}
                  className="mobile-link flex items-center justify-between gap-2 py-2 text-sm font-medium w-full text-left nav-link"
                >
                  <span>Cabang</span>
                  <FontAwesomeIcon 
                    icon={faChevronDown} 
                    className={`text-[10px] text-[#9e9e9e] icon-rotate ${isMobileCabangOpen ? 'rotated' : ''}`}
                  />
                </button>
                
                {isMobileCabangOpen && (
                  <div className="mobile-cabang-enter mt-2 ml-4 space-y-2 text-sm text-[#4a4a4a] bg-[#f7f7f7] rounded-lg p-3">
                    {cabangData.map((cabang, index) => (
                      <Link 
                        to="/cabang" 
                        key={cabang.name} 
                        className="flex items-center gap-2 py-1.5 px-2 rounded-md hover:bg-white transition-all duration-200"
                        style={{ animationDelay: `${index * 0.05}s` }}
                      >
                        <FontAwesomeIcon icon={faStoreAlt} className="w-4 text-[#9e9e9e]" /> 
                        <span className="flex-1">{cabang.name}</span>
                        <span className="text-xs text-[#888888]">{cabang.phone}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              
              <div className="mobile-menu-item pt-2">
                <Link 
                  to="/treatment" 
                  className="btn-gray text-center text-sm font-medium px-4 py-3 rounded-full block hover:shadow-lg transition-all duration-300"
                >
                  <FontAwesomeIcon icon={faCalendarCheck} className="mr-2" />Book Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}