import React from 'react';
import { useNavigate } from 'react-router-dom'; // 1. Import the hook
import './Hero.css';

const Hero = () => {
  const navigate = useNavigate(); // 2. Initialize the navigation hook

  const handleBookClick = () => {
    // 3. Navigate to your accommodations route 
    // (Ensure '/accommodation' matches the exact path in your router setup)
    navigate('/accommodation'); 
  };

  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Luxury Suites & Residences <br /> Experience</h1>
        
        {/* 4. Add the onClick handler to the button */}
        <button className="book-btn" onClick={handleBookClick}>
          Book Here &gt;
        </button>
      </div>
    </section>
  );
};

export default Hero;