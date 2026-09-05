import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faChevronRight, 
  faChevronLeft,
  faScissors, 
  faEye,
  faArrowRight,
  faPaintBrush,
  faWind,
  faTooth
} from '@fortawesome/free-solid-svg-icons';

export default function FeaturedTreatment() {
  const scrollContainerRef = useRef(null);

  const treatments = [
    {
      id: 1,
      name: 'Hair Treatment',
      icon: faScissors,
      image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      description: 'Expert styling & precision cuts for a fresh new look that suits your style perfectly.',
      link: '/treatment/hair'
    },
    {
      id: 2,
      name: 'Eyelash Treatment',
      icon: faEye,
      image: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      description: 'Beautiful lashes with our premium eyelash extension and treatment services.',
      link: '/treatment/eyelash'
    },
    {
      id: 3,
      name: 'Nails Treatment',
      icon: faPaintBrush,
      image: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      description: 'Stunning nail art & manicure services for beautiful, healthy nails.',
      link: '/treatment/nails'
    },
    {
      id: 4,
      name: 'Dental Treatment',
      icon: faTooth,
      image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      description: 'Professional dental care & behel treatment for a perfect smile.',
      link: '/treatment/dental'
    },
    {
      id: 5,
      name: 'Waxing Treatment',
      icon: faWind,
      image: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      description: 'Smooth & silky skin with our premium waxing treatment services.',
      link: '/treatment/waxing'
    }
  ];

  // Fungsi untuk scroll horizontal
  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: -300,
        behavior: 'smooth'
      });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: 300,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <style>{`
        .featured-section {
          background: linear-gradient(180deg, #faf8ff 0%, #ffffff 100%);
          overflow: hidden;
        }
        .section-title {
          font-family: 'Montserrat', 'Manrope', sans-serif;
          font-weight: 700;
          letter-spacing: -0.02em;
          color: #2d2d2d;
        }
        .gradient-text {
          background: linear-gradient(135deg, #7c3aed, #a855f7);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .view-all-btn {
          color: #7c3aed;
          font-weight: 500;
          font-size: 0.875rem;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          position: relative;
          text-decoration: none;
        }
        .view-all-btn:hover {
          color: #6d28d9;
          gap: 0.75rem;
        }
        .view-all-btn::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 0;
          height: 2px;
          background: #7c3aed;
          transition: width 0.3s ease;
        }
        .view-all-btn:hover::after {
          width: 100%;
        }
        
        /* Scroll Container */
        .treatment-scroll-container {
          display: flex;
          gap: 1.5rem;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          -webkit-overflow-scrolling: touch;
          scroll-behavior: smooth;
          padding: 1rem 0.5rem;
          cursor: grab;
          scrollbar-width: none; /* Firefox */
          -ms-overflow-style: none; /* IE and Edge */
        }
        .treatment-scroll-container::-webkit-scrollbar {
          display: none; /* Chrome, Safari, Opera */
        }
        .treatment-scroll-container:active {
          cursor: grabbing;
        }
        
        .treatment-card {
          flex: 0 0 280px;
          scroll-snap-align: start;
          background: white;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(0,0,0,0.06);
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          border: 1px solid rgba(200, 200, 200, 0.3);
          cursor: pointer;
          position: relative;
          aspect-ratio: 4/5;
        }
        .treatment-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(124, 58, 237, 0.15);
          border-color: #7c3aed;
        }
        .treatment-image-wrapper {
          position: relative;
          overflow: hidden;
          width: 100%;
          height: 100%;
        }
        .treatment-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease;
        }
        .treatment-card:hover .treatment-image {
          transform: scale(1.05);
        }
        .treatment-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.65);
          backdrop-filter: blur(4px);
          opacity: 0;
          transition: opacity 0.4s ease;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
          text-align: center;
        }
        .treatment-card:hover .treatment-overlay {
          opacity: 1;
        }
        .treatment-name-overlay {
          font-family: 'Montserrat', 'Manrope', sans-serif;
          font-weight: 700;
          font-size: 1.25rem;
          color: white;
          margin-bottom: 0.5rem;
          transform: translateY(20px);
          transition: transform 0.4s ease;
        }
        .treatment-card:hover .treatment-name-overlay {
          transform: translateY(0);
        }
        .treatment-description-overlay {
          color: rgba(255,255,255,0.85);
          font-size: 0.813rem;
          line-height: 1.6;
          max-width: 220px;
          transform: translateY(20px);
          transition: transform 0.4s ease 0.05s;
          opacity: 0;
        }
        .treatment-card:hover .treatment-description-overlay {
          transform: translateY(0);
          opacity: 1;
        }
        .treatment-view-btn {
          margin-top: 0.75rem;
          padding: 0.5rem 1.5rem;
          border-radius: 2rem;
          background: white;
          color: #2d2d2d;
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          transition: all 0.3s ease;
          border: none;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          transform: translateY(20px);
          transition: all 0.4s ease 0.1s;
          opacity: 0;
          text-decoration: none;
        }
        .treatment-card:hover .treatment-view-btn {
          transform: translateY(0);
          opacity: 1;
        }
        .treatment-view-btn:hover {
          background: linear-gradient(135deg, #7c3aed, #a855f7);
          color: white;
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(124, 58, 237, 0.3);
        }
        .treatment-label {
          position: absolute;
          bottom: 1.5rem;
          left: 1.5rem;
          z-index: 2;
          transition: all 0.4s ease;
        }
        .treatment-card:hover .treatment-label {
          opacity: 0;
          transform: translateY(10px);
        }
        .treatment-label-name {
          font-family: 'Montserrat', 'Manrope', sans-serif;
          font-weight: 700;
          font-size: 1.125rem;
          color: white;
          text-shadow: 0 2px 12px rgba(0,0,0,0.4);
          display: block;
        }
        .treatment-label-icon {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          color: rgba(255,255,255,0.8);
          font-size: 0.688rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          text-shadow: 0 2px 8px rgba(0,0,0,0.3);
        }
        .treatment-label-icon svg {
          color: #c4a5f7;
        }
        .treatment-gradient {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 60%;
          background: linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 100%);
          z-index: 1;
          pointer-events: none;
        }
        
        /* Navigation Arrows */
        .nav-arrows {
          display: flex;
          gap: 0.5rem;
          align-items: center;
        }
        .nav-arrow-btn {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 1px solid #ede9fe;
          background: white;
          color: #7c3aed;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 0.875rem;
        }
        .nav-arrow-btn:hover {
          background: #7c3aed;
          color: white;
          border-color: #7c3aed;
          transform: scale(1.05);
        }
        
        /* Swipe Indicator */
        .swipe-indicator {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          margin-top: 1rem;
          color: #888888;
          font-size: 0.75rem;
        }
        .swipe-indicator svg {
          color: #7c3aed;
          font-size: 0.875rem;
        }
        
        @media (max-width: 768px) {
          .treatment-card {
            flex: 0 0 240px;
          }
          .nav-arrows {
            display: none;
          }
          .treatment-name-overlay {
            font-size: 1.125rem;
          }
          .treatment-description-overlay {
            font-size: 0.75rem;
            max-width: 200px;
          }
        }
        
        @media (max-width: 480px) {
          .treatment-card {
            flex: 0 0 200px;
          }
          .treatment-name-overlay {
            font-size: 1rem;
          }
          .treatment-description-overlay {
            font-size: 0.688rem;
            max-width: 160px;
          }
          .treatment-view-btn {
            padding: 0.4rem 1rem;
            font-size: 0.688rem;
          }
          .treatment-label-name {
            font-size: 1rem;
          }
          .treatment-label-icon {
            font-size: 0.625rem;
          }
        }
      `}</style>

      <section className="featured-section py-16 md:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8 md:mb-12" data-aos="fade-up">
            <div className="text-center sm:text-left">
              <div className="flex items-center gap-3 justify-center sm:justify-start mb-2">
                <span className="w-8 h-0.5 bg-[#7c3aed]"></span>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7c3aed]">Our Services</span>
                <span className="w-8 h-0.5 bg-[#7c3aed]"></span>
              </div>
              <h2 className="section-title text-3xl sm:text-4xl lg:text-5xl">
                Services <span className="gradient-text">List</span>
              </h2>
            </div>
            <div className="flex items-center gap-3">
              {/* Navigation Arrows */}
              <div className="nav-arrows">
                <button className="nav-arrow-btn" onClick={scrollLeft} aria-label="Scroll Left">
                  <FontAwesomeIcon icon={faChevronLeft} />
                </button>
                <button className="nav-arrow-btn" onClick={scrollRight} aria-label="Scroll Right">
                  <FontAwesomeIcon icon={faChevronRight} />
                </button>
              </div>
            </div>
          </div>

          {/* Treatment Scroll Container - Horizontal Scroll */}
          <div 
            ref={scrollContainerRef}
            className="treatment-scroll-container"
          >
            {treatments.map((treatment) => (
              <div 
                key={treatment.id} 
                className="treatment-card"
                data-aos="zoom-in-up" 
                data-aos-delay={treatment.id * 100}
              >
                <div className="treatment-image-wrapper">
                  <img 
                    src={treatment.image} 
                    alt={treatment.name}
                    className="treatment-image"
                    loading="lazy"
                  />
                  <div className="treatment-gradient"></div>
                  
                  {/* Label on image - visible when not hovered */}
                  <div className="treatment-label">
                    <span className="treatment-label-name">{treatment.name}</span>
                    <span className="treatment-label-icon">
                      <FontAwesomeIcon icon={treatment.icon} /> View Service
                    </span>
                  </div>
                  
                  {/* Overlay on hover */}
                  <div className="treatment-overlay">
                    <div className="treatment-name-overlay">{treatment.name}</div>
                    <div className="treatment-description-overlay">
                      {treatment.description}
                    </div>
                    <Link 
                      to={treatment.link} 
                      className="treatment-view-btn"
                    >
                      <FontAwesomeIcon icon={faEye} /> View
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Swipe Indicator */}
          <div className="swipe-indicator">
            <FontAwesomeIcon icon={faChevronLeft} />
            <span>Geser kiri/kanan untuk lihat semua treatment</span>
            <FontAwesomeIcon icon={faChevronRight} />
          </div>
        </div>
      </section>
    </>
  );
}