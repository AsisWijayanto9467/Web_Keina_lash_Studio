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

export default function Branch1() {
  const branchData = {
    name: "KEINA LASH STUDIO",
    description: "(Eyelash Extension Karanganyar & NAIL ART)",
    address: "Celengan, rt03/07, Celengan, Kaling, Kec. Tasikmadu, Kabupaten Karanganyar, Jawa Tengah 57722",
    phone: "0858-4801-2070",
    hours: "09.00 - 21.00",
    email: "iyunyuni100@gmail.com",
    instagram: "@keina.lash.studio",
    whatsapp: "6285848012070",
    mapLink: "https://maps.app.goo.gl/k12dZsHNCkFvfrbbA",
    image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2451.9471547482262!2d110.92797234033449!3d-7.555585598860012!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a19419b4f6623%3A0xbd917ead493141!2sKEINA%20LASH%20STUDIO%20(Eyelash%20Extension%20Karanganyar%20%26%20NAIL%20ART)!5e0!3m2!1sid!2sid!4v1788584719760!5m2!1sid!2sid"
  };

  // Kategori layanan
  const serviceCategories = [
    {
      name: "Hair Treatment",
      icon: faScissors,
      services: ["Cuci Kering", "Catok Saja", "Cuci Catok", "Smoting", "Colloring", "Hair Mask", "+ Vitamin Serum", "+ Hairtonik"]
    },
    {
      name: "Eyelash Extension",
      icon: faEye,
      services: ["Korean Natural", "Natural", "Medium", "Volume", "Dobel Volume", "Natural Anime", "Medium Anime", "Volume Anime", "Natural Cat Eye", "Medium Cat Eye", "Volume Cat Eye", "Bulu Y Lash", "Bulu W Lash", "3D Lash", "5D Lash", "Remove"]
    },
    {
      name: "Nail Treatment",
      icon: faHandSparkles,
      services: ["Nail Gel Polos", "Nail Polos Mix Gliter", "Nail Full Cat Eye", "Nail Desain", "Nail Kaki Polos", "Nail Kaki Mix Gliter", "Nail Kaki Desain", "Fake Nail", "Remove"]
    },
    {
      name: "Waxing Treatment",
      icon: faWind,
      services: ["Waxing Ketiak", "Waxing Tangan", "Waxing Kaki", "Waxing Brazilla", "Waxing Full Body"]
    },
    {
      name: "Dental Treatment",
      icon: faStar,
      services: ["Behel Fashion", "Cekup Behel Fashion", "Behel Orto Perawatan", "Cekup Behel Orto", "Veneer Natural White", "Gigi Kelinci", "Gigi Gingsul", "Tambal Gigi", "Diamond Gigi"]
    }
  ];

  return (
    <>
      <style>{`
        .branch-detail-page {
          background: linear-gradient(135deg, #faf5ff 0%, #f3e8ff 50%, #ede9fe 100%);
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }
        
        .branch-container {
          max-width: 100%;
          margin: 0 auto;
          padding: 0;
          flex: 1;
          width: 100%;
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
          display: block;
        }
        
        .branch-hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to bottom, rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.1) 50%, rgba(0, 0, 0, 0.7) 100%);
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
          color: rgba(255,255,255,0.85);
          margin-bottom: 2rem;
          padding-top: 1rem;
        }
        
        .hero-breadcrumb a {
          color: rgba(255,255,255,0.85);
          text-decoration: none;
          transition: color 0.3s;
        }
        
        .hero-breadcrumb a:hover {
          color: #c4b5fd;
        }
        
        .hero-breadcrumb .current {
          color: #ffffff;
          font-weight: 600;
        }
        
        .hero-breadcrumb .separator {
          font-size: 0.6rem;
          color: rgba(255,255,255,0.5);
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
          margin-bottom: 0.5rem;
          text-shadow: 0 4px 20px rgba(0,0,0,0.5);
          line-height: 1.1;
        }
        
        .branch-description {
          font-size: 0.9rem;
          color: rgba(255,255,255,0.8);
          margin-bottom: 1rem;
          font-weight: 400;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          font-family: 'Montserrat', 'Manrope', sans-serif;
        }
        
        .branch-details-horizontal {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.75rem 1rem;
          font-size: 0.938rem;
          color: rgba(255,255,255,0.95);
        }
        
        .branch-details-horizontal .divider {
          color: rgba(255,255,255,0.4);
          font-size: 1rem;
        }
        
        .branch-details-horizontal .detail-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        
        .branch-details-horizontal .detail-item svg {
          color: #c4b5fd;
          font-size: 0.9rem;
        }
        
        .branch-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
        }
        
        .btn-primary {
          background: #7c3aed;
          color: white;
          padding: 0.9rem 2.5rem;
          font-weight: 600;
          font-size: 0.875rem;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          border: none;
          box-shadow: 0 8px 25px rgba(124, 58, 237, 0.3);
          letter-spacing: 0.05em;
          border-radius: 0;
          cursor: pointer;
          text-decoration: none;
        }
        
        .btn-primary:hover {
          background: #6d28d9;
          transform: translateY(-2px);
          box-shadow: 0 12px 35px rgba(124, 58, 237, 0.4);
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
          background: #7c3aed;
        }
        
        .services-label {
          font-size: 0.7rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.2em;
          color: #7c3aed;
        }
        
        .services-title {
          font-family: 'Montserrat', 'Manrope', sans-serif;
          font-weight: 700;
          font-size: 1.8rem;
          color: #1a1510;
          margin-bottom: 2rem;
        }
        
        .services-title .text-purple {
          color: #7c3aed;
        }
        
        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1.5rem;
        }
        
        .service-category {
          background: #faf5ff;
          padding: 1.5rem;
          transition: all 0.3s ease;
          border: 1px solid #ede9fe;
        }
        
        .service-category:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 25px rgba(124, 58, 237, 0.1);
        }
        
        .category-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.75rem;
          padding-bottom: 0.5rem;
          border-bottom: 2px solid #ede9fe;
        }
        
        .category-icon {
          color: #7c3aed;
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
          border: 1px solid #ede9fe;
          transition: all 0.3s ease;
        }
        
        .service-tag:hover {
          background: #7c3aed;
          color: white;
          border-color: #7c3aed;
        }
        
        /* Maps Section - Full width */
        .maps-section {
          width: 100%;
          padding: 0 0 0;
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
        
        .maps-title .text-purple {
          color: #7c3aed;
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
          margin-top: 4rem;
          margin-bottom: 4rem;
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
            height: 400px;
          }
          .branch-title {
            font-size: 2rem;
          }
          .branch-description {
            font-size: 0.7rem;
            margin-bottom: 0.75rem;
          }
          .branch-hero-overlay {
            padding: 1.25rem;
          }
          .branch-hero-content {
            padding: 0 0.25rem;
          }
          .hero-main-content {
            flex-direction: column;
            align-items: flex-start;
            gap: 1rem;
          }
          .hero-right {
            width: 100%;
          }
          .branch-actions {
            flex-direction: row;
            width: 100%;
            gap: 0.5rem;
          }
          .branch-actions a {
            flex: 1;
            padding: 0.7rem 1rem;
            font-size: 0.75rem;
            justify-content: center;
          }
          .branch-details-horizontal {
            font-size: 0.75rem;
            gap: 0.5rem;
          }
          .services-section {
            padding: 2.5rem 1rem;
          }
          .services-title {
            font-size: 1.3rem;
          }
          .services-grid {
            grid-template-columns: 1fr;
            gap: 1rem;
          }
          .service-category {
            padding: 1rem;
          }
          .hero-breadcrumb {
            font-size: 0.7rem;
            margin-bottom: 1rem;
          }
          .maps-container {
            padding: 0 1rem;
          }
          .maps-title {
            font-size: 1.3rem;
          }
          .branch-map {
            height: 250px;
          }
          .decorative-divider {
            margin-top: 3rem;
            margin-bottom: 3rem;
            padding: 0 1rem;
          }
        }
        
        @media (max-width: 480px) {
          .branch-hero {
            height: 350px;
          }
          .branch-title {
            font-size: 1.5rem;
            margin-bottom: 0.25rem;
          }
          .branch-description {
            font-size: 0.6rem;
            letter-spacing: 0.02em;
            margin-bottom: 0.5rem;
          }
          .branch-hero-overlay {
            padding: 1rem;
          }
          .branch-hero-content {
            padding: 0;
          }
          .hero-breadcrumb {
            font-size: 0.65rem;
            margin-bottom: 0.75rem;
            padding-top: 0.5rem;
          }
          .hero-breadcrumb .separator {
            font-size: 0.45rem;
          }
          .hero-main-content {
            gap: 0.75rem;
          }
          .branch-details-horizontal {
            font-size: 0.65rem;
            flex-direction: column;
            align-items: flex-start;
            gap: 0.35rem;
          }
          .branch-details-horizontal .divider {
            display: none;
          }
          .branch-details-horizontal .detail-item {
            gap: 0.35rem;
          }
          .branch-details-horizontal .detail-item svg {
            font-size: 0.7rem;
          }
          .branch-actions {
            flex-direction: row;
            width: 100%;
            gap: 0.4rem;
          }
          .branch-actions a {
            flex: 1;
            padding: 0.6rem 0.75rem;
            font-size: 0.7rem;
            gap: 0.35rem;
          }
          .btn-primary,
          .btn-outline {
            padding: 0.6rem 0.75rem;
            font-size: 0.7rem;
          }
          .services-section {
            padding: 2rem 0.75rem;
          }
          .services-grid {
            grid-template-columns: 1fr;
            gap: 0.875rem;
          }
          .service-category {
            padding: 0.875rem;
          }
          .category-name {
            font-size: 0.85rem;
          }
          .category-icon {
            font-size: 0.9rem;
            width: 20px;
          }
          .service-tag {
            font-size: 0.7rem;
            padding: 0.15rem 0.5rem;
          }
          .maps-container {
            padding: 0 0.75rem;
          }
          .maps-title {
            font-size: 1.1rem;
          }
          .branch-map {
            height: 200px;
          }
          .decorative-divider {
            margin-top: 2.5rem;
            margin-bottom: 2.5rem;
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
                    <span className="current">KEINA LASH STUDIO</span>
                  </div>

                  {/* Main Content - Flex Layout - di bagian bawah */}
                  <div className="hero-main-content">
                    <div className="hero-left">
                      <h1 className="branch-title">{branchData.name}</h1>
                      
                      <p className="branch-description">{branchData.description}</p>
                      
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
              Layanan di <span className="text-purple">{branchData.name}</span>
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
                Lokasi <span className="text-purple">{branchData.name}</span>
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
              <div className="w-16 h-px bg-gradient-to-r from-transparent to-[#7c3aed]"></div>
              <FontAwesomeIcon icon={faSpa} className="text-[#7c3aed] text-sm opacity-50" />
              <div className="w-16 h-px bg-gradient-to-l from-transparent to-[#7c3aed]"></div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}