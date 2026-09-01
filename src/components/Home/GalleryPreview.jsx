import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faSpa, 
  faArrowRight, 
  faSearch, 
  faTimes,
  faChevronLeft,
  faChevronRight,
  faImages
} from '@fortawesome/free-solid-svg-icons';

export default function GalleryPreview() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const galleryImages = [
    {
      id: 1,
      url: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      title: 'Lash Extension',
      category: 'Eyelash'
    },
    {
      id: 2,
      url: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      title: 'Hair Coloring',
      category: 'Hair'
    },
    {
      id: 3,
      url: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      title: 'Hair Treatment',
      category: 'Treatment'
    },
    {
      id: 4,
      url: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      title: 'Spa Treatment',
      category: 'Spa'
    },
    {
      id: 5,
      url: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      title: 'Makeup Session',
      category: 'Makeup'
    },
    {
      id: 6,
      url: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      title: 'Brow Shaping',
      category: 'Brow'
    },
    {
      id: 7,
      url: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      title: 'Hair Styling',
      category: 'Hair'
    },
    {
      id: 8,
      url: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      title: 'Lash Lift',
      category: 'Eyelash'
    }
  ];

  const openLightbox = (index) => {
    setCurrentIndex(index);
    setSelectedImage(galleryImages[index]);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'unset';
  };

  const navigateImage = (direction) => {
    const newIndex = (currentIndex + direction + galleryImages.length) % galleryImages.length;
    setCurrentIndex(newIndex);
    setSelectedImage(galleryImages[newIndex]);
  };

  // Keyboard navigation
  React.useEffect(() => {
    const handleKeyDown = (e) => {
      if (!selectedImage) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') navigateImage(-1);
      if (e.key === 'ArrowRight') navigateImage(1);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImage, currentIndex]);

  return (
    <>
      <style>{`
        .gallery-section {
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
        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          grid-auto-rows: 250px;
          gap: 1rem;
        }
        .gallery-item {
          position: relative;
          overflow: hidden;
          cursor: pointer;
          background: #f0ece8;
          box-shadow: 0 4px 20px rgba(0,0,0,0.04);
          transition: all 0.3s ease;
        }
        .gallery-item:hover {
          box-shadow: 0 12px 40px rgba(124, 58, 237, 0.15);
        }
        .gallery-item:nth-child(1) {
          grid-row: span 2;
        }
        .gallery-item:nth-child(4) {
          grid-row: span 2;
        }
        .gallery-item:nth-child(6) {
          grid-column: span 2;
        }
        .gallery-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease;
        }
        .gallery-item:hover .gallery-img {
          transform: scale(1.08);
        }
        .gallery-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.6);
          backdrop-filter: blur(4px);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.4s ease;
          padding: 1.5rem;
        }
        .gallery-item:hover .gallery-overlay {
          opacity: 1;
        }
        .gallery-overlay-icon {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: rgba(255,255,255,0.15);
          backdrop-filter: blur(10px);
          border: 2px solid rgba(255,255,255,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 1.25rem;
          transition: all 0.3s ease;
          margin-bottom: 0.75rem;
        }
        .gallery-item:hover .gallery-overlay-icon {
          background: linear-gradient(135deg, #7c3aed, #a855f7);
          border-color: #a855f7;
          transform: scale(1.1);
        }
        .gallery-overlay-title {
          color: white;
          font-family: 'Montserrat', 'Manrope', sans-serif;
          font-weight: 600;
          font-size: 1rem;
          margin-bottom: 0.25rem;
        }
        .gallery-overlay-category {
          color: rgba(255,255,255,0.7);
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }
        .gallery-view-btn {
          padding: 0.5rem 1.5rem;
          background: white;
          color: #2d2d2d;
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          transition: all 0.3s ease;
          border: none;
          margin-top: 0.5rem;
          cursor: pointer;
        }
        .gallery-view-btn:hover {
          background: linear-gradient(135deg, #7c3aed, #a855f7);
          color: white;
          transform: translateY(-2px);
        }

        /* Lightbox - Sharp corners */
        .lightbox-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.92);
          backdrop-filter: blur(20px);
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: fadeIn 0.3s ease;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .lightbox-close {
          position: absolute;
          top: 1.5rem;
          right: 1.5rem;
          width: 48px;
          height: 48px;
          background: rgba(255,255,255,0.1);
          border: 1px solid rgba(255,255,255,0.2);
          color: white;
          font-size: 1.25rem;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .lightbox-close:hover {
          background: rgba(255,255,255,0.2);
          transform: rotate(90deg);
        }
        .lightbox-content {
          max-width: 90vw;
          max-height: 85vh;
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .lightbox-image-wrapper {
          position: relative;
          overflow: hidden;
          box-shadow: 0 20px 60px rgba(0,0,0,0.5);
        }
        .lightbox-image {
          max-width: 90vw;
          max-height: 75vh;
          object-fit: contain;
          display: block;
        }
        .lightbox-nav {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 48px;
          height: 48px;
          background: rgba(255,255,255,0.1);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,0.2);
          color: white;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.25rem;
        }
        .lightbox-nav:hover {
          background: rgba(255,255,255,0.2);
          transform: translateY(-50%) scale(1.05);
        }
        .lightbox-nav-left {
          left: -2rem;
        }
        .lightbox-nav-right {
          right: -2rem;
        }
        .lightbox-info {
          margin-top: 1rem;
          color: white;
          text-align: center;
        }
        .lightbox-info h3 {
          font-family: 'Montserrat', 'Manrope', sans-serif;
          font-weight: 600;
          font-size: 1.25rem;
          margin-bottom: 0.25rem;
        }
        .lightbox-info p {
          color: rgba(255,255,255,0.6);
          font-size: 0.875rem;
        }
        .lightbox-counter {
          position: absolute;
          bottom: -2.5rem;
          left: 50%;
          transform: translateX(-50%);
          color: rgba(255,255,255,0.5);
          font-size: 0.875rem;
          font-weight: 500;
        }
        .lightbox-thumbnails {
          display: flex;
          gap: 0.5rem;
          margin-top: 0.5rem;
          justify-content: center;
          flex-wrap: wrap;
        }
        .lightbox-thumb {
          width: 50px;
          height: 50px;
          object-fit: cover;
          cursor: pointer;
          border: 2px solid transparent;
          transition: all 0.3s ease;
          opacity: 0.5;
        }
        .lightbox-thumb:hover {
          opacity: 0.8;
        }
        .lightbox-thumb.active {
          border-color: #a855f7;
          opacity: 1;
        }

        .header-line {
          background: #7c3aed;
        }
        .header-text {
          color: #7c3aed;
        }

        @media (max-width: 1024px) {
          .gallery-grid {
            grid-template-columns: repeat(3, 1fr);
            grid-auto-rows: 200px;
          }
        }
        @media (max-width: 768px) {
          .gallery-grid {
            grid-template-columns: repeat(2, 1fr);
            grid-auto-rows: 180px;
            gap: 0.75rem;
          }
          .gallery-item:nth-child(1),
          .gallery-item:nth-child(4),
          .gallery-item:nth-child(6) {
            grid-row: span 1;
            grid-column: span 1;
          }
          .lightbox-nav-left {
            left: 0.5rem;
          }
          .lightbox-nav-right {
            right: 0.5rem;
          }
          .lightbox-nav {
            width: 40px;
            height: 40px;
            font-size: 1rem;
          }
          .lightbox-close {
            top: 1rem;
            right: 1rem;
            width: 40px;
            height: 40px;
            font-size: 1rem;
          }
        }
        @media (max-width: 480px) {
          .gallery-grid {
            grid-template-columns: repeat(2, 1fr);
            grid-auto-rows: 150px;
            gap: 0.5rem;
          }
        }
      `}</style>

      <section className="gallery-section py-16 md:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8 md:mb-12" data-aos="fade-up">
            <div className="text-center sm:text-left">
              <div className="flex items-center gap-3 justify-center sm:justify-start mb-2">
                <span className="w-8 h-0.5 bg-[#7c3aed]"></span>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7c3aed]">Our Gallery</span>
                <span className="w-8 h-0.5 bg-[#7c3aed]"></span>
              </div>
              <h2 className="section-title text-3xl sm:text-4xl lg:text-5xl">
                Keina <span className="gradient-text">Lash Studio</span>
              </h2>
            </div>
            <Link 
              to="/gallery" 
              className="view-all-btn relative group"
            >
              View all <FontAwesomeIcon icon={faArrowRight} className="text-xs transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Gallery Grid - Sharp corners */}
          <div className="gallery-grid">
            {galleryImages.map((image, index) => (
              <div 
                key={image.id} 
                className="gallery-item"
                onClick={() => openLightbox(index)}
                data-aos="zoom-in"
                data-aos-delay={(index % 4) * 80}
              >
                <img 
                  src={image.url} 
                  alt={image.title}
                  className="gallery-img"
                  loading="lazy"
                />
                <div className="gallery-overlay">
                  <div className="gallery-overlay-icon">
                    <FontAwesomeIcon icon={faSearch} />
                  </div>
                  <div className="gallery-overlay-title">{image.title}</div>
                  <div className="gallery-overlay-category">{image.category}</div>
                  <button className="gallery-view-btn">
                    <FontAwesomeIcon icon={faSearch} className="mr-2" /> View
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox - Sharp corners */}
      {selectedImage && (
        <div className="lightbox-overlay" onClick={closeLightbox}>
          <button className="lightbox-close" onClick={closeLightbox}>
            <FontAwesomeIcon icon={faTimes} />
          </button>
          
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-image-wrapper">
              <img 
                src={selectedImage.url} 
                alt={selectedImage.title}
                className="lightbox-image"
              />
              
              <button 
                className="lightbox-nav lightbox-nav-left"
                onClick={() => navigateImage(-1)}
              >
                <FontAwesomeIcon icon={faChevronLeft} />
              </button>
              
              <button 
                className="lightbox-nav lightbox-nav-right"
                onClick={() => navigateImage(1)}
              >
                <FontAwesomeIcon icon={faChevronRight} />
              </button>
            </div>
            
            <div className="lightbox-info">
              <h3>{selectedImage.title}</h3>
              <p>{selectedImage.category}</p>
            </div>
            
            <div className="lightbox-counter">
              {currentIndex + 1} / {galleryImages.length}
            </div>

            <div className="lightbox-thumbnails">
              {galleryImages.map((img, idx) => (
                <img
                  key={img.id}
                  src={img.url}
                  alt={img.title}
                  className={`lightbox-thumb ${idx === currentIndex ? 'active' : ''}`}
                  onClick={() => {
                    setCurrentIndex(idx);
                    setSelectedImage(galleryImages[idx]);
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}