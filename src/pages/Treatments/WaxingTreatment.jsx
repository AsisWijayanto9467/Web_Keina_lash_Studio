import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faSpa,
  faWind,
  faHandSparkles,
  faFeather,
  faLeaf,
  faStar,
  faHeart,
  faMagic,
  faCrown
} from '@fortawesome/free-solid-svg-icons';
import AOS from 'aos';
import 'aos/dist/aos.css';

// Export data untuk digunakan di ServiceDetail
export const waxingServices = [
  {
    id: 1,
    type: 'waxing',
    name: "Waxing Ketiak (Kanan & Kiri)",
    price: "Rp 50.000",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    icon: faWind,
    description: "Perawatan pencabutan bulu halus hingga ke akar pada area ketiak kanan dan kiri untuk kulit yang lebih bersih serta halus.",
    duration: "30 - 45 menit",
    therapist: "Beauty therapist profesional",
    product: "Wax premium berkualitas",
    rating: 4.8,
    totalReviews: 89,
    salonName: "Keina Lash Studio"
  },
  {
    id: 2,
    type: 'waxing',
    name: "Waxing Tangan (Kanan & Kiri)",
    price: "Rp 80.000",
    image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    icon: faHandSparkles,
    description: "Perawatan pencabutan bulu halus pada area kedua tangan (kanan dan kiri) untuk kulit yang lebih mulus.",
    duration: "45 - 60 menit",
    therapist: "Beauty therapist profesional",
    product: "Wax premium berkualitas",
    rating: 4.7,
    totalReviews: 76,
    salonName: "Keina Lash Studio"
  },
  {
    id: 3,
    type: 'waxing',
    name: "Waxing Kaki (Kanan & Kiri)",
    price: "Rp 100.000",
    image: "https://images.unsplash.com/photo-1560750588-73207b1ef5b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    icon: faLeaf,
    description: "Perawatan pencabutan bulu pada area kedua kaki (kanan dan kiri) agar kulit terasa lebih mulus dan halus.",
    duration: "60 - 90 menit",
    therapist: "Beauty therapist profesional",
    product: "Wax premium berkualitas",
    rating: 4.8,
    totalReviews: 92,
    salonName: "Keina Lash Studio"
  },
  {
    id: 4,
    type: 'waxing',
    name: "Waxing Brazilla (Miss V)",
    price: "Rp 135.000",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    icon: faHeart,
    description: "Perawatan waxing khusus area intim kewanitaan untuk menjaga kebersihan dan kenyamanan. Dilakukan dengan profesional dan higienis.",
    duration: "45 - 60 menit",
    therapist: "Beauty therapist senior",
    product: "Wax khusus area sensitif",
    rating: 4.9,
    totalReviews: 67,
    salonName: "Keina Lash Studio"
  },
  {
    id: 5,
    type: 'waxing',
    name: "Waxing Full Body (Ketiak, Tangan, Kaki, Brazilla)",
    price: "Rp 200.000",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    icon: faCrown,
    description: "Paket pembersihan bulu menyeluruh mencakup ketiak, tangan, kaki, dan area intim (Brazilla). Solusi lengkap untuk kulit mulus.",
    duration: "120 - 180 menit",
    therapist: "Beauty therapist senior",
    product: "Wax premium full set",
    rating: 5.0,
    totalReviews: 45,
    salonName: "Keina Lash Studio"
  },
  {
    id: 6,
    type: 'waxing',
    name: "Waxing Full Body (Ketiak, Tangan, Kaki)",
    price: "Rp 150.000",
    image: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    icon: faMagic,
    description: "Paket pembersihan bulu tubuh lengkap meliputi area ketiak, tangan, dan kaki tanpa area intim. Kulit halus dan mulus.",
    duration: "90 - 150 menit",
    therapist: "Beauty therapist profesional",
    product: "Wax premium full set",
    rating: 4.8,
    totalReviews: 56,
    salonName: "Keina Lash Studio"
  }
];

export default function WaxingTreatment() {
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
        .waxing-treatment-page {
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

      <div className="waxing-treatment-page">
        {/* HERO SECTION - Gambar di Atas dengan Judul */}
        <section className="relative">
          <div className="hero-image-wrapper" data-aos="fade-in">
            <img 
              src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
              alt="Waxing Treatment Services"
              className="hero-image"
              loading="lazy"
            />
            <div className="hero-overlay">
              <div className="hero-badge" data-aos="fade-down" data-aos-delay="200">
                <FontAwesomeIcon icon={faSpa} />
                <span>Premium Beauty & Care</span>
              </div>
              <h1 className="hero-title" data-aos="fade-up" data-aos-delay="300">
                Waxing <span className="text-purple-light">Treatment</span>
              </h1>
              <p className="hero-subtitle" data-aos="fade-up" data-aos-delay="400">
                Perawatan Kulit Mulus Premium untuk Tampilan Sempurna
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
                Nikmati berbagai layanan waxing berkualitas dengan hasil terbaik untuk kulit mulus
              </p>
            </div>

            {/* Grid Layanan - 4 per baris */}
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {waxingServices.map((service, index) => (
                <Link 
                  key={service.id} 
                  to={`/treatment/detail/waxing/${service.id}`}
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