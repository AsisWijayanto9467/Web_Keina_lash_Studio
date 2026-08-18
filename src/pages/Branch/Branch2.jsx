import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faSpa, 
  faStoreAlt, 
  faPhoneAlt, 
  faMapMarkerAlt,
  faClock,
  faArrowLeft,
  faEnvelope,
  faChevronRight,
  faScissors,
  faCut,
  faWater,
  faFire,
  faSnowflake,
  faWind,
  faMagic,
  faPaintBrush,
  faGem,
  faHandSparkles,
  faEye,
  faFeather,
  faLeaf,
  faStar
} from '@fortawesome/free-solid-svg-icons';
// Import dari free-brands-svg-icons
import { faWhatsapp, faInstagram } from '@fortawesome/free-brands-svg-icons';

export default function Branch2() {
  const branchData = {
    name: "Anata Arcamanik",
    address: "Jl. Golf Timur IV No. 20, Bandung",
    phone: "0815 6073 3000",
    hours: "08.00 - 20.30",
    email: "arcamanik@keinalash.com",
    instagram: "@anata_arcamanik",
    whatsapp: "6281560733000",
    mapLink: "https://goo.gl/maps/example2",
    image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d253839.21602907705!2d106.80138712384386!3d-6.229728480749608!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3d9e1a87a5b%3A0x9a4f87f0edda8c1d!2sJakarta!5e0!3m2!1sen!2sid!4v1700000000000"
  };

  // Kategori layanan
  const serviceCategories = [
    {
      name: "Hair Treatment",
      icon: faScissors,
      services: ["Cuci Blow", "Haircut", "Curly", "Hair Up Styling", "Laminating", "Highlight/Bleaching", "Keratin"]
    },
    {
      name: "Face Treatment",
      icon: faStar,
      services: ["Facial", "Totok Aura"]
    },
    {
      name: "Body Treatment",
      icon: faSpa,
      services: ["Ratus Angel", "Body Bleaching", "Breast Treatment"]
    },
    {
      name: "Hair Care",
      icon: faWater,
      services: ["Sanggul", "Hair Mask", "Creambath", "Hair Spa", "Rebonding", "Smoothing"]
    },
    {
      name: "Perm & Coloring",
      icon: faFire,
      services: ["Kperm", "Cold Perm", "Hair Coloring", "After Coloring"]
    },
    {
      name: "Special Treatment",
      icon: faGem,
      services: ["BondKind Treatment", "Anti Dandruff", "Foot Stone", "Waxing"]
    },
    {
      name: "Nail & Beauty",
      icon: faHandSparkles,
      services: ["Manicure & Pedicure", "Eyelash Extension", "Make Up"]
    }
  ];

  return (
    <>
      <style>{`
        .branch-detail-page {
          background: #ffffff;
          min-height: 100vh;
        }
        
        .branch-container {
          max-width: 100%;
          margin: 0 auto;
          padding: 0;
        }
        
        /* Hero Section - Full width */
        .branch-hero-wrapper {
          position: relative;
          width: 100%;
          overflow: hidden;
        }
        
        .branch-hero {
          position: relative;
          width: 100%;
          height: 580px;
          overflow: hidden;
        }
        
        .branch-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        
        .branch-hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(26, 21, 16, 0.7) 0%, rgba(0, 0, 0, 0.4) 100%);
          display: flex;
          flex-direction: column;
          padding: 2rem 3rem;
        }
        
        .branch-hero-content {
          max-width: 1200px;
          margin: 0 auto;
          width: 100%;
          padding: 0 1.5rem;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          height: 100%;
        }
        
        /* Breadcrumb di dalam gambar - di bagian atas */
        .hero-breadcrumb {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.813rem;
          color: rgba(255,255,255,0.7);
          margin-bottom: 2rem;
          padding-top: 1rem;
        }
        
        .hero-breadcrumb a {
          color: rgba(255,255,255,0.7);
          text-decoration: none;
          transition: color 0.3s;
        }
        
        .hero-breadcrumb a:hover {
          color: #b8916a;
        }
        
        .hero-breadcrumb .current {
          color: #ffffff;
        }
        
        .hero-breadcrumb .separator {
          font-size: 0.6rem;
          color: rgba(255,255,255,0.3);
        }
        
        /* Flex layout untuk konten utama - di bawah */
        .hero-main-content {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          flex-wrap: wrap;
          gap: 1.5rem;
          margin-top: auto;
        }
        
        .hero-left {
          flex: 1;
          min-width: 280px;
        }
        
        .hero-right {
          flex-shrink: 0;
        }
        
        .branch-title {
          font-family: 'Montserrat', 'Manrope', sans-serif;
          font-weight: 700;
          font-size: 3.2rem;
          color: #ffffff;
          letter-spacing: -0.02em;
          margin-bottom: 0.75rem;
          text-shadow: 0 4px 20px rgba(0,0,0,0.3);
        }
        
        .branch-details-horizontal {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.75rem 1rem;
          font-size: 0.938rem;
          color: rgba(255,255,255,0.9);
        }
        
        .branch-details-horizontal .divider {
          color: rgba(255,255,255,0.3);
          font-size: 1rem;
        }
        
        .branch-details-horizontal .detail-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        
        .branch-details-horizontal .detail-item svg {
          color: #b8916a;
          font-size: 0.9rem;
        }
        
        .branch-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
        }
        
        .btn-primary {
          background: #b8916a;
          color: white;
          padding: 0.9rem 2.5rem;
          font-weight: 600;
          font-size: 0.875rem;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          border: none;
          box-shadow: 0 8px 25px rgba(184, 145, 106, 0.3);
          letter-spacing: 0.05em;
          border-radius: 0;
          cursor: pointer;
          text-decoration: none;
        }
        
        .btn-primary:hover {
          background: #a07451;
          transform: translateY(-2px);
          box-shadow: 0 12px 35px rgba(184, 145, 106, 0.4);
          color: white;
        }
        
        .btn-outline {
          border: 1.5px solid rgba(255,255,255,0.6);
          color: #ffffff;
          padding: 0.9rem 2.5rem;
          font-weight: 600;
          font-size: 0.875rem;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: transparent;
          letter-spacing: 0.05em;
          border-radius: 0;
          cursor: pointer;
          text-decoration: none;
        }
        
        .btn-outline:hover {
          background: rgba(255,255,255,0.15);
          border-color: #ffffff;
          color: white;
          transform: translateY(-2px);
        }
        
        /* Services Section */
        .services-section {
          padding: 4rem 1.5rem;
          max-width: 1200px;
          margin: 0 auto;
        }
        
        .services-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }
        
        .services-line {
          width: 40px;
          height: 2px;
          background: #b8916a;
        }
        
        .services-label {
          font-size: 0.7rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.2em;
          color: #b8916a;
        }
        
        .services-title {
          font-family: 'Montserrat', 'Manrope', sans-serif;
          font-weight: 700;
          font-size: 1.8rem;
          color: #1a1510;
          margin-bottom: 0.5rem;
        }
        
        .services-title .text-gold {
          color: #b8916a;
        }
        
        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1.5rem;
        }
        
        .service-category {
          background: #f8f6f3;
          padding: 1.5rem;
          transition: all 0.3s ease;
        }
        
        .service-category:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.06);
        }
        
        .category-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.75rem;
          padding-bottom: 0.5rem;
          border-bottom: 2px solid #e8e0d8;
        }
        
        .category-icon {
          color: #b8916a;
          font-size: 1.1rem;
          width: 24px;
        }
        
        .category-name {
          font-family: 'Montserrat', 'Manrope', sans-serif;
          font-weight: 700;
          font-size: 0.95rem;
          color: #1a1510;
        }
        
        .service-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }
        
        .service-tag {
          font-size: 0.8rem;
          color: #555555;
          padding: 0.2rem 0.6rem;
          background: white;
          border: 1px solid #e8e0d8;
          transition: all 0.3s ease;
        }
        
        .service-tag:hover {
          background: #b8916a;
          color: white;
          border-color: #b8916a;
        }
        
        /* Maps Section - Full width */
        .maps-section {
          width: 100%;
          padding: 0 0 4rem;
        }
        
        .maps-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1.5rem;
        }
        
        .maps-title {
          font-family: 'Montserrat', 'Manrope', sans-serif;
          font-weight: 700;
          font-size: 1.8rem;
          color: #1a1510;
          margin-bottom: 1.5rem;
        }
        
        .maps-title .text-gold {
          color: #b8916a;
        }
        
        .branch-map-wrapper {
          width: 100%;
          position: relative;
          overflow: hidden;
        }
        
        .branch-map {
          width: 100%;
          height: 420px;
          background: #f0f0f0;
          border: none;
          display: block;
        }
        
        /* Decorative Divider */
        .decorative-divider {
          margin-top: 1rem;
          display: flex;
          justify-content: center;
          padding: 0 1.5rem;
          max-width: 1200px;
          margin-left: auto;
          margin-right: auto;
        }
        
        @media (max-width: 1024px) {
          .branch-hero {
            height: 500px;
          }
          .branch-title {
            font-size: 2.8rem;
          }
          .branch-hero-overlay {
            padding: 2rem;
          }
          .branch-map {
            height: 380px;
          }
        }
        
        @media (max-width: 768px) {
          .branch-hero {
            height: 440px;
          }
          .branch-title {
            font-size: 2.2rem;
          }
          .branch-hero-overlay {
            padding: 1.5rem;
          }
          .branch-hero-content {
            padding: 0 0.5rem;
          }
          .hero-main-content {
            flex-direction: column;
            align-items: flex-start;
          }
          .hero-right {
            width: 100%;
          }
          .branch-actions {
            flex-direction: column;
            width: 100%;
          }
          .branch-actions a {
            width: 100%;
            justify-content: center;
          }
          .branch-details-horizontal {
            font-size: 0.8rem;
            gap: 0.5rem;
          }
          .services-section {
            padding: 3rem 1rem;
          }
          .services-title {
            font-size: 1.4rem;
          }
          .services-grid {
            grid-template-columns: 1fr 1fr;
          }
          .service-category {
            padding: 1rem;
          }
          .hero-breadcrumb {
            font-size: 0.75rem;
            margin-bottom: 1rem;
          }
          .maps-section {
            padding: 0 0 3rem;
          }
          .maps-container {
            padding: 0 1rem;
          }
          .maps-title {
            font-size: 1.4rem;
          }
          .branch-map {
            height: 300px;
          }
          .decorative-divider {
            padding: 0 1rem;
          }
        }
        
        @media (max-width: 480px) {
          .branch-hero {
            height: 380px;
          }
          .branch-title {
            font-size: 1.6rem;
          }
          .branch-hero-overlay {
            padding: 1rem;
          }
          .branch-details-horizontal {
            font-size: 0.7rem;
            flex-direction: column;
            align-items: flex-start;
            gap: 0.25rem;
          }
          .branch-details-horizontal .divider {
            display: none;
          }
          .branch-actions {
            flex-direction: column;
            width: 100%;
          }
          .branch-actions a {
            width: 100%;
            justify-content: center;
          }
          .btn-primary,
          .btn-outline {
            padding: 0.7rem 1.5rem;
            font-size: 0.813rem;
          }
          .services-section {
            padding: 2rem 0.75rem;
          }
          .services-grid {
            grid-template-columns: 1fr;
          }
          .service-category {
            padding: 0.875rem;
          }
          .hero-breadcrumb {
            font-size: 0.7rem;
          }
          .hero-breadcrumb .separator {
            font-size: 0.5rem;
          }
          .maps-section {
            padding: 0 0 2rem;
          }
          .maps-container {
            padding: 0 0.75rem;
          }
          .maps-title {
            font-size: 1.2rem;
          }
          .branch-map {
            height: 220px;
          }
          .decorative-divider {
            padding: 0 0.75rem;
          }
        }
      `}</style>

      <div className="branch-detail-page">
        <div className="branch-container">
          {/* Hero Section - Full width dengan overlay */}
          <div className="branch-hero-wrapper">
            <div className="branch-hero">
              <img 
                src={branchData.image}
                alt={branchData.name}
                className="branch-image"
                loading="lazy"
              />
              <div className="branch-hero-overlay">
                <div className="branch-hero-content">
                  {/* Breadcrumb di dalam gambar - di bagian atas */}
                  <div className="hero-breadcrumb">
                    <Link to="/">Home</Link>
                    <span className="separator">
                      <FontAwesomeIcon icon={faChevronRight} />
                    </span>
                    <span className="current">Anata Arcamanik</span>
                  </div>

                  {/* Main Content - Flex Layout - di bagian bawah */}
                  <div className="hero-main-content">
                    <div className="hero-left">
                      <h1 className="branch-title">{branchData.name}</h1>
                      
                      <div className="branch-details-horizontal">
                        <span className="detail-item">
                          <FontAwesomeIcon icon={faMapMarkerAlt} />
                          {branchData.address}
                        </span>
                        <span className="divider">|</span>
                        <span className="detail-item">
                          <FontAwesomeIcon icon={faClock} />
                          {branchData.hours}
                        </span>
                        <span className="divider">|</span>
                        <span className="detail-item">
                          <FontAwesomeIcon icon={faPhoneAlt} />
                          {branchData.phone}
                        </span>
                      </div>
                    </div>

                    <div className="hero-right">
                      <div className="branch-actions">
                        <a 
                          href={`https://wa.me/${branchData.whatsapp}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary"
                        >
                          <FontAwesomeIcon icon={faWhatsapp} /> Book Now
                        </a>
                        <a 
                          href={branchData.mapLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-outline"
                        >
                          <FontAwesomeIcon icon={faMapMarkerAlt} /> Get Direction
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Services Section - Di bawah Hero */}
          <div className="services-section">
            <div className="services-header">
              <span className="services-line"></span>
              <span className="services-label">Our Services</span>
            </div>
            <h2 className="services-title">
              Layanan di <span className="text-gold">{branchData.name}</span>
            </h2>

            <div className="services-grid">
              {serviceCategories.map((category, index) => (
                <div key={index} className="service-category">
                  <div className="category-header">
                    <FontAwesomeIcon icon={category.icon} className="category-icon" />
                    <span className="category-name">{category.name}</span>
                  </div>
                  <div className="service-list">
                    {category.services.map((service, idx) => (
                      <span key={idx} className="service-tag">{service}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Maps Section - Full width dengan batas max-width */}
          <div className="maps-section">
            <div className="maps-container">
              <h2 className="maps-title">
                Lokasi <span className="text-gold">{branchData.name}</span>
              </h2>

              <div className="branch-map-wrapper">
                <iframe 
                  src={branchData.mapEmbed}
                  className="branch-map"
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Branch Location Map"
                ></iframe>
              </div>
            </div>
          </div>

          {/* Decorative Divider */}
          <div className="decorative-divider">
            <div className="flex items-center gap-4">
              <div className="w-16 h-px bg-gradient-to-r from-transparent to-[#b8916a]"></div>
              <FontAwesomeIcon icon={faSpa} className="text-[#b8916a] text-sm opacity-50" />
              <div className="w-16 h-px bg-gradient-to-l from-transparent to-[#b8916a]"></div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}