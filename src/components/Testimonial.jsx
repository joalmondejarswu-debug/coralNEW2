import React from 'react';
import './Testimonial.css';
import Test from '../assets/test.png'

const Testimonial = () => {
  return (
    <section className="testimonial-section">
      {/* FRAME WRAPPER to handle left/right margins */}
      <div className="testimonial-frame">
        {/* LEFT SIDE: Image */}
        <div className="testimonial-image">
          <img src={Test} alt="About Us" />
        </div>

        {/* RIGHT SIDE: Text */}
        <div className="testimonial-content">
          <div className="quote-icon">
            {/* Elegant Teal Double Quotes SVG */}
            <svg width="55" height="40" viewBox="0 0 55 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M25 40H0V22.2222C0 9.9495 9.9495 0 22.2222 0V8.88889C14.8586 8.88889 8.88889 14.8586 8.88889 22.2222H25V40ZM55 40H30V22.2222C30 9.9495 39.9495 0 52.2222 0V8.88889C44.8586 8.88889 38.8889 14.8586 38.8889 22.2222H55V40Z" fill="#054659"/>
            </svg>
          </div>
          <p className="quote-text">
            Our stay was comfortable and enjoyable from start to finish. The location was convenient, 
            the staff were friendly, and the suites were well maintained and inviting. 
            We would gladly stay here again.
          </p>
          {/* UPDATED: Stacked, Bold, highly visible author attribution */}
          <div className="quote-author">
            <span className="author-name">Kristine Jamandre</span>
            <span className="author-title">-Guest</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;