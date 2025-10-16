import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./DiscoverDistributorsInquiries.css";

const DiscoverDistributorsInquiries = () => {
  return (
    <section className="distributor-section text-center py-5">
      <div className="container">
        <h2 className="fw-bold mb-3 animate-fade">
          Discover Distributors' Inquiries
        </h2>
        <p className="lead mb-4 animate-fade-delay">
          Explore genuine distributor and dealer inquiries from across India.  
          Connect with trusted business partners and expand your reach effortlessly.
        </p>
        <a
          href="#view-more"
          className="btn btn-danger btn-lg fw-semibold px-4 py-2 rounded-pill animate-button"
        >
          View More
        </a>
      </div>
    </section>
  );
};

export default DiscoverDistributorsInquiries;
