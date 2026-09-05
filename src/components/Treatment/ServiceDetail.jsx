import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSpa,
  faStar,
  faArrowLeft,
  faClock,
  faUser,
  faThumbsUp,
  faQuoteLeft,
} from "@fortawesome/free-solid-svg-icons";

import { nailServices } from "../../pages/Treatments/NailsTreatment";
import { hairServices } from "../../pages/Treatments/HairTreatment";
import { eyelashServices } from "../../pages/Treatments/EyelashTreatment";

export default function ServiceDetail() {
  const { id, type } = useParams();
  const [activeTab, setActiveTab] = useState("description");

  // Pilih data berdasarkan type
  let services = [];
  let backLink = "/";
  let treatmentTitle = "Treatment";

  if (type === "hair") {
    services = hairServices || [];
    backLink = "/treatment/hair";
    treatmentTitle = "Hair Treatment";
  } else if (type === "eyelash") {
    services = eyelashServices || [];
    backLink = "/treatment/eyelash";
    treatmentTitle = "Eyelash Treatment";
  } else if (type === "nails") {
    services = nailServices || [];
    backLink = "/treatment/nails";
    treatmentTitle = "Nail Treatment";
  }

  const service = services.find((s) => s.id === parseInt(id));

  // Jika service tidak ditemukan
  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#faf5ff] via-[#f3e8ff] to-[#ede9fe]">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-[#1a1510]">
            Service Not Found
          </h2>
          <Link
            to="/"
            className="text-[#7c3aed] hover:underline mt-4 inline-block"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  // Data review
  const reviews = [
    {
      id: 1,
      name: "Sarah M.",
      rating: 5,
      comment:
        "Pelayanan sangat baik dan hasilnya memuaskan! Sangat recommended.",
      date: "2 hari yang lalu",
    },
    {
      id: 2,
      name: "Jessica R.",
      rating: 4,
      comment:
        "Professional dan nyaman. Hasilnya sesuai dengan yang diharapkan.",
      date: "5 hari yang lalu",
    },
    {
      id: 3,
      name: "Amanda P.",
      rating: 5,
      comment: "The best treatment I've ever had! Will definitely come back.",
      date: "1 minggu yang lalu",
    },
  ];

  const renderStars = (rating) => {
    return (
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <FontAwesomeIcon
            key={i}
            icon={faStar}
            className={i < rating ? "text-[#7c3aed]" : "text-gray-300"}
            size="sm"
          />
        ))}
      </div>
    );
  };

  return (
    <>
      <style>{`
        .service-detail-page {
          background: linear-gradient(135deg, #faf5ff 0%, #f3e8ff 50%, #ede9fe 100%);
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }
        
        .detail-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 2rem 1.5rem;
          width: 100%;
          flex: 1;
        }
        
        .back-button {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          color: #888888;
          font-size: 0.875rem;
          font-weight: 500;
          transition: all 0.3s ease;
          padding: 0.5rem 0;
          border: none;
          background: none;
          cursor: pointer;
          text-decoration: none;
        }
        
        .back-button:hover {
          color: #7c3aed;
          transform: translateX(-4px);
        }
        
        .detail-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          margin-top: 1.5rem;
          margin-bottom: 2rem;
          align-items: start;
        }
        
        .detail-image-wrapper {
          position: relative;
          overflow: hidden;
          background: white;
          box-shadow: 0 8px 30px rgba(124, 58, 237, 0.08);
          width: 100%;
          max-width: 100%;
        }
        
        .detail-image {
          width: 100%;
          height: 450px;
          object-fit: cover;
          display: block;
          transition: transform 0.5s ease;
        }
        
        .detail-image:hover {
          transform: scale(1.02);
        }
        
        .detail-content {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          min-width: 0;
          width: 100%;
        }
        
        .salon-name {
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          color: #7c3aed;
          margin-bottom: 0.25rem;
        }
        
        .detail-title {
          font-family: 'Montserrat', 'Manrope', sans-serif;
          font-weight: 700;
          font-size: 2rem;
          color: #1a1510;
          margin-bottom: 0.25rem;
          letter-spacing: -0.02em;
          word-wrap: break-word;
        }
        
        .detail-price {
          font-family: 'Montserrat', 'Manrope', sans-serif;
          font-weight: 600;
          font-size: 1.5rem;
          color: #7c3aed;
          margin-bottom: 0.5rem;
        }
        
        .detail-price span {
          font-size: 1rem;
          font-weight: 400;
          color: #888888;
        }
        
        .detail-divider {
          width: 60px;
          height: 3px;
          background: linear-gradient(90deg, #7c3aed, #a855f7);
          margin: 0.5rem 0 1rem;
        }
        
        /* Tab Styles */
        .tabs-container {
          margin-top: 0.5rem;
          border-bottom: 1px solid #ede9fe;
          width: 100%;
        }
        
        .tabs-header {
          display: flex;
          gap: 2rem;
        }
        
        .tab-button {
          padding: 0.75rem 0;
          font-size: 0.875rem;
          font-weight: 500;
          color: #888888;
          background: none;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
          font-family: 'Montserrat', 'Manrope', sans-serif;
        }
        
        .tab-button::after {
          content: '';
          position: absolute;
          bottom: -1px;
          left: 0;
          width: 100%;
          height: 2px;
          background: #7c3aed;
          transform: scaleX(0);
          transition: transform 0.3s ease;
        }
        
        .tab-button.active {
          color: #1a1510;
          font-weight: 600;
        }
        
        .tab-button.active::after {
          transform: scaleX(1);
        }
        
        .tab-button:hover {
          color: #1a1510;
        }
        
        .tab-content {
          padding: 1.5rem 0;
          width: 100%;
        }
        
        .tab-pane {
          display: none;
          animation: fadeIn 0.3s ease;
          width: 100%;
        }
        
        .tab-pane.active {
          display: block;
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .tab-description {
          color: #666666;
          font-size: 1rem;
          line-height: 1.8;
          word-wrap: break-word;
        }
        
        .review-item {
          padding: 1rem 0;
          border-bottom: 1px solid #ede9fe;
          width: 100%;
        }
        
        .review-item:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }
        
        .review-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 0.25rem;
          flex-wrap: wrap;
          gap: 0.5rem;
        }
        
        .review-name {
          font-weight: 600;
          color: #1a1510;
          font-size: 0.938rem;
        }
        
        .review-date {
          color: #aaaaaa;
          font-size: 0.75rem;
        }
        
        .review-comment {
          color: #666666;
          font-size: 0.875rem;
          line-height: 1.6;
          margin-top: 0.25rem;
          word-wrap: break-word;
        }
        
        .review-quote {
          color: #7c3aed;
          font-size: 0.875rem;
          opacity: 0.5;
          margin-right: 0.25rem;
        }
        
        .reviews-count-badge {
          font-size: 0.75rem;
          color: #888888;
          margin-left: 0.5rem;
          font-weight: 400;
        }
        
        /* Info Rows */
        .info-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          color: #555555;
          font-size: 0.875rem;
          background: white;
          border: 1px solid #ede9fe;
          padding: 0.75rem 1rem;
          transition: all 0.3s ease;
          width: 100%;
          box-sizing: border-box;
        }
        
        .info-row:hover {
          border-color: #c4b5fd;
          box-shadow: 0 4px 15px rgba(124, 58, 237, 0.08);
        }
        
        .info-row svg {
          color: #7c3aed;
          font-size: 1rem;
          width: 20px;
          flex-shrink: 0;
        }
        
        @media (max-width: 1024px) {
          .detail-grid {
            gap: 2rem;
          }
          .detail-image {
            height: 380px;
          }
        }
        
        @media (max-width: 768px) {
          .detail-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
          .detail-image {
            height: 300px;
          }
          .detail-title {
            font-size: 1.5rem;
          }
          .detail-price {
            font-size: 1.2rem;
          }
          .detail-container {
            padding: 1.5rem 1rem;
          }
          .tabs-header {
            gap: 1.5rem;
          }
          .tab-button {
            font-size: 0.813rem;
          }
        }
        
        @media (max-width: 480px) {
          .detail-image {
            height: 220px;
          }
          .detail-title {
            font-size: 1.2rem;
          }
          .detail-price {
            font-size: 1rem;
          }
          .tabs-header {
            gap: 1rem;
          }
          .tab-button {
            font-size: 0.75rem;
            padding: 0.5rem 0;
          }
          .tab-content {
            padding: 1rem 0;
          }
        }
      `}</style>

      <div className="service-detail-page">
        <div className="detail-container">
          {/* Back Button */}
          <Link to={backLink} className="back-button">
            <FontAwesomeIcon icon={faArrowLeft} />
            <span>Kembali ke {treatmentTitle}</span>
          </Link>

          {/* Detail Content */}
          <div className="detail-grid">
            {/* Image - Left */}
            <div className="detail-image-wrapper">
              <img
                src={service.image}
                alt={service.name}
                className="detail-image"
                loading="lazy"
              />
            </div>

            {/* Content - Right */}
            <div className="detail-content">
              <p className="salon-name">
                <FontAwesomeIcon icon={faSpa} className="mr-2" />
                Keina Lash Studio
              </p>

              <h1 className="detail-title">{service.name}</h1>

              <p className="detail-price">
                {service.price} <span>IDR</span>
              </p>

              {/* Tabs: Description & Reviews */}
              <div className="tabs-container">
                <div className="tabs-header">
                  <button
                    className={`tab-button ${activeTab === "description" ? "active" : ""}`}
                    onClick={() => setActiveTab("description")}
                  >
                    Description
                  </button>
                  <button
                    className={`tab-button ${activeTab === "reviews" ? "active" : ""}`}
                    onClick={() => setActiveTab("reviews")}
                  >
                    Reviews
                    <span className="reviews-count-badge">
                      ({reviews.length})
                    </span>
                  </button>
                </div>

                <div className="tab-content">
                  {/* Description Tab */}
                  <div
                    className={`tab-pane ${activeTab === "description" ? "active" : ""}`}
                  >
                    <p className="tab-description">
                      {service.description ||
                        "Layanan perawatan premium dengan hasil terbaik untuk memenuhi kebutuhan kecantikan Anda."}
                    </p>
                  </div>

                  {/* Reviews Tab */}
                  <div
                    className={`tab-pane ${activeTab === "reviews" ? "active" : ""}`}
                  >
                    {reviews.map((review) => (
                      <div key={review.id} className="review-item">
                        <div className="review-header">
                          <div className="flex items-center gap-3">
                            <span className="review-name">{review.name}</span>
                            {renderStars(review.rating)}
                          </div>
                          <span className="review-date">{review.date}</span>
                        </div>
                        <p className="review-comment">
                          <FontAwesomeIcon
                            icon={faQuoteLeft}
                            className="review-quote"
                          />
                          {review.comment}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Info Rows */}
              <div className="info-row">
                <FontAwesomeIcon icon={faClock} />
                <span>Durasi: {service.duration || "45 - 60 menit"}</span>
              </div>
              <div className="info-row">
                <FontAwesomeIcon icon={faUser} />
                <span>
                  {service.therapist || "Terapis profesional berpengalaman"}
                </span>
              </div>
              <div className="info-row">
                <FontAwesomeIcon icon={faThumbsUp} />
                <span>{service.product || "Produk premium & berkualitas"}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}