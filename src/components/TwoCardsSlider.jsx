

import React, { useEffect, useRef } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Carousel } from 'bootstrap'; // import Carousel class

const hotDealsImages = [
  "https://dealerbanao.com/wp-content/uploads/2024/09/16.jpg",
  "https://dealerbanao.com/wp-content/uploads/2024/09/25.webp",
  "https://dealerbanao.com/wp-content/uploads/2024/10/FOR-DEALER-DISTRIBUTORS-INQIURY-CALL-NOW-917042438293-5.png",
  "https://dealerbanao.com/wp-content/uploads/2024/09/Add-a-heading-1.png",
  "https://dealerbanao.com/wp-content/uploads/2024/09/T-shirts-manufacturer.jpg",
  "https://dealerbanao.com/wp-content/uploads/2024/10/10.webp",
  "https://dealerbanao.com/wp-content/uploads/2024/10/WhatsApp-Image-2024-10-21-at-6.28.48-PM.jpeg",
  "https://dealerbanao.com/wp-content/uploads/2024/09/Ayurvedic-medicine-manufacture-2.jpg",
  "https://dealerbanao.com/wp-content/uploads/2024/09/10-1.jpg",
];

const TwoCardsSlider = () => {
  const leftRef = useRef(null);
  const rightRef = useRef(null);

  useEffect(() => {
    // Initialize carousels
    new Carousel(leftRef.current, { interval: 2000, ride: 'carousel' });
    new Carousel(rightRef.current, { interval: 3000, ride: 'carousel' });
  }, []);

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4" style={{color:"red", fontWeight:"500" , fontSize:"30px"}}></h2>
      <div className="row g-3 justify-content-center" style={{borderRadius:"15px"}}>
        {/* Left Card */}
        <div className="col-md-6" >
          <div ref={leftRef} id="leftCarousel" className="carousel slide">
            <div className="carousel-inner">
              {hotDealsImages.map((img, idx) => (
                <div className={`carousel-item ${idx === 0 ? "active" : ""}`} key={idx}>
                  <img 
                    src={img} 
                    className="d-block w-100" 
                    alt={`Hot Deal ${idx + 1}`} 
                    style={{ height: "250px", borderRadius:"15px" }} // reduced height
                  />
                </div>
              ))}
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#leftCarousel" data-bs-slide="prev">
              <span className="carousel-control-prev-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#leftCarousel" data-bs-slide="next">
              <span className="carousel-control-next-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Next</span>
            </button>
          </div>
        </div>

        {/* Right Card */}
        <div className="col-md-6 ">
          <div ref={rightRef} id="rightCarousel" className="carousel slide">
            <div className="carousel-inner">
              {[...hotDealsImages].reverse().map((img, idx) => (
                <div className={`carousel-item ${idx === 0 ? "active" : ""}`} key={idx}>
                  <img 
                    src={img} 
                    className="d-block w-100" 
                    alt={`Hot Deal ${idx + 1}`} 
                    style={{ height: "250px", borderRadius:"15px" }} // reduced height
                  />
                </div>
              ))}
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#rightCarousel" data-bs-slide="prev">
              <span className="carousel-control-prev-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#rightCarousel" data-bs-slide="next">
              <span className="carousel-control-next-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Next</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TwoCardsSlider;
