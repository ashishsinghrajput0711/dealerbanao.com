import React from "react";
import "./CustomerReview.css";

const reviewData = [
  {
    category: "Electronic",
    name: "Komal",
    salary: "₹ 20 Lac – 30 Lac",
    experience: "8 Years",
    city: "Bhopal",
  },
  {
    category: "FMCG",
    name: "Tushar",
    salary: "₹ 18 Lac – 25 Lac",
    experience: "4 Years",
    city: "Mumbai",
  },
  {
    category: "FMCG",
    name: "Yuvraj",
    salary: "₹ 22 Lac – 30 Lac",
    experience: "4 Years",
    city: "Lucknow",
  },
  {
    category: "Chemicals",
    name: "Javed",
    salary: "₹ 15 Lac – 20 Lac",
    experience: "7 Years",
    city: "Lucknow",
  },
];

const CustomerReview = () => {
  return (
    <div className="review-container">
      <h2 className="review-title">Customer Reviews / Proposals</h2>

      <div className="review-grid">
        {reviewData.map((item, index) => (
          <div className="review-card" key={index}>
            <div className="review-header">
              <span className="category">{item.category}</span>
            </div>

            <div className="review-content">
              <h3 className="name">{item.name}</h3>
              <p className="salary">{item.salary}</p>
              <p className="experience">{item.experience}</p>
              <p className="city">
                <strong>City:</strong> {item.city}
              </p>
            </div>

            <button className="proposal-btn">Send Proposal</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CustomerReview;
