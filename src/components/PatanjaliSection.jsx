import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./PatanjaliSection.css";

const mediaItems = [
  "https://dealerbanao.com/wp-content/uploads/2024/09/16.jpg",
  "https://dealerbanao.com/wp-content/uploads/2024/08/5.png",
  "https://dealerbanao.com/wp-content/uploads/2024/09/25.webp",
  "https://dealerbanao.com/wp-content/uploads/2024/09/18.jpg",
  "https://dealerbanao.com/wp-content/uploads/2024/09/6-1.png",
  "https://dealerbanao.com/wp-content/uploads/2024/09/8-1.jpg",
  "https://dealerbanao.com/wp-content/uploads/2024/09/10-1.jpg",
  "https://dealerbanao.com/wp-content/uploads/2024/09/FOR-DEALER-DISTRIBUTORS-INQIURY-CALL-NOW-917042438293-5.jpg",
  "https://dealerbanao.com/wp-content/uploads/2024/09/1-4.jpg",
  "https://dealerbanao.com/wp-content/uploads/2024/09/5-1.png",
  "https://dealerbanao.com/wp-content/uploads/2024/09/13.jpg",
];

const staticImage =
  "https://dealerbanao.com/wp-content/uploads/2024/09/FOR-DEALER-DISTRIBUTORS-INQIURY-CALL-NOW-917042438293-1-1.png";

const PatanjaliSection = () => {
  return (
    <div className="container-fluid py-5 bg-light">
      <div className="row align-items-center justify-content-center">
        {/* Bootstrap Carousel (Left 2 Cards) */}
        <div className="col-md-8">
          <div
            id="mediaCarousel"
            className="carousel slide"
            data-bs-ride="carousel"
            data-bs-interval="3000"
          >
            <div className="carousel-inner">
              {mediaItems.map((img, i) => (
                <div
                  key={i}
                  className={`carousel-item ${i === 0 ? "active" : ""}`}
                >
                  <div className="d-flex">
                    <div className="media-card flex-fill me-3">
                      <img
                        src={img}
                        className="d-block w-100"
                        alt={`slide-${i}`}
                      />
                    </div>
                    <div className="media-card flex-fill">
                      <img
                        src={mediaItems[(i + 1) % mediaItems.length]}
                        className="d-block w-100"
                        alt={`slide-${(i + 1) % mediaItems.length}`}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Static Right Card */}
        <div className="col-md-3">
          <div className="media-card static-card">
            <img src={staticImage} alt="Static" className="img-fluid" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatanjaliSection;
