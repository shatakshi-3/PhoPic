import React, { useState, useEffect } from 'react';

// This component will show a simple carousel effect
const ImageDisplay = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    // This effect creates the slideshow
    if (images.length > 1) {
      const interval = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
      }, 3000); // Change image every 3 seconds

      return () => clearInterval(interval); // Cleanup on unmount
    }
  }, [images]);

  if (!images || images.length === 0) {
    return (
      <div className="image-display-placeholder">
        <h3>Search for a prompt to see photos!</h3>
      </div>
    );
  }

  return (
    <div className="image-carousel">
      {images.map((image, index) => (
        <img
          key={image.id}
          src={image.url}
          alt={image.caption}
          className={`carousel-image ${index === currentIndex ? 'active' : ''}`}
        />
      ))}
    </div>
  );
};

export default ImageDisplay;