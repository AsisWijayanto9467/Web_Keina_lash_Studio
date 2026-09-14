import React, { useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSpa } from '@fortawesome/free-solid-svg-icons';
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function Promotion() {
  const promotions = [
    {
      id: 1,
      image: '/images/promosi/promosi1.png',
    },
    {
      id: 2,
      image: '/images/promosi/promosi2.png',
    },
    {
      id: 3,
      image: '/images/promosi/promosi3.png',
    },
    {
      id: 4,
      image: '/images/promosi/promosi4.png',
    },
    {
      id: 5,
      image: '/images/promosi/promosi5.png',
    },
    {
      id: 6,
      image: '/images/promosi/promosi6.png',
    },
    {
      id: 7,
      image: '/images/promosi/promosi7.png',
    }
  ];

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 50
    });
  }, []);

  return (
    <>
      <style>{`
        .promo-page {
          background: linear-gradient(135deg, #faf5ff 0%, #f3e8ff 50%, #ede9fe 100%);
          min-height: 100vh;
        }
        
        .page-title {
          font-family: 'Montserrat', 'Manrope', sans-serif;
          font-weight: 700;
          letter-spacing: -0.02em;
          color: #1a1510;
        }
        
        .text-purple {
          color: #7c3aed;
        }
        
        .text-purple-light {
          color: #a855f7;
        }
        
        .hero-image-wrapper {
          position: relative;
          overflow: hidden;
        }
        
        .hero-image {
          width: 100%;
          height: 400px;
          object-fit: cover;
          transition: transform 0.6s ease;
        }
        
        .hero-image-wrapper:hover .hero-image {
          transform: scale(1.02);
        }
        
        .hero-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-direction: column;
        }
        
        .hero-title {
          font-family: 'Montserrat', 'Manrope', sans-serif;
          font-weight: 800;
          font-size: 3.5rem;
          color: white;
          letter-spacing: -0.02em;
          text-shadow: 0 4px 30px rgba(0,0,0,0.3);
          text-align: center;
          padding: 0 1rem;
        }
        
        .hero-subtitle {
          color: rgba(255,255,255,0.9);
          font-size: 1rem;
          font-weight: 300;
          letter-spacing: 0.05em;
          margin-top: 0.5rem;
          background: rgba(0, 0, 0, 0.2);
          padding: 0.4rem 1.5rem;
          border-radius: 2rem;
          backdrop-filter: blur(4px);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
        
        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(0, 0, 0, 0.2);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          padding: 0.4rem 1.2rem;
          border-radius: 2rem;
          color: #f5ede2;
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          margin-bottom: 1rem;
        }
        
        .hero-badge svg {
          color: #c4b5fd;
        }
        
        .promo-image {
          width: 100%;
          height: 320px;
          object-fit: cover;
          transition: transform 0.5s ease;
          border: none;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
        }
        
        .promo-image:hover {
          transform: scale(1.03);
        }
        
        .section-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          justify-content: center;
          margin-bottom: 0.5rem;
        }
        
        .section-line {
          width: 40px;
          height: 2px;
          background: #7c3aed;
        }
        
        .section-label {
          font-size: 0.7rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.2em;
          color: #7c3aed;
        }
        
        .divider-line {
          width: 60px;
          height: 3px;
          background: linear-gradient(90deg, #7c3aed, #a855f7);
          margin: 0.5rem auto 1.5rem;
        }
        
        .sub-text {
          color: #888888;
          font-size: 0.875rem;
        }
        
        @media (max-width: 1024px) {
          .hero-image {
            height: 350px;
          }
          .hero-title {
            font-size: 2.8rem;
          }
          .promo-image {
            height: 280px;
          }
        }
        
        @media (max-width: 768px) {
          .hero-image {
            height: 280px;
          }
          .hero-title {
            font-size: 2.2rem;
          }
          .hero-subtitle {
            font-size: 0.85rem;
          }
          .promo-image {
            height: 240px;
          }
        }
        
        @media (max-width: 480px) {
          .hero-image {
            height: 220px;
          }
          .hero-title {
            font-size: 1.6rem;
          }
          .hero-subtitle {
            font-size: 0.75rem;
          }
          .promo-image {
            height: 200px;
          }
        }
      `}</style>

      <div className="promo-page">

        <section className="py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12" data-aos="fade-up">
              <div className="section-header">
                <span className="section-line"></span>
                <span className="section-label">Current Promotions</span>
                <span className="section-line"></span>
              </div>
              <h2 className="page-title text-3xl sm:text-4xl">
                Penawaran <span className="text-purple">Spesial</span>
              </h2>
              <div className="divider-line"></div>
              <p className="sub-text max-w-2xl mx-auto">
                Nikmati diskon dan penawaran menarik untuk berbagai layanan kami
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {promotions.map((promo, index) => (
                <div key={promo.id} data-aos="fade-up" data-aos-delay={index * 100} data-aos-duration="600">
                  <img 
                    src={promo.image} 
                    alt={`Promosi ${promo.id}`}
                    className="promo-image"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>

            <div className="mt-12 md:mt-16 flex justify-center" data-aos="fade-up" data-aos-delay="300">
              <div className="flex items-center gap-4">
                <div className="w-16 h-px bg-gradient-to-r from-transparent to-[#7c3aed]"></div>
                <FontAwesomeIcon icon={faSpa} className="text-[#7c3aed] text-sm opacity-50" />
                <div className="w-16 h-px bg-gradient-to-l from-transparent to-[#7c3aed]"></div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}