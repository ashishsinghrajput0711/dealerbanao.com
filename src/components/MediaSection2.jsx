import React from "react";
import "./MediaSection2.css";

const MediaSection2 = () => {
  const leftImage = "https://dealerbanao.com/wp-content/uploads/2024/09/Untitled-design-7-2-1536x154.png";
  const rightLogo = "https://static.vecteezy.com/system/resources/previews/022/101/082/original/patanjali-logo-transparent-free-png.png";

  return (
    <div className="media-section-2">
      <div className="media-content-2">
        <div className="left-image">
          <img src={leftImage} alt="Dealerbanao Banner" />
        </div>
        <div className="right-logo">
          <img src={rightLogo} alt="Patanjali Logo" />
        </div>
      </div>
    </div>
  );
};

export default MediaSection2;
