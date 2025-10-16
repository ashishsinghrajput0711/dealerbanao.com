import React, { useState } from "react";
import "./Header.css";
import logo from "../assets/logo-name.png"; // 'logo' is now the variable

const Header = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const categories = {
    Products: [
      { name: "FMCG PRODUCTS", url: "/fmcg" },
      { name: "Shoes & Slipper Manufacturers", url: "/shoes" },
      { name: "Kitchen Appliances", url: "/kitchen" },
      { name: "Inverter & Battery", url: "/inverter" },
      { name: "EV Manufacturer", url: "/ev" },
      { name: "Cement & Building materials", url: "/cement" },
      { name: "Solar Energy", url: "/solar" },
      { name: "Home Appliances", url: "/home-appliances" },
      { name: "Spice Manufacturer", url: "/spice" },
    ],
  };

  return (
    <header className="header">
      {/* Logo */}
     <div className="logo">
  <a href="/">
    <img src={logo} alt="Dealerbanao Logo" className="logo-img" />
  </a>
</div>


      {/* Hamburger menu (visible on mobile) */}
      <div
        className={`menu-toggle ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Navigation */}
      <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
        <a href="/">Home</a>
        <a href="/contact">Contact Us</a>

        {/* Dropdown */}
        <div
          className="dropdown"
          onMouseEnter={() => window.innerWidth > 768 && setActiveDropdown("products")}
          onMouseLeave={() => window.innerWidth > 768 && setActiveDropdown(null)}
        >
          <button
            className="dropdown-toggle"
            onClick={() =>
              setActiveDropdown(activeDropdown === "products" ? null : "products")
            }
          >
            Products
          </button>

          <div
            className={`dropdown-menu ${
              activeDropdown === "products" ? "show" : ""
            }`}
          >
            {categories.Products.map((product, index) => (
              <a key={index} href={product.url}>
                {product.name}
              </a>
            ))}
          </div>
        </div>

        <a href="/signin" className="sign-in-btn">
          Sign In
        </a>
      </nav>
    </header>
  );
};

export default Header;
