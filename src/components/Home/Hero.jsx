import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSpa, faImages, faInfoCircle } from '@fortawesome/free-solid-svg-icons';

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const heroImages = [
    'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
    'https://images.unsplash.com/photo-1522337660859-02fbefca4702?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
    'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
    'https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
    'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 4000);
    
    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  // Fungsi untuk smooth scroll
  const scrollToSection = (e, sectionId) => {
    e.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <>
      <style>{`
        .hero-bg {
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background-image 0.8s ease-in-out;
        }
        .hero-bg::before {
          content: '';
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          backdrop-filter: blur(2px);
          z-index: 1;
        }
        .hero-bg > * {
          position: relative;
          z-index: 2;
        }
        .btn-outline-gold {
          border: 1.5px solid #a855f7;
          color: #f5eefe;
          transition: all 0.3s;
          background: rgba(30, 25, 40, 0.5);
          backdrop-filter: blur(6px);
        }
        .btn-outline-gold:hover {
          background: #a855f7;
          color: white;
          border-color: #a855f7;
        }
        .btn-gold {
          background: linear-gradient(135deg, #7c3aed, #a855f7);
          color: white;
          transition: all 0.3s;
          border: 1.5px solid #7c3aed;
        }
        .btn-gold:hover {
          background: linear-gradient(135deg, #6d28d9, #9333ea);
          border-color: #6d28d9;
          transform: translateY(-2px);
          box-shadow: 0 12px 25px rgba(124, 58, 237, 0.4);
        }
        .hero-center-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          padding: 2rem 1.5rem;
        }
        .stats-container {
          display: inline-flex;
          gap: 2rem;
          justify-content: center;
          align-items: center;
          background: rgba(30, 25, 45, 0.65);
          backdrop-filter: blur(8px);
          padding: 0.75rem 2rem;
          border-radius: 2rem;
          box-shadow: 0 8px 24px rgba(0,0,0,0.3);
          border: 1px solid rgba(255,255,255,0.2);
        }
        .stats-container span {
          color: #f5eefe;
        }
        .stats-container .text-xs {
          color: #d8cbf5;
        }
        .hero-title {
          color: #ffffff;
          text-shadow: 0 4px 15px rgba(0,0,0,0.5);
          text-align: center;
        }
        .hero-title span {
          color: #c4a5f7;
        }
        .hero-subtitle {
          color: #f8f1ff;
          background: rgba(0,0,0,0.4);
          backdrop-filter: blur(6px);
          padding: 0.6rem 1.5rem;
          border-radius: 2rem;
          display: inline-block;
          text-shadow: 0 2px 6px rgba(0,0,0,0.3);
          text-align: center;
          max-width: 600px;
        }
        .badge-hero {
          background: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(8px);
          color: #fff;
          border: 1px solid rgba(255,255,255,0.4);
          display: inline-block;
          text-align: center;
        }
        .hero-dots {
          position: absolute;
          bottom: 2rem;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 8px;
          z-index: 3;
          justify-content: center;
          background: rgba(0,0,0,0.25);
          padding: 6px 16px;
          border-radius: 40px;
          backdrop-filter: blur(6px);
        }
        .hero-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: rgba(255,255,255,0.55);
          border: 1.5px solid #a855f7;
          cursor: pointer;
          transition: all 0.3s;
          flex-shrink: 0;
        }
        .hero-dot.active {
          background: #a855f7;
          width: 26px;
          border-radius: 12px;
          border-color: #ede4fe;
        }
        .hero-dot:hover {
          background: #a855f7;
          transform: scale(1.1);
        }
        .font-display {
          font-family: 'Montserrat', 'Manrope', sans-serif;
          letter-spacing: -0.02em;
        }
        .text-gold {
          color: #c4a5f7;
        }

        /* ===== RESPONSIVE STYLES ===== */
        
        /* Tablet (768px - 1024px) */
        @media (max-width: 1024px) {
          .hero-bg {
            min-height: 90vh;
          }
          .hero-title {
            font-size: 3.5rem !important;
          }
          .hero-subtitle {
            font-size: 0.95rem !important;
            max-width: 500px;
            padding: 0.5rem 1.2rem;
          }
          .stats-container {
            gap: 1.5rem;
            padding: 0.65rem 1.5rem;
          }
          .stats-container .block {
            font-size: 1.5rem !important;
          }
          .stats-container .text-xs {
            font-size: 0.6rem !important;
          }
          .btn-gold, .btn-outline-gold {
            padding: 0.7rem 2rem !important;
            font-size: 0.85rem !important;
          }
          .badge-hero {
            font-size: 0.65rem !important;
            padding: 0.3rem 1.2rem !important;
          }
          .hero-center-content {
            padding: 1.5rem 1.5rem;
          }
        }

        /* Mobile Large (640px - 767px) */
        @media (max-width: 767px) {
          .hero-bg {
            min-height: 85vh;
          }
          .hero-title {
            font-size: 2.5rem !important;
          }
          .hero-title br {
            display: none;
          }
          .hero-subtitle {
            font-size: 0.85rem !important;
            max-width: 400px;
            padding: 0.4rem 1rem;
            margin-top: 0.75rem !important;
          }
          .badge-hero {
            font-size: 0.55rem !important;
            padding: 0.25rem 1rem !important;
            letter-spacing: 0.15em !important;
            margin-bottom: 1rem !important;
          }
          .badge-hero svg {
            font-size: 0.7rem !important;
          }
          .btn-gold, .btn-outline-gold {
            padding: 0.6rem 1.5rem !important;
            font-size: 0.8rem !important;
          }
          .btn-gold svg, .btn-outline-gold svg {
            font-size: 0.8rem !important;
          }
          .hero-center-content {
            padding: 1rem 1rem;
          }
          .stats-container {
            gap: 1rem;
            padding: 0.5rem 1rem;
            border-radius: 1.5rem;
            margin-top: 1.5rem !important;
          }
          .stats-container .block {
            font-size: 1.2rem !important;
          }
          .stats-container .text-xs {
            font-size: 0.5rem !important;
            letter-spacing: 0.05em !important;
          }
          .stats-container .w-px {
            height: 1.5rem !important;
          }
          .hero-dots {
            bottom: 1.5rem;
            padding: 4px 12px;
            gap: 6px;
          }
          .hero-dot {
            width: 8px;
            height: 8px;
          }
          .hero-dot.active {
            width: 20px;
          }
        }

        /* Mobile Small (320px - 480px) */
        @media (max-width: 480px) {
          .hero-bg {
            min-height: 80vh;
          }
          .hero-title {
            font-size: 1.8rem !important;
          }
          .hero-subtitle {
            font-size: 0.75rem !important;
            max-width: 300px;
            padding: 0.3rem 0.8rem;
            margin-top: 0.5rem !important;
          }
          .badge-hero {
            font-size: 0.45rem !important;
            padding: 0.2rem 0.8rem !important;
            letter-spacing: 0.12em !important;
            margin-bottom: 0.75rem !important;
          }
          .badge-hero svg {
            font-size: 0.6rem !important;
            margin-right: 0.3rem !important;
          }
          .btn-gold, .btn-outline-gold {
            padding: 0.5rem 1.2rem !important;
            font-size: 0.7rem !important;
            border-radius: 1.5rem !important;
          }
          .btn-gold svg, .btn-outline-gold svg {
            font-size: 0.7rem !important;
            margin-right: 0.3rem !important;
          }
          .hero-center-content {
            padding: 0.75rem 0.75rem;
          }
          .stats-container {
            gap: 0.75rem;
            padding: 0.4rem 0.75rem;
            border-radius: 1rem;
            margin-top: 1rem !important;
            flex-wrap: wrap;
            justify-content: center;
          }
          .stats-container .block {
            font-size: 1rem !important;
          }
          .stats-container .text-xs {
            font-size: 0.4rem !important;
          }
          .stats-container .w-px {
            height: 1.2rem !important;
          }
          .hero-dots {
            bottom: 1rem;
            padding: 4px 10px;
            gap: 4px;
          }
          .hero-dot {
            width: 6px;
            height: 6px;
            border-width: 1px;
          }
          .hero-dot.active {
            width: 16px;
            border-radius: 8px;
          }
          .mt-10 {
            margin-top: 1.5rem !important;
          }
          .mt-12 {
            margin-top: 1.25rem !important;
          }
          .gap-5 {
            gap: 0.75rem !important;
          }
        }

        /* Very Small Mobile (under 360px) */
        @media (max-width: 359px) {
          .hero-title {
            font-size: 1.5rem !important;
          }
          .hero-subtitle {
            font-size: 0.65rem !important;
          }
          .btn-gold, .btn-outline-gold {
            padding: 0.4rem 0.8rem !important;
            font-size: 0.6rem !important;
          }
          .stats-container .block {
            font-size: 0.85rem !important;
          }
          .stats-container {
            gap: 0.5rem;
            padding: 0.3rem 0.5rem;
          }
          .hero-dot {
            width: 5px;
            height: 5px;
          }
          .hero-dot.active {
            width: 14px;
          }
        }

        /* Landscape Mode untuk Mobile */
        @media (max-height: 500px) and (orientation: landscape) {
          .hero-bg {
            min-height: 100vh;
          }
          .hero-title {
            font-size: 2rem !important;
          }
          .hero-subtitle {
            font-size: 0.75rem !important;
            padding: 0.3rem 0.8rem;
          }
          .badge-hero {
            font-size: 0.5rem !important;
            margin-bottom: 0.5rem !important;
          }
          .btn-gold, .btn-outline-gold {
            padding: 0.4rem 1rem !important;
            font-size: 0.7rem !important;
          }
          .stats-container {
            padding: 0.4rem 1rem;
            margin-top: 0.75rem !important;
          }
          .stats-container .block {
            font-size: 1rem !important;
          }
          .hero-center-content {
            padding: 0.5rem 1rem;
          }
          .mt-10 {
            margin-top: 0.75rem !important;
          }
          .mt-12 {
            margin-top: 0.75rem !important;
          }
          .mt-6 {
            margin-top: 0.5rem !important;
          }
          .mb-6 {
            margin-bottom: 0.5rem !important;
          }
          .hero-dots {
            bottom: 0.75rem;
            padding: 3px 10px;
          }
        }

        /* Touch Device Optimization */
        @media (hover: none) {
          .btn-gold:hover, .btn-outline-gold:hover {
            transform: none !important;
          }
          .hero-dot:hover {
            transform: none !important;
          }
        }

        /* Reduced Motion */
        @media (prefers-reduced-motion: reduce) {
          .hero-bg {
            transition: none !important;
          }
          .hero-dot {
            transition: none !important;
          }
        }
      `}</style>

      <section 
        className="hero-bg overflow-hidden"
        style={{ backgroundImage: `url('${heroImages[currentIndex]}')` }}
      >
        <div className="hero-center-content">
          <div className="badge-hero px-5 py-2 rounded-full text-xs font-semibold tracking-widest mb-6 shadow-sm" data-aos="fade-down" data-aos-delay="100">
            <FontAwesomeIcon icon={faSpa} className="mr-2 text-[#c4a5f7]" /> premium lash & beauty
          </div>
          
          <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-7xl leading-[1.1] tracking-tight hero-title" data-aos="fade-up" data-aos-delay="250">
            Where Health <br />
            <span className="text-gold">& Beauty Meets</span>
          </h1>
          
          <p className="mt-6 hero-subtitle text-base sm:text-lg leading-relaxed shadow-sm" data-aos="fade-up" data-aos-delay="400">
            Experience the art of self-care with our curated treatments, 
            crafted to rejuvenate your body and soul.
          </p>
          
          <div className="mt-10 flex flex-wrap gap-5 justify-center" data-aos="fade-up" data-aos-delay="550">
            <a 
              href="#about" 
              onClick={(e) => scrollToSection(e, 'about')}
              className="btn-gold px-8 py-3.5 rounded-full text-sm font-medium shadow-lg shadow-[#7c3aed]/40"
            >
              <FontAwesomeIcon icon={faInfoCircle} className="mr-2" />About Us
            </a>
            <a 
              href="#gallery" 
              onClick={(e) => scrollToSection(e, 'gallery')}
              className="btn-outline-gold px-8 py-3.5 rounded-full text-sm font-medium"
            >
              <FontAwesomeIcon icon={faImages} className="mr-2" />Gallery
            </a>
          </div>
          
          <div className="mt-12 stats-container" data-aos="zoom-in" data-aos-delay="700">
            <div>
              <span className="block text-2xl font-bold font-display">56+</span>
              <span className="text-xs uppercase tracking-wider">Services</span>
            </div>
            <div className="w-px h-8 bg-white/30"></div>
            <div>
              <span className="block text-2xl font-bold font-display">5.0</span>
              <span className="text-xs uppercase tracking-wider">Rating</span>
            </div>
            <div className="w-px h-8 bg-white/30"></div>
            <div>
              <span className="block text-2xl font-bold font-display">2</span>
              <span className="text-xs uppercase tracking-wider">Branches</span>
            </div>
          </div>
        </div>

        <div className="hero-dots">
          {heroImages.map((_, index) => (
            <span
              key={index}
              className={`hero-dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
              role="button"
              aria-label={`Go to slide ${index + 1}`}
            ></span>
          ))}
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-black/30 to-transparent pointer-events-none"></div>
      </section>
    </>
  );
}