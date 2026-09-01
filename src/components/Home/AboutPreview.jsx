import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faChevronRight, 
  faSpa, 
  faLeaf, 
  faHeart, 
  faStar,
  faAward,
  faUsers,
  faClock,
  faArrowRight,
  faCheckCircle,
  faScissors,
  faPalette,
  faMagic
} from '@fortawesome/free-solid-svg-icons';

export default function AboutPreview() {
  const highlights = [
    'Premium lash & beauty services dengan standar internasional',
    'Mengutamakan kenyamanan dan kepuasan pelanggan',
    'Menggunakan produk berkualitas dan aman',
    'Tim profesional yang berpengalaman dan tersertifikasi'
  ];

  const services = [
    { icon: faScissors, name: 'Haircut & Styling' },
    { icon: faPalette, name: 'Hair Coloring' },
    { icon: faMagic, name: 'Perm & Texture' },
    { icon: faSpa, name: 'Hair Treatments' }
  ];

  return (
    <>
      <style>{`
        .about-section {
          background: linear-gradient(180deg, #ffffff 0%, #faf8ff 100%);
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
        .about-image-wrapper {
          position: relative;
          overflow: hidden;
          box-shadow: 0 20px 60px rgba(124, 58, 237, 0.15);
        }
        .about-image-wrapper::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(124, 58, 237, 0.1) 0%, transparent 50%);
          z-index: 1;
        }
        .about-image {
          width: 100%;
          height: 500px;
          object-fit: cover;
          transition: transform 0.6s ease;
        }
        .about-image-wrapper:hover .about-image {
          transform: scale(1.02);
        }
        .about-badge {
          position: absolute;
          bottom: 1.5rem;
          right: 1.5rem;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          padding: 0.75rem 1.25rem;
          box-shadow: 0 8px 24px rgba(0,0,0,0.1);
          border: 1px solid rgba(200, 200, 200, 0.3);
          z-index: 2;
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .about-badge-icon {
          width: 40px;
          height: 40px;
          background: linear-gradient(135deg, #7c3aed, #a855f7);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 1rem;
        }
        .about-badge-text {
          font-family: 'Montserrat', 'Manrope', sans-serif;
          font-weight: 700;
          font-size: 0.875rem;
          color: #2d2d2d;
          line-height: 1.2;
        }
        .about-badge-text small {
          display: block;
          font-weight: 400;
          font-size: 0.75rem;
          color: #888888;
        }
        .about-description {
          color: #6b5f51;
          line-height: 1.8;
        }
        .highlight-item {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          padding: 0.5rem 0;
          color: #4a4a4a;
          font-size: 0.938rem;
          line-height: 1.5;
          border-bottom: 1px solid rgba(200, 200, 200, 0.15);
        }
        .highlight-item:last-child {
          border-bottom: none;
        }
        .highlight-item svg {
          color: #7c3aed;
          font-size: 1rem;
          margin-top: 0.15rem;
          flex-shrink: 0;
        }
        .learn-more-btn {
          background: linear-gradient(135deg, #7c3aed, #a855f7);
          color: white;
          padding: 0.75rem 2rem;
          font-weight: 500;
          font-size: 0.875rem;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          border: none;
          box-shadow: 0 8px 25px rgba(124, 58, 237, 0.25);
        }
        .learn-more-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 35px rgba(124, 58, 237, 0.35);
          color: white;
        }
        .stat-box {
          background: white;
          padding: 1rem 1.5rem;
          box-shadow: 0 4px 20px rgba(0,0,0,0.04);
          border: 1px solid rgba(200, 200, 200, 0.2);
          transition: all 0.3s ease;
          text-align: center;
        }
        .stat-box:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 30px rgba(124, 58, 237, 0.12);
          border-color: #7c3aed;
        }
        .stat-number {
          font-family: 'Montserrat', 'Manrope', sans-serif;
          font-weight: 800;
          font-size: 2rem;
          color: #2d2d2d;
          letter-spacing: -0.02em;
        }
        .stat-label {
          font-size: 0.75rem;
          color: #888888;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .about-decoration {
          position: absolute;
          width: 200px;
          height: 200px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(124, 58, 237, 0.08) 0%, transparent 70%);
          top: -50px;
          right: -50px;
          z-index: 0;
        }
        .service-tag {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.4rem 1rem;
          background: #f7f5ff;
          border: 1px solid #e8e0ff;
          font-size: 0.813rem;
          color: #4a4a4a;
          transition: all 0.3s ease;
        }
        .service-tag:hover {
          background: linear-gradient(135deg, #7c3aed, #a855f7);
          border-color: #7c3aed;
          color: white;
          transform: translateY(-2px);
        }
        .service-tag svg {
          color: #7c3aed;
          transition: color 0.3s ease;
        }
        .service-tag:hover svg {
          color: white;
        }
        @media (max-width: 1024px) {
          .about-image {
            height: 400px;
          }
        }
        @media (max-width: 768px) {
          .about-image {
            height: 300px;
          }
          .about-badge {
            bottom: 1rem;
            right: 1rem;
            padding: 0.5rem 1rem;
          }
          .about-badge-icon {
            width: 32px;
            height: 32px;
            font-size: 0.75rem;
          }
          .about-badge-text {
            font-size: 0.75rem;
          }
          .stat-number {
            font-size: 1.5rem;
          }
          .highlight-item {
            font-size: 0.875rem;
          }
          .service-tag {
            font-size: 0.75rem;
            padding: 0.3rem 0.75rem;
          }
        }
        @media (max-width: 480px) {
          .about-image {
            height: 220px;
          }
        }
      `}</style>

      <section className="about-section py-16 md:py-20 lg:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12 md:mb-16" data-aos="fade-up">
            <div className="flex items-center gap-3 justify-center mb-3">
              <span className="w-8 h-0.5 bg-[#7c3aed]"></span>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7c3aed]">About Us</span>
              <span className="w-8 h-0.5 bg-[#7c3aed]"></span>
            </div>
            <h2 className="section-title text-3xl sm:text-4xl lg:text-5xl">
              Keina <span className="gradient-text">Lash Studio</span>
            </h2>
            <p className="text-sm text-[#888888] mt-3 max-w-2xl mx-auto">
              Where Health & Beauty Meets — Pengalaman perawatan terbaik untuk Anda
            </p>
          </div>

          {/* Main Content - Image on Right, Text on Left */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            {/* Text Content - Left */}
            <div data-aos="fade-right">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">✨</span>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7c3aed]">Tentang Keina Lash Studio</span>
              </div>
              
              <h3 className="section-title text-2xl sm:text-3xl mb-4">
                <span className="gradient-text">Pengalaman</span> Perawatan Premium
              </h3>
              
              <p className="about-description text-sm sm:text-base">
                Keina Lash Studio hadir sebagai destinasi perawatan kecantikan premium yang menggabungkan 
                keahlian profesional dengan pengalaman relaksasi terbaik. Kami berkomitmen untuk memberikan 
                layanan berkualitas tinggi yang dirancang khusus untuk memenuhi kebutuhan setiap pelanggan.
              </p>
              
              {/* Highlights */}
              <div className="space-y-1 mt-4 mb-6" data-aos="fade-up" data-aos-delay="150">
                {highlights.map((item, index) => (
                  <div key={index} className="highlight-item">
                    <FontAwesomeIcon icon={faCheckCircle} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Service Tags */}
              <div className="flex flex-wrap gap-2 mt-4">
                {services.map((service, index) => (
                  <span key={index} className="service-tag">
                    <FontAwesomeIcon icon={service.icon} />
                    {service.name}
                  </span>
                ))}
              </div>

              <div className="mt-4 p-4 bg-[#f7f5ff] border-l-4 border-[#7c3aed]">
                <p className="text-sm font-medium text-[#4a4a4a]">
                  "Memberikan pengalaman perawatan terbaik dengan hasil yang memuaskan adalah 
                  komitmen utama kami untuk setiap pelanggan."
                </p>
              </div>

              <p className="about-description text-sm sm:text-base mt-4">
                Dengan tim profesional yang berpengalaman dan produk berkualitas premium, 
                Keina Lash Studio siap memberikan layanan terbaik untuk mendukung kecantikan 
                dan kepercayaan diri Anda.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/about" className="learn-more-btn">
                  <FontAwesomeIcon icon={faLeaf} /> Selengkapnya
                </Link>
                <Link to="/treatment" className="inline-flex items-center gap-2 text-sm font-medium text-[#888888] hover:text-[#7c3aed] transition px-4 py-2 border border-[#e0e0e0] hover:border-[#7c3aed]">
                  <FontAwesomeIcon icon={faScissors} className="text-[#7c3aed]" /> Lihat Layanan
                </Link>
              </div>
            </div>

            {/* Image - Right with sharp corners */}
            <div className="about-image-wrapper relative" data-aos="fade-left" data-aos-delay="100">
              <img 
                src="https://images.unsplash.com/photo-1580618672591-eb180b1a973f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Keina Lash Studio"
                className="about-image"
                loading="lazy"
              />
              <div className="about-decoration"></div>
              <div className="about-badge">
                <div className="about-badge-icon">
                  <FontAwesomeIcon icon={faStar} />
                </div>
                <div className="about-badge-text">
                  Premium Beauty
                  <small>Terpercaya & Berkualitas</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}