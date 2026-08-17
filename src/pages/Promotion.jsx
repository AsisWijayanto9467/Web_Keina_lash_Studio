import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faSpa, 
  faGift, 
  faTag, 
  faPercent,
  faClock,
  faCalendarAlt,
  faArrowRight,
  faScissors,
  faEye,
  faPaintBrush,
  faWater,
  faCut
} from '@fortawesome/free-solid-svg-icons';

export default function Promotion() {
  const promotions = [
    {
      id: 1,
      title: 'Hair Treatment 20% Off',
      description: 'Nikmati potongan harga 20% untuk semua perawatan rambut setiap weekend (Sabtu & Minggu).',
      discount: '20%',
      category: 'Hair',
      icon: faScissors,
      validUntil: '31 Desember 2026',
      day: 'Weekend',
    },
    {
      id: 2,
      title: 'Facial Cuci Muka 30% Off',
      description: 'Dapatkan diskon 30% untuk perawatan facial cuci muka setiap hari Kamis & Jumat.',
      discount: '30%',
      category: 'Facial',
      icon: faWater,
      validUntil: '31 Desember 2026',
      day: 'Kamis - Jumat',
    },
    {
      id: 3,
      title: 'Eyelash Extension Promo',
      description: 'Pasang eyelash extension dapatkan free touch up 1 minggu setelah pemasangan.',
      discount: 'Free',
      category: 'Eyelash',
      icon: faEye,
      validUntil: '31 Desember 2026',
      day: 'Setiap Hari',
    },
    {
      id: 4,
      title: 'Nails Art Bundle',
      description: 'Beli 3 layanan nails art gratis 1 manicure & pedicure dasar.',
      discount: 'B3G1',
      category: 'Nails',
      icon: faPaintBrush,
      validUntil: '31 Desember 2026',
      day: 'Setiap Hari',
    },
    {
      id: 5,
      title: 'New Member Promo',
      description: 'Diskon 15% untuk pelanggan baru pada semua layanan pertama kali.',
      discount: '15%',
      category: 'All Service',
      icon: faGift,
      validUntil: '31 Desember 2026',
      day: 'Setiap Hari',
    },
    {
      id: 6,
      title: 'Hair Coloring Special',
      description: 'Diskon 25% untuk semua layanan hair coloring di hari Senin hingga Rabu.',
      discount: '25%',
      category: 'Hair',
      icon: faCut,
      validUntil: '31 Desember 2026',
      day: 'Senin - Rabu',
    }
  ];

  return (
    <>
      <style>{`
        .promo-section {
          background: linear-gradient(180deg, #ffffff 0%, #faf7f2 100%);
        }
        .section-title {
          font-family: 'Montserrat', 'Manrope', sans-serif;
          font-weight: 700;
          letter-spacing: -0.02em;
          color: #2d2a24;
        }
        .gradient-text {
          background: linear-gradient(135deg, #b8916a, #a07451);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .promo-card {
          background: white;
          border: 1px solid rgba(227, 215, 203, 0.3);
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          position: relative;
          overflow: hidden;
        }
        .promo-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(184, 145, 106, 0.15);
          border-color: #b8916a;
        }
        .promo-discount-badge {
          background: linear-gradient(135deg, #b8916a, #a07451);
          color: white;
          font-family: 'Montserrat', 'Manrope', sans-serif;
          font-weight: 800;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }
        .promo-icon-wrapper {
          width: 56px;
          height: 56px;
          background: rgba(184, 145, 106, 0.08);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #b8916a;
          font-size: 1.25rem;
          transition: all 0.3s ease;
        }
        .promo-card:hover .promo-icon-wrapper {
          background: #b8916a;
          color: white;
          transform: scale(1.05);
        }
        .promo-title {
          font-family: 'Montserrat', 'Manrope', sans-serif;
          font-weight: 700;
          font-size: 1.125rem;
          color: #2d2a24;
        }
        .promo-description {
          color: #6b5f51;
          font-size: 0.875rem;
          line-height: 1.6;
        }
        .promo-day {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.25rem 0.75rem;
          background: rgba(184, 145, 106, 0.08);
          font-size: 0.75rem;
          font-weight: 600;
          color: #a07451;
        }
        .promo-valid {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.75rem;
          color: #8a7a68;
        }
        .promo-claim-btn {
          background: #b8916a;
          color: white;
          padding: 0.5rem 1.5rem;
          font-weight: 500;
          font-size: 0.813rem;
          transition: all 0.3s ease;
          border: none;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
        }
        .promo-claim-btn:hover {
          background: #a07451;
          transform: translateX(4px);
        }
        .promo-tag {
          position: absolute;
          top: 1rem;
          right: 1rem;
          padding: 0.25rem 0.75rem;
          background: rgba(184, 145, 106, 0.1);
          border: 1px solid rgba(227, 215, 203, 0.3);
          font-size: 0.688rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: #8a7a68;
        }
        @media (max-width: 768px) {
          .promo-title {
            font-size: 1rem;
          }
          .promo-description {
            font-size: 0.813rem;
          }
          .promo-discount-badge {
            padding: 0.75rem 1rem;
          }
          .promo-discount-badge .discount-number {
            font-size: 1.5rem;
          }
        }
        @media (max-width: 480px) {
          .promo-discount-badge .discount-number {
            font-size: 1.25rem;
          }
          .promo-discount-badge .discount-label {
            font-size: 0.688rem;
          }
        }
      `}</style>

      <section className="promo-section py-16 md:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12 md:mb-16">
            <div className="flex items-center gap-3 justify-center mb-3">
              <span className="w-8 h-0.5 bg-[#b8916a]"></span>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b8916a]">Promosi</span>
              <span className="w-8 h-0.5 bg-[#b8916a]"></span>
            </div>
            <h2 className="section-title text-3xl sm:text-4xl lg:text-5xl">
              Penawaran <span className="gradient-text">Yang Ada</span>
            </h2>
            <p className="text-sm text-[#8a7a68] mt-3 max-w-2xl mx-auto">
              Dapatkan penawaran menarik dan diskon spesial untuk berbagai layanan perawatan di Keina Lash Studio
            </p>
          </div>

          {/* Promo Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {promotions.map((promo) => (
              <div key={promo.id} className="promo-card">
                {/* Discount Badge */}
                <div className="promo-discount-badge p-4">
                  <span className="discount-number text-2xl font-bold">{promo.discount}</span>
                  <span className="discount-label text-xs uppercase tracking-wider opacity-80">Off</span>
                </div>
                
                {/* Content */}
                <div className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="promo-icon-wrapper">
                      <FontAwesomeIcon icon={promo.icon} />
                    </div>
                    <span className="promo-tag">{promo.category}</span>
                  </div>
                  
                  <h3 className="promo-title mb-2">{promo.title}</h3>
                  <p className="promo-description mb-4">{promo.description}</p>
                  
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="promo-day">
                      <FontAwesomeIcon icon={faCalendarAlt} className="text-[#b8916a]" />
                      {promo.day}
                    </span>
                    <span className="promo-valid">
                      <FontAwesomeIcon icon={faClock} className="text-[#b8916a]" />
                      Berlaku hingga {promo.validUntil}
                    </span>
                  </div>
                  
                  <Link 
                    to="/booking" 
                    className="promo-claim-btn"
                  >
                    Klaim Penawaran <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Decorative Divider */}
          <div className="mt-12 md:mt-16 flex justify-center">
            <div className="flex items-center gap-4">
              <div className="w-16 h-px bg-gradient-to-r from-transparent to-[#b8916a]"></div>
              <FontAwesomeIcon icon={faSpa} className="text-[#b8916a] text-sm opacity-50" />
              <div className="w-16 h-px bg-gradient-to-l from-transparent to-[#b8916a]"></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}