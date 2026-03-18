import React from 'react';
import './AboutPage.css';

const AboutPage = () => {
  return (
    <div className="about-page">
      {/* HEADER SECTION */}
      <div className="about-header-section">
        <h1>About Us</h1>
        <div className="teal-divider"></div>
      </div>

      {/* TEXT SECTION */}
      <section className="about-text-content">
        <h2>Our Property</h2>
        <p>
          <strong>Coralpoint Gardens Suites and Residences</strong> is a serene garden-inspired development located within 
          Metro Cebu, offering a peaceful escape while remaining conveniently close to key business districts, 
          shopping areas, and leisure destinations.
        </p>
        <p>
          It is an ideal retreat for travelers, families, and long-stay guests seeking comfort and convenience in a 
          relaxed environment. Surrounded by landscaped gardens, guests can unwind in a tranquil setting 
          while enjoying modern facilities designed for everyday living and leisure.
        </p>
        <p>
          Coralpoint Gardens offers a variety of accommodation options to suit different needs and lifestyles, 
          including well-appointed suites and fully furnished residences for short-term and extended stays. Each 
          unit is thoughtfully designed to provide spacious living areas, functional amenities, and a warm, home-like atmosphere.
        </p>
        <p>
          Additional facilities and services are available to enhance each stay, allowing guests to relax, 
          recharge, and enjoy a comfortable living experience. Whether visiting for business or leisure, Coralpoint 
          Gardens Suites and Residences provides a welcoming space that feels like a true home away from home.
        </p>
      </section>

      {/* IMAGE GRID SECTION */}
      <section className="about-gallery">
        <div className="gallery-item">
          <img src="https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1000" alt="Resort View" />
        </div>
        <div className="gallery-item">
          <img src="https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=1000" alt="Pool Area" />
        </div>
        <div className="gallery-item">
          <img src="https://images.unsplash.com/photo-1572331165267-854da2b00ca1?q=80&w=1000" alt="Beach View" />
        </div>
        <div className="gallery-item">
          <img src="https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=1000" alt="Aerial View" />
        </div>
      </section>
    </div>
  );
};

export default AboutPage;