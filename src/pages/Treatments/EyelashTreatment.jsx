import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faSpa, 
  faLeaf, 
  faStar,
  faEye,
  faMagic,
  faHandSparkles,
  faGem,
  faFeather,
  faWandMagicSparkles,
  faCrown,
  faDroplet,
  faClock,
  faUser,
  faThumbsUp
} from '@fortawesome/free-solid-svg-icons';
import AOS from 'aos';
import 'aos/dist/aos.css';

// Export data untuk digunakan di ServiceDetail
export const eyelashServices = [
  {
    id: 1,
    type: 'eyelash',
    name: "Classic Lash Extension",
    price: "Rp 350.000",
    image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    icon: faEye,
    description: "Lash extension klasik dengan hasil natural dan elegan. Setiap bulu mata dipasang secara hati-hati untuk memberikan tampilan mata yang lebih segar dan menarik.",
    duration: "60 - 90 menit",
    therapist: "Lash artist profesional",
    product: "Bulu mata premium berkualitas",
    rating: 4.9,
    totalReviews: 156,
    salonName: "May May Salon"
  },
  {
    id: 2,
    type: 'eyelash',
    name: "Volume Lash Extension",
    price: "Rp 500.000",
    image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    icon: faMagic,
    description: "Lash extension volume dengan tampilan yang lebih tebal dan dramatis. Menggunakan teknik fanning untuk hasil yang maksimal dan tahan lama.",
    duration: "90 - 120 menit",
    therapist: "Lash artist profesional",
    product: "Bulu mata volume premium",
    rating: 4.8,
    totalReviews: 103,
    salonName: "May May Salon"
  },
  {
    id: 3,
    type: 'eyelash',
    name: "Mega Volume Lash",
    price: "Rp 650.000",
    image: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    icon: faStar,
    description: "Lash extension mega volume untuk tampilan bulu mata yang sangat penuh dan glamor. Menggunakan teknik khusus untuk hasil yang maksimal.",
    duration: "120 - 150 menit",
    therapist: "Lash artist senior",
    product: "Bulu mata mega volume premium",
    rating: 4.9,
    totalReviews: 78,
    salonName: "May May Salon"
  },
  {
    id: 4,
    type: 'eyelash',
    name: "Lash Lift & Tint",
    price: "Rp 300.000",
    image: "https://images.unsplash.com/photo-1522338436074-7da97006c9c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    icon: faWandMagicSparkles,
    description: "Perawatan lash lift dan tint untuk memberikan efek bulu mata yang lebih panjang, lentik, dan berwarna gelap tanpa perlu ekstensi.",
    duration: "60 - 75 menit",
    therapist: "Lash artist profesional",
    product: "Produk lash lift premium",
    rating: 4.7,
    totalReviews: 92,
    salonName: "May May Salon"
  },
  {
    id: 5,
    type: 'eyelash',
    name: "Lash Refill",
    price: "Rp 180.000",
    image: "https://images.unsplash.com/photo-1567604101272-92f9f1c9fea0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    icon: faHandSparkles,
    description: "Pengisian ulang lash extension untuk menjaga tampilan tetap sempurna. Dilakukan dengan hati-hati untuk hasil yang natural.",
    duration: "45 - 60 menit",
    therapist: "Lash artist profesional",
    product: "Bulu mata premium",
    rating: 4.8,
    totalReviews: 134,
    salonName: "May May Salon"
  },
  {
    id: 6,
    type: 'eyelash',
    name: "Lash Removal",
    price: "Rp 120.000",
    image: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    icon: faDroplet,
    description: "Pengangkatan lash extension dengan aman dan tanpa merusak bulu mata asli. Menggunakan produk khusus untuk hasil yang optimal.",
    duration: "30 - 45 menit",
    therapist: "Lash artist profesional",
    product: "Lash remover premium",
    rating: 4.6,
    totalReviews: 67,
    salonName: "May May Salon"
  },
  {
    id: 7,
    type: 'eyelash',
    name: "Lash Extension Premium",
    price: "Rp 750.000",
    image: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    icon: faCrown,
    description: "Lash extension premium dengan bulu mata berkualitas tertinggi. Menggunakan bahan silk mink yang lembut dan tahan lama.",
    duration: "90 - 120 menit",
    therapist: "Lash artist senior",
    product: "Bulu mata silk mink premium",
    rating: 5.0,
    totalReviews: 45,
    salonName: "May May Salon"
  },
  {
    id: 8,
    type: 'eyelash',
    name: "Lash & Brow Combo",
    price: "Rp 450.000",
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    icon: faFeather,
    description: "Paket lengkap perawatan bulu mata dan alis. Termasuk lash extension dan brow shaping untuk tampilan yang sempurna.",
    duration: "120 - 150 menit",
    therapist: "Lash & brow artist",
    product: "Produk premium lash & brow",
    rating: 4.9,
    totalReviews: 56,
    salonName: "May May Salon"
  }
];

export default function EyelashTreatment() {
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
        .eyelash-treatment-page {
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
        
        /* Service Item - Tanpa Card, Tanpa Border Radius */
        .service-item {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
          padding: 0;
          transition: all 0.3s ease;
          border: none;
          background: transparent;
          cursor: pointer;
          text-decoration: none;
          position: relative;
        }
        
        .service-item:hover {
          transform: translateY(-4px);
        }
        
        .service-image-wrapper {
          width: 100%;
          overflow: hidden;
          margin-bottom: 0.75rem;
          position: relative;
          border-radius: 0;
        }
        
        .service-image {
          width: 100%;
          height: 240px;
          object-fit: cover;
          transition: transform 0.5s ease;
          border: none;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
        }
        
        .service-item:hover .service-image {
          transform: scale(1.03);
        }
        
        .service-name {
          font-family: 'Montserrat', 'Manrope', sans-serif;
          font-weight: 700;
          font-size: 1rem;
          color: #1a1510;
          margin-bottom: 0.15rem;
          letter-spacing: -0.01em;
          text-align: left;
          transition: color 0.3s ease;
        }
        
        .service-item:hover .service-name {
          color: #7c3aed;
        }
        
        .service-price {
          font-family: 'Montserrat', 'Manrope', sans-serif;
          font-weight: 500;
          font-size: 0.9rem;
          color: #7c3aed;
          text-align: left;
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
          .service-image {
            height: 200px;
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
          .service-image {
            height: 180px;
          }
          .service-name {
            font-size: 0.9rem;
          }
          .service-price {
            font-size: 0.8rem;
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
          .service-image {
            height: 150px;
          }
          .service-name {
            font-size: 0.8rem;
          }
          .service-price {
            font-size: 0.75rem;
          }
        }
      `}</style>

      <div className="eyelash-treatment-page">
        {/* HERO SECTION - Gambar di Atas dengan Judul */}
        <section className="relative">
          <div className="hero-image-wrapper" data-aos="fade-in">
            <img 
              src="https://images.unsplash.com/photo-1580618672591-eb180b1a973f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
              alt="Eyelash Treatment Services"
              className="hero-image"
              loading="lazy"
            />
            <div className="hero-overlay">
              <div className="hero-badge" data-aos="fade-down" data-aos-delay="200">
                <FontAwesomeIcon icon={faSpa} />
                <span>Premium Lash & Beauty</span>
              </div>
              <h1 className="hero-title" data-aos="fade-up" data-aos-delay="300">
                Eyelash <span className="text-purple-light">Treatment</span>
              </h1>
              <p className="hero-subtitle" data-aos="fade-up" data-aos-delay="400">
                Perawatan Bulu Mata Premium untuk Tampilan Sempurna
              </p>
            </div>
          </div>
        </section>

        {/* DAFTAR LAYANAN - 4 per baris */}
        <section className="py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <div className="text-center mb-12" data-aos="fade-up">
              <div className="section-header">
                <span className="section-line"></span>
                <span className="section-label">Our Services</span>
                <span className="section-line"></span>
              </div>
              <h2 className="page-title text-3xl sm:text-4xl">
                Pilihan <span className="text-purple">Perawatan</span>
              </h2>
              <div className="divider-line"></div>
              <p className="sub-text max-w-2xl mx-auto">
                Nikmati berbagai layanan perawatan bulu mata berkualitas dengan hasil terbaik
              </p>
            </div>

            {/* Grid Layanan - 4 per baris */}
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {eyelashServices.map((service, index) => (
                <Link 
                  key={service.id} 
                  to={`/treatment/detail/eyelash/${service.id}`}
                  className="service-item"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                  data-aos-duration="600"
                >
                  {/* Gambar - No Border Radius */}
                  <div className="service-image-wrapper">
                    <img 
                      src={service.image}
                      alt={service.name}
                      className="service-image"
                      loading="lazy"
                    />
                  </div>
                  
                  {/* Judul Layanan - Left */}
                  <h3 className="service-name">{service.name}</h3>
                  
                  {/* Harga - Left */}
                  <p className="service-price">{service.price}</p>
                </Link>
              ))}
            </div>

            {/* Decorative Divider */}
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