import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./AyurvedicMedicineServices.css";

const AyurvedicMedicineServices = () => {
  return (
    <section className="ayurvedic-section text-center text-white py-5">
      <div className="container">
        <h2 className="fw-bold mb-3 animate-fade">
          Ayurvedic Medicine Services
        </h2>
        <p className="lead mb-4 animate-fade-delay">
          Boost Your Reach and Connect with Trusted Ayurvedic Product
          Distributors, Dealers, and Manufacturers.  
          <br />
          Promote your business and expand your brand visibility across India!
        </p>
        <a href="#list-business" className="btn btn-light btn-lg fw-semibold shadow-lg px-4 py-2 rounded-pill animate-button">
          List Your Business
        </a>
      </div>
    </section>
  );
};

export default AyurvedicMedicineServices;
