import React, { useState, useEffect } from "react";
import "./MediaSection.css";

const MediaSection = () => {
  const videoId = "-KfKtbHg89I";
  const videoUrl = `https://www.youtube.com/embed/${videoId}`;

  const images = [
    "https://dealerbanao.com/wp-content/uploads/2024/10/2-1.webp",
    "https://dealerbanao.com/wp-content/uploads/2024/10/1-2.webp",
  ];

  const [currentImage, setCurrentImage] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false); // fade out
      setTimeout(() => {
        setCurrentImage((prev) => (prev + 1) % images.length);
        setFade(true); // fade in
      }, 500);
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="media-section">
      <div className="media-content">
        {/* Left: YouTube Video */}
        <div className="media-item video-item">
          <iframe
            src={videoUrl}
            title="Dealerbanao Video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="media-video"
          ></iframe>
          <p>Watch Video</p>
        </div>

        {/* Right: Fading Image */}
        <a
          href={images[currentImage]}
          target="_blank"
          rel="noopener noreferrer"
          className={`media-item image-item ${fade ? "fade-in" : "fade-out"}`}
        >
          <img
            src={images[currentImage]}
            alt="Dealerbanao"
            className="media-image"
          />
          <p>View Image</p>
        </a>
      </div>
    </div>
  );
};

export default MediaSection;
