import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faStar, 
  faStar as faStarRegular,
  faQuoteLeft,
  faQuoteRight,
  faArrowRight,
  faChevronLeft,
  faChevronRight,
  faSpa,
  faUser
} from '@fortawesome/free-solid-svg-icons';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      location: 'Jakarta',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      text: 'Absolutely love my new lashes! The team at Keina Lash Studio is incredibly professional and made me feel so pampered. The results exceeded my expectations.',
      service: 'Lash Extension'
    },
    {
      id: 2,
      name: 'Emily Tan',
      location: 'Bandung',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1494790108379-be9c16b78206?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      text: 'I\'ve been coming here for over a year now and I\'ve never been disappointed. The quality of service and attention to detail is unmatched. Highly recommend!',
      service: 'Hair Treatment'
    },
    {
      id: 3,
      name: 'Jessica Lee',
      location: 'Surabaya',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      text: 'The best beauty studio in town! The ambiance is so relaxing and the staff truly cares about your comfort. My hair color turned out amazing.',
      service: 'Hair Coloring'
    },
    {
      id: 4,
      name: 'Maria Gonzalez',
      location: 'Jakarta',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      text: 'I was nervous about trying a new salon but Keina Lash made me feel so welcome. The results were stunning and I\'ve already booked my next appointment!',
      service: 'Perm & Texture'
    },
    {
      id: 5,
      name: 'Alicia Chen',
      location: 'Bandung',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      text: 'Professional, friendly, and incredibly talented. The team at Keina Lash truly understands beauty and self-care. My go-to beauty studio!',
      service: 'Spa Treatment'
    }
  ];

  const totalTestimonials = testimonials.length;
  const visibleCount = 3;

  const nextSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % totalTestimonials);
    setTimeout(() => setIsAnimating(false), 400);
  };

  const prevSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev - 1 + totalTestimonials) % totalTestimonials);
    setTimeout(() => setIsAnimating(false), 400);
  };

  // Auto slide
  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  const getVisibleTestimonials = () => {
    const items = [];
    for (let i = 0; i < visibleCount; i++) {
      const index = (currentIndex + i) % totalTestimonials;
      items.push(testimonials[index]);
    }
    return items;
  };

  const renderStars = (rating) => {
    return Array(5).fill(0).map((_, i) => (
      <FontAwesomeIcon 
        key={i} 
        icon={i < rating ? faStar : faStarRegular} 
        className={i < rating ? 'text-[#7c3aed]' : 'text-[#c9c4e0]'}
        style={{ fontSize: '0.875rem' }}
      />
    ));
  };

  return (
    <>
      <style>{`
        .testimonial-section {
          background: linear-gradient(180deg, #faf8ff 0%, #ffffff 100%);
        }
        .section-title {
          font-family: 'Montserrat', 'Manrope', sans-serif;
          font-weight: 700;
          letter-spacing: -0.02em;
          color: #2d2a24;
        }
        .gradient-text {
          background: linear-gradient(135deg, #7c3aed, #a855f7);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .testimonial-card {
          background: white;
          border-radius: 1.25rem;
          padding: 1.75rem;
          box-shadow: 0 4px 20px rgba(0,0,0,0.04);
          border: 1px solid rgba(227, 215, 203, 0.2);
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          height: 100%;
        }
        .testimonial-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 16px 40px rgba(124, 58, 237, 0.15);
          border-color: #7c3aed;
        }
        .testimonial-avatar {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          object-fit: cover;
          border: 3px solid #f0ece8;
          transition: all 0.3s ease;
        }
        .testimonial-card:hover .testimonial-avatar {
          border-color: #7c3aed;
        }
        .testimonial-quote {
          font-size: 1.75rem;
          color: #7c3aed;
          opacity: 0.3;
          line-height: 1;
        }
        .testimonial-text {
          color: #6b5f51;
          font-size: 0.938rem;
          line-height: 1.7;
          font-style: italic;
        }
        .testimonial-name {
          font-family: 'Montserrat', 'Manrope', sans-serif;
          font-weight: 700;
          font-size: 1rem;
          color: #2d2a24;
        }
        .testimonial-location {
          font-size: 0.813rem;
          color: #8a7a68;
        }
        .testimonial-service {
          display: inline-block;
          padding: 0.25rem 0.75rem;
          background: rgba(124, 58, 237, 0.08);
          color: #7c3aed;
          font-size: 0.688rem;
          font-weight: 600;
          border-radius: 2rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .nav-btn {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: white;
          border: 1px solid rgba(227, 215, 203, 0.3);
          color: #6b5f51;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(0,0,0,0.04);
        }
        .nav-btn:hover {
          background: linear-gradient(135deg, #7c3aed, #a855f7);
          border-color: #7c3aed;
          color: white;
          transform: scale(1.05);
          box-shadow: 0 8px 24px rgba(124, 58, 237, 0.25);
        }
        .nav-btn:disabled {
          opacity: 0.3;
          cursor: not-allowed;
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
        .slide-container {
          transition: opacity 0.4s ease, transform 0.4s ease;
        }
        .slide-container.sliding {
          opacity: 0.6;
          transform: scale(0.98);
        }
        .dots-container {
          display: flex;
          gap: 0.5rem;
          justify-content: center;
          align-items: center;
        }
        .dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: #c9c4e0;
          cursor: pointer;
          transition: all 0.3s ease;
          border: none;
          padding: 0;
        }
        .dot.active {
          background: linear-gradient(135deg, #7c3aed, #a855f7);
          width: 28px;
          border-radius: 6px;
        }
        .dot:hover {
          background: #a855f7;
          transform: scale(1.1);
        }
        .quote-icon {
          position: absolute;
          opacity: 0.05;
          font-size: 6rem;
          color: #7c3aed;
          top: -1.5rem;
          right: -0.5rem;
          pointer-events: none;
        }
        @media (max-width: 1024px) {
          .testimonial-card {
            padding: 1.5rem;
          }
        }
        @media (max-width: 768px) {
          .testimonial-card {
            padding: 1.25rem;
          }
          .testimonial-quote {
            font-size: 1.25rem;
          }
          .testimonial-text {
            font-size: 0.875rem;
          }
          .testimonial-avatar {
            width: 48px;
            height: 48px;
          }
        }
        @media (max-width: 480px) {
          .testimonial-card {
            padding: 1rem;
          }
          .testimonial-quote {
            font-size: 1rem;
          }
          .testimonial-text {
            font-size: 0.813rem;
          }
          .testimonial-avatar {
            width: 40px;
            height: 40px;
          }
          .nav-btn {
            width: 36px;
            height: 36px;
            font-size: 0.813rem;
          }
        }
      `}</style>

      <section className="testimonial-section py-16 md:py-20 lg:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8 md:mb-12" data-aos="fade-up">
            <div className="text-center sm:text-left">
              <div className="flex items-center gap-3 justify-center sm:justify-start mb-2">
                <span className="w-8 h-0.5 bg-[#7c3aed]"></span>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7c3aed]">Testimonials</span>
                <span className="w-8 h-0.5 bg-[#7c3aed]"></span>
              </div>
              <h2 className="section-title text-3xl sm:text-4xl lg:text-5xl">
                What Our <span className="gradient-text">Clients Say</span>
              </h2>
              <p className="text-sm text-[#6b5f51] mt-2 max-w-2xl">
                Real stories from our valued clients about their experience at Keina Lash Studio.
              </p>
            </div>
            <Link 
              to="/testimonials" 
              className="view-all-btn relative group"
            >
              View all <FontAwesomeIcon icon={faArrowRight} className="text-xs transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Testimonials Carousel */}
          <div className="relative">
            {/* Navigation Buttons - Desktop */}
            <div className="hidden lg:flex absolute -left-4 top-1/2 -translate-y-1/2 z-10">
              <button onClick={prevSlide} className="nav-btn">
                <FontAwesomeIcon icon={faChevronLeft} />
              </button>
            </div>
            <div className="hidden lg:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10">
              <button onClick={nextSlide} className="nav-btn">
                <FontAwesomeIcon icon={faChevronRight} />
              </button>
            </div>

            {/* Cards */}
            <div className={`slide-container ${isAnimating ? 'sliding' : ''}`}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {getVisibleTestimonials().map((testimonial, idx) => (
                  <div key={testimonial.id} className="testimonial-card relative" data-aos="fade-up" data-aos-delay={idx * 120}>
                    <div className="quote-icon">
                      <FontAwesomeIcon icon={faQuoteLeft} />
                    </div>
                    
                    {/* Rating */}
                    <div className="flex items-center gap-1 mb-3">
                      {renderStars(testimonial.rating)}
                    </div>

                    {/* Quote Icon */}
                    <div className="testimonial-quote mb-1">
                      <FontAwesomeIcon icon={faQuoteLeft} />
                    </div>

                    {/* Text */}
                    <p className="testimonial-text mb-4">
                      "{testimonial.text}"
                    </p>

                    {/* Footer */}
                    <div className="flex items-center gap-3 mt-auto">
                      <img 
                        src={testimonial.image} 
                        alt={testimonial.name}
                        className="testimonial-avatar"
                        loading="lazy"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="testimonial-name">{testimonial.name}</div>
                        <div className="testimonial-location">{testimonial.location}</div>
                      </div>
                      <span className="testimonial-service">{testimonial.service}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mobile Navigation */}
            <div className="flex lg:hidden justify-center items-center gap-4 mt-6">
              <button onClick={prevSlide} className="nav-btn">
                <FontAwesomeIcon icon={faChevronLeft} />
              </button>
              <div className="dots-container">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    className={`dot ${index === currentIndex ? 'active' : ''}`}
                    onClick={() => {
                      if (!isAnimating) {
                        setIsAnimating(true);
                        setCurrentIndex(index);
                        setTimeout(() => setIsAnimating(false), 400);
                      }
                    }}
                  />
                ))}
              </div>
              <button onClick={nextSlide} className="nav-btn">
                <FontAwesomeIcon icon={faChevronRight} />
              </button>
            </div>
          </div>

          {/* Decorative Divider */}
          <div className="mt-12 md:mt-16 flex justify-center" data-aos="fade-up">
            <div className="flex items-center gap-4">
              <div className="w-16 h-px bg-gradient-to-r from-transparent to-[#7c3aed]"></div>
              <FontAwesomeIcon icon={faSpa} className="text-[#7c3aed] text-sm opacity-50" />
              <div className="w-16 h-px bg-gradient-to-l from-transparent to-[#7c3aed]"></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}