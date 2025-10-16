import React, { useEffect, useRef } from "react";
import { Carousel } from "bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./TwoCardsBootstrapCarousel.css";

const imagesLeft = [
  "https://dealerbanao.com/wp-content/uploads/2024/10/10.webp",
  "https://dealerbanao.com/wp-content/uploads/2024/10/Add-a-subheading-2024-10-17T102119.288.webp",
  "https://dealerbanao.com/wp-content/uploads/2024/09/Add-a-heading-1.png",
  "https://dealerbanao.com/wp-content/uploads/2024/10/Add-a-subheading-2024-10-17T103438.878.png",
  "https://dealerbanao.com/wp-content/uploads/2024/10/FOR-DEALER-DISTRIBUTORS-INQIURY-CALL-NOW-917042438293-5.png",
  "https://dealerbanao.com/wp-content/uploads/2024/09/Ayurvedic-medicine-manufacture-2.jpg",
  "https://dealerbanao.com/wp-content/uploads/2024/10/WhatsApp-Image-2024-10-21-at-6.28.48-PM.jpeg",
  "https://dealerbanao.com/wp-content/uploads/2024/09/T-shirts-manufacturer.jpg",
  "https://dealerbanao.com/wp-content/uploads/2024/10/5.webp",
  "https://dealerbanao.com/wp-content/uploads/2024/09/ok.png",
  "https://dealerbanao.com/wp-content/uploads/2024/10/Add-a-subheading-2024-10-11T171942.592.png",
];

const imagesRight = [
  "https://dealerbanao.com/wp-content/uploads/2024/08/6-2.jpg",
  "https://dealerbanao.com/wp-content/uploads/2024/10/Add-a-subheading-2024-10-17T102119.288.webp",
  "https://dealerbanao.com/wp-content/uploads/2024/10/Add-a-subheading-2024-10-11T171942.592.png",
  "https://dealerbanao.com/wp-content/uploads/2024/08/6-2.jpg",
  "https://dealerbanao.com/wp-content/uploads/2024/09/4-1.webp",
  "https://dealerbanao.com/wp-content/uploads/2024/09/1-1.webp",
  "https://dealerbanao.com/wp-content/uploads/2024/09/ok.png",
  "https://dealerbanao.com/wp-content/uploads/2024/10/5.webp",
];

const TwoCardsBootstrapCarousel = () => {
  const leftRef = useRef(null);
  const rightRef = useRef(null);

  useEffect(() => {
    new Carousel(leftRef.current, { interval: 2500, ride: "carousel" });
    new Carousel(rightRef.current, { interval: 3000, ride: "carousel" });
  }, []);

  return (
    <div className="media-section-wrapper">
      <div className="row g-3 align-items-center">
        {/* Left Carousel */}
        <div className="col-md-8">
          <div ref={leftRef} className="carousel slide media-carousel">
            <div className="carousel-inner">
              {imagesLeft.map((img, idx) => (
                <div
                  key={idx}
                  className={`carousel-item ${idx === 0 ? "active" : ""}`}
                >
                  <img src={img} alt={`left-${idx}`} className="carousel-img" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Carousel */}
        <div className="col-md-4">
          <div ref={rightRef} className="carousel slide media-carousel">
            <div className="carousel-inner">
              {[...imagesRight].reverse().map((img, idx) => (
                <div
                  key={idx}
                  className={`carousel-item ${idx === 0 ? "active" : ""}`}
                >
                  <img
                    src={img}
                    alt={`right-${idx}`}
                    className="carousel-img"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TwoCardsBootstrapCarousel;
