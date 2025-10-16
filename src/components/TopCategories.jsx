import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

const categories = [
  { name: "Lubi", description: "Prominent Indian Bone China / Tea Set Manufacturer" },
  { name: "Namkeen Manufacturer", description: "Quality Indian Snacks & Namkeen Products" },
  { name: "Gym Equipments", description: "Fitness & Exercise Equipment Manufacturers" },
  { name: "Tea Manufacturer", description: "Premium Tea Leaves & Products" },
  { name: "Home Cleaning Products", description: "Household Cleaning & Maintenance Products" },
  { name: "Kitchen Appliances", description: "Modern Kitchen Equipment & Tools" },
  { name: "FMCG Products", description: "Fast-Moving Consumer Goods" },
  { name: "Shoes & Slippers", description: "Footwear Manufacturers & Suppliers" },
  { name: "Inverter & Battery", description: "Power Backup Solutions" },
  { name: "EV Manufacturer", description: "Electric Vehicle Components" },
  { name: "Building Materials", description: "Construction & Building Supplies" },
  { name: "Solar Energy", description: "Solar Power Systems" },
  { name: "Spice Manufacturer", description: "High-quality Indian Spices" },
  { name: "PVC Manufacturer", description: "PVC and Plastic Product Solutions" },
  { name: "Safety Equipment", description: "Industrial Safety Equipment & Gear" },
  { name: "Makahan Manufacturer", description: "Dairy & Butter Products" },
];

const categoryImages = {
  "Shoes & Slippers": "https://dealerbanao.com/wp-content/uploads/elementor/thumbs/Ayurveda-6-quv9wswhw32tqrsgjny2doi2b2wfmtehj9f4wka1tg.png",
  "Spice Manufacturer": "https://dealerbanao.com/wp-content/uploads/elementor/thumbs/Ayurveda-4-qurt0kqwgm3000t6cn9vuscvfu894kp0d08g8kvnas.webp",
  "PVC Manufacturer": "https://dealerbanao.com/wp-content/uploads/elementor/thumbs/Ayurveda-3-qurq15qvg71d88u7l7qpww6jkno7hs9a9ccvw85ad0.png",
  "Safety Equipment": "https://dealerbanao.com/wp-content/uploads/elementor/thumbs/Ayurveda-1-2-qufka8l2jy9gt3jumc1rmlp839e00gfllxbhca2110.jpg",
  "Tea Manufacturer": "https://images.pexels.com/photos/734983/pexels-photo-734983.jpeg",
  "Makahan Manufacturer": "https://dealerbanao.com/wp-content/uploads/elementor/thumbs/Ayurveda-2-qufgah5pa5gp44dg36xx9vp9bpz0qzpiidc0yr7ook.jpg",
  "Home Cleaning Products": "https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1170",
  "Kitchen Appliances": "https://images.pexels.com/photos/1271940/pexels-photo-1271940.jpeg",
  "FMCG Products": "https://uaesources.com/wp-content/uploads/2025/01/What-is-FMCG.webp",
  "Building Materials": "https://dreamcivil.com/wp-content/uploads/2021/09/Copy-of-Dream-Civil-13.jpg",
  "Solar Energy": "https://images.pexels.com/photos/371917/pexels-photo-371917.jpeg",
  "Inverter & Battery": "https://m.media-amazon.com/images/I/61+fzlg598L._AC_UY327_FMwebp_QL65_.jpg",
  "Lubi": "https://m.media-amazon.com/images/I/61rwtfHAb4L._SL1500_.jpg",
  "Namkeen Manufacturer": "https://m.media-amazon.com/images/I/61YIej50CML._SL1080_.jpg",
  "Gym Equipments": "https://img.freepik.com/premium-photo/gym-equipment_1034910-20688.jpg",
  "EV Manufacturer": "https://assets.bizclikmedia.net/1336/1a12b26317e6bfae0135bb105309f2e9:9c05f03b21c7a6e5f888fbbca981f45d/rivian-car.webp",
};

const TopCategories = () => {
  const itemsPerSlide = 4;

  // Split categories into slides of 4
  const slides = [];
  for (let i = 0; i < categories.length; i += itemsPerSlide) {
    slides.push(categories.slice(i, i + itemsPerSlide));
  }

  return (
    <div className="container mt-5">
      <style>
        {`
          /* Smooth carousel transition */
          #topCategoriesCarousel .carousel-item {
            transition: transform 2s ease-in-out;
          }
        `}
      </style>

      <h2 className="mb-4 text-center">Top Categories</h2>
      <div
        id="topCategoriesCarousel"
        className="carousel slide"
        data-bs-ride="carousel"
        data-bs-interval="1000" // 1 second interval
      >
        <div className="carousel-inner">
          {slides.map((group, idx) => (
            <div key={idx} className={`carousel-item ${idx === 0 ? "active" : ""}`}>
              <div className="row justify-content-center">
                {group.map((cat, i) => (
                  <div key={i} className="col-md-3 col-sm-6 mb-3">
                    <div className="card text-center p-2 h-100">
                      {categoryImages[cat.name] ? (
                        <img
                          src={categoryImages[cat.name]}
                          className="card-img-top mx-auto"
                          alt={cat.name}
                          style={{ height: "70px", width: "70px", objectFit: "cover", marginTop: "10px" }}
                        />
                      ) : (
                        <div
                          className="bg-secondary text-white d-flex align-items-center justify-content-center mx-auto"
                          style={{
                            height: "70px",
                            width: "70px",
                            fontSize: "1.5rem",
                            marginTop: "10px",
                            borderRadius: "8px",
                          }}
                        >
                          {cat.name.charAt(0)}
                        </div>
                      )}
                      <div className="card-body">
                        <h6 className="card-title">{cat.name}</h6>
                        <p className="card-text" style={{ fontSize: "0.75rem" }}>
                          {cat.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Navigation */}
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#topCategoriesCarousel"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#topCategoriesCarousel"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
        </button>
      </div>
    </div>
  );
};

export default TopCategories;
