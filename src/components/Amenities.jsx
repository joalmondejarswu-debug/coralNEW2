import React from 'react';
import './Amenities.css';
import amenitiesImg from '../assets/Properties.png'; // Import your image

const Amenities = () => {
  return (
    <section className="amenities-section">
      <div className="amenities-header">
        <h2>Property Amenities</h2>
        <div className="teal-divider"></div>
      </div>

      <div className="amenities-image-container">
        <img src={amenitiesImg} alt="List of Property Amenities" className="amenities-img" />
      </div>
    </section>
  );
};

export default Amenities;