import React, { useState } from "react";
import "../../styles/Support.css";

const SupportPage = () => {

  const [activeFAQ, setActiveFAQ] = useState(null);

  const toggleFAQ = (index) => {
    setActiveFAQ(activeFAQ === index ? null : index);
  };

  const faqs = [
    {
      question: "How do I track my order?",
      answer: "You can track your order from the 'My Orders' page in the navigation bar."
    },
    {
      question: "How do I cancel my order?",
      answer: "Go to My Orders, select the order and click cancel before it is prepared."
    },
    {
      question: "How long does refund take?",
      answer: "Refunds are processed within 3-5 working days to your payment method."
    },
    {
      question: "Can I change delivery address?",
      answer: "Yes, you can change the address before the order is dispatched."
    },
    {
      question: "Is customer support available 24/7?",
      answer: "Yes, our customer support team is available all day for assistance."
    }
  ];

  return (
    <div className="support-container">

      {/* HEADER */}
      <div className="support-header">
        <h1>🎧 Customer Support</h1>
        <p>We're here to help you anytime</p>
      </div>

      {/* BANNER */}
      <div className="support-banner">
        <img
          src="https://images.unsplash.com/photo-1556745757-8d76bdb6984b"
          alt="support banner"
        />
      </div>

      {/* SUPPORT OPTIONS */}

      <div className="support-grid">

        <div className="support-card">
          <img src="https://cdn-icons-png.flaticon.com/512/597/597177.png" alt="call"/>
          <h3>Call Support</h3>
          <p>+91 9876543210</p>
        </div>

        <div className="support-card">
          <img src="https://cdn-icons-png.flaticon.com/512/561/561127.png" alt="email"/>
          <h3>Email Us</h3>
          <p>support@foodfleet.com</p>
        </div>

        <div className="support-card">
          <img src="https://cdn-icons-png.flaticon.com/512/2462/2462719.png" alt="chat"/>
          <h3>Live Chat</h3>
          <p>Available 24/7</p>
        </div>

      </div>


      {/* CONTACT FORM */}

      <div className="contact-form-section">

        <h2>Contact Our Team</h2>

        <form className="contact-form">

          <input type="text" placeholder="Your Name" required />

          <input type="email" placeholder="Your Email" required />

          <input type="text" placeholder="Order ID (optional)" />

          <textarea placeholder="Write your message..." rows="5"></textarea>

          <button type="submit">Send Message</button>

        </form>

      </div>


      {/* FAQ SECTION */}

      <h2 className="faq-title">Frequently Asked Questions</h2>

      <div className="faq">

        {faqs.map((faq, index) => (

          <div key={index} className="faq-item">

            <div
              className="faq-question"
              onClick={() => toggleFAQ(index)}
            >

              <h4>{faq.question}</h4>

              <span className="faq-icon">
                {activeFAQ === index ? "-" : "+"}
              </span>

            </div>

            {activeFAQ === index && (
              <p className="faq-answer">{faq.answer}</p>
            )}

          </div>

        ))}

      </div>

    </div>
  );
};

export default SupportPage;