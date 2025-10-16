import React, { useState } from "react";
import "./FAQ.css";

const faqs = [
  {
    question: "What is Dealerbanao.com?",
    answer:
      "Dealerbanao.com is a business-to-business (B2B) platform that connects manufacturers, suppliers, and dealers across India, enabling them to grow and manage their business online.",
  },
  {
    question: "Who is the founder of Dealerbanao.com?",
    answer: "Dealerbanao.com was founded by Mr. Rohit Kumar, who envisioned creating an ecosystem to empower manufacturers and dealers digitally.",
  },
  {
    question: "Who is the Co-Founder of Dealerbanao.com?",
    answer: "The Co-Founder of Dealerbanao.com is Mr. Amit Sharma, who oversees business development and strategic partnerships.",
  },
  {
    question: "Why Dealerbanao.com?",
    answer:
      "Dealerbanao.com helps businesses reach verified dealers, expand their sales network, and manage proposals efficiently through its online platform.",
  },
  {
    question: "Where is Dealerbanao.com available?",
    answer:
      "Dealerbanao.com operates across India and is expanding globally to connect businesses in different regions.",
  },
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="faq-container">
      <h2 className="faq-title">Frequently Asked Questions</h2>

      <div className="faq-list">
        {faqs.map((item, index) => (
          <div className="faq-item" key={index}>
            <div
              className={`faq-question ${activeIndex === index ? "active" : ""}`}
              onClick={() => toggleFAQ(index)}
            >
              <span>Q{index + 1}. {item.question}</span>
              <span className="icon">{activeIndex === index ? "−" : "+"}</span>
            </div>

            {activeIndex === index && (
              <div className="faq-answer">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
