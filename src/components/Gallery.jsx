import React from 'react';
import './Gallery.css'; // Make sure to import the CSS file!

const Gallery = () => {
  // Array of image objects so you can easily update your gallery later
  const galleryImages = [
    { id: 1, src: "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=800", alt: "Resort Pool" },
    { id: 2, src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800", alt: "Resort View" },
    { id: 3, src: "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=800", alt: "Beachfront" },
    { id: 4, src: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=800", alt: "Lounge Area" },
    { id: 5, src: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=800", alt: "Ocean View" },
    { id: 6, src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800", alt: "Tropical Beach" },
    { id: 7, src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800", alt: "Delicious Food 1" },
    { id: 8, src: "https://images.unsplash.com/photo-1544025162-831103fc964a?q=80&w=800", alt: "Delicious Food 2" },
    { id: 9, src: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=800", alt: "Delicious Food 3" },
    { id: 10, src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=800", alt: "Event Setup" },
    { id: 11, src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=800", alt: "Outdoor Dining" },
    { id: 12, src: "https://images.unsplash.com/photo-1551882547-ff40c0d1398c?q=80&w=800", alt: "Room Interior" }
    // Just add more { id: X, src: "...", alt: "..." } here to expand the grid!
  ];

  return (
    <div className="gallery-page">
      {/* Light Gray Header Section */}
      <div className="gallery-header">
        <h1>Gallery</h1>
      </div>

      {/* The Image Grid */}
      <div className="gallery-container">
        <div className="gallery-grid">
          {galleryImages.map((image) => (
            <div key={image.id} className="gallery-item">
              <img src={image.src} alt={image.alt} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;