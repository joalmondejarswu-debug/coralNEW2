import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-section" id="contact">
      <div className="footer-content">
        
        {/* LEFT COLUMN: Follow Us */}
        <div className="footer-column">
          <h3>Follow Us</h3>
          <p>And keep up to date with Coralpoint Gardens Suites and Residences</p>
          <div className="social-icons">
            {/* Facebook Icon */}
            <a href="#" className="social-link">
              <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor">
                <path d="M12 2.04C6.5 2.04 2 6.53 2 12.06C2 17.06 5.66 21.21 10.44 21.96V14.96H7.9V12.06H10.44V9.85C10.44 7.34 11.93 5.96 14.15 5.96C15.21 5.96 16.12 6.04 16.12 6.04V8.51H15.01C13.77 8.51 13.38 9.28 13.38 10.07V12.06H16.15L15.71 14.96H13.38V21.96C18.16 21.21 21.82 17.06 21.82 12.06C21.82 6.53 17.32 2.04 12 2.04Z" />
              </svg>
            </a>
            
            {/* Instagram Icon */}
            <a href="#" className="social-link">
               <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor">
                <path d="M7.8,2H16.2C19.4,2 22,4.6 22,7.8V16.2A5.8,5.8 0 0,1 16.2,22H7.8C4.6,22 2,19.4 2,16.2V7.8A5.8,5.8 0 0,1 7.8,2M7.6,4A3.6,3.6 0 0,0 4,7.6V16.4C4,18.39 5.61,20 7.6,20H16.4A3.6,3.6 0 0,0 20,16.4V7.6C20,5.61 18.39,4 16.4,4H7.6M12,6.8A5.2,5.2 0 0,1 17.2,12A5.2,5.2 0 0,1 12,17.2A5.2,5.2 0 0,1 6.8,12A5.2,5.2 0 0,1 12,6.8M12,8.8A3.2,3.2 0 0,0 8.8,12A3.2,3.2 0 0,0 12,15.2A3.2,3.2 0 0,0 15.2,12A3.2,3.2 0 0,0 12,8.8M17.25,5.5A1.25,1.25 0 0,1 18.5,6.75A1.25,1.25 0 0,1 17.25,8A1.25,1.25 0 0,1 16,6.75A1.25,1.25 0 0,1 17.25,5.5Z" />
              </svg>
            </a>
          </div>
        </div>

        {/* RIGHT COLUMN: Contact Info */}
        <div className="footer-column contact-info">
          <h3>Contact</h3>
          
          <div className="contact-item">
            <span className="icon-pin">📍</span>
            <span>Punta Engaño Rd, Mactan Island, Lapu-Lapu City, 6015 Cebu</span>
          </div>
          
          <div className="contact-item">
            <span className="icon-phone">📞</span>
            <span>09537229489 | (032) 4012783</span>
          </div>
          
          <div className="contact-item">
            <span className="icon-mail">✉️</span>
            <a href="mailto:info@coralpointgardens.com">info@coralpointgardens.com</a>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="footer-bottom-bar"></div>
    </footer>
  );
};

export default Footer;