import React from 'react';
import './Body.css';

const Body = () => {
  const categories = [
    { name: "FMCG Products", icon: "🛒" },
    { name: "Shoes & Slippers", icon: "👞" },
    { name: "Kitchen Appliances", icon: "🍳" },
    { name: "Inverter & Battery", icon: "🔋" },
    { name: "EV Manufacturer", icon: "🚗" },
    { name: "Building Materials", icon: "🏗️" },
    { name: "Solar Energy", icon: "☀️" },
    { name: "Home Appliances", icon: "🏠" },
    { name: "Spice Manufacturer", icon: "🌶️" }
  ];

  return (
    <div className="body-section">
      {/* Hero Banner */}
      <section className="hero-banner">
        <div className="hero-content">
          <h1>India's Largest B2B Marketplace</h1>
          <p>Connecting dealers with trusted manufacturers across India</p>
          <div className="search-box">
            <input type="text" placeholder="Search for products..." />
            <button>Search</button>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="quick-stats">
        <div className="stats-container">
          <div className="stat">
            <h3>5000+</h3>
            <p>Suppliers</p>
          </div>
          <div className="stat">
            <h3>100+</h3>
            <p>Categories</p>
          </div>
          <div className="stat">
            <h3>50K+</h3>
            <p>Dealers</p>
          </div>
          <div className="stat">
            <h3>Pan India</h3>
            <p>Delivery</p>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="categories">
        <h2>Popular Categories</h2>
        <div className="categories-grid">
          {categories.map((category, index) => (
            <div key={index} className="category-card">
              <div className="category-icon">{category.icon}</div>
              <span>{category.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Start Your Business Journey</h2>
          <p>Join India's fastest growing B2B platform</p>
          <div className="cta-buttons">
            <button className="btn-primary">Register as Dealer</button>
            <button className="btn-secondary">Become Supplier</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Body;