import React from 'react';
import { useNavigate } from 'react-router-dom'; // 1. Import the hook
import './About.css';
import aboutUsImg from '../assets/aboutus.png';

const About = () => {
  const navigate = useNavigate(); // 2. Initialize navigation

  const handleLearnMoreClick = () => {
    // 3. Navigate to the about route 
    // (Update '/about' if your actual route path is different)
    navigate('/about'); 
  };

  return (
    <section className="about-section" id="about">
      <div className="about-content">
        <h3>About Us</h3>
        <div className="teal-line"></div>

        <p className="about-text-main">
          Coralpoint Gardens Suites and Residences is a peaceful garden-inspired retreat offering 
          comfortable suites and residences in a relaxed coastal setting. Conveniently located within 
          Metro Cebu, it provides easy access to nearby business districts, beaches, and city attractions.
        </p>

        <p className="about-text-secondary">
          It is an inviting haven for travelers, families, and long-stay guests seeking comfort and 
          convenience. Guests can unwind in lush garden surroundings, enjoy modern amenities, and 
          relax in thoughtfully designed living spaces. Coralpoint Gardens also offers spacious suites 
          and fully equipped residences, making it ideal for both short stays and extended living.
        </p>

        {/* 4. Add the onClick handler to the button */}
        <button className="learn-more-btn" onClick={handleLearnMoreClick}>
          Learn More
        </button>
      </div>

      <div className="about-image">
       {/* 2. Use the variable inside curly braces {} */}
       <img src={aboutUsImg} alt="About Us" />
      </div>
    </section>
  );
};

export default About;