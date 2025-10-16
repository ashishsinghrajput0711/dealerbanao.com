import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        {/* Listings Column */}
        <div className="footer-column">
          <h3>Listings</h3>
          <ul>
            <li>FMCG PRODUCTS</li>
            <li>EV Manufacturer</li>
            <li>Furniture Manufacturer</li>
            <li>Cosmetic Products Manufacturer</li>
            <li>Term & Conditions</li>
          </ul>
        </div>

        {/* Blog Column */}
        <div className="footer-column">
          <h3>Blog</h3>
          <ul>
            <li>Blog</li>
            <li>Ideas</li>
            <li>Mitti Earthenware Manufacturers</li>
            <li>Tips</li>
            <li>Trends</li>
          </ul>
        </div>

        {/* Social Column */}
        <div className="footer-column">
          <h3>Social</h3>
          <ul className="social-links">
            <li>Facebook</li>
            <li>Twitter</li>
            <li>LinkedIn</li>
            <li>Instagram</li>
            <li>Pinterest</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © 2024 Copyright Dealerbanao. All Rights Reserved.{" "}
          <span>Privacy Policy</span> | <span>Term & Conditions</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
