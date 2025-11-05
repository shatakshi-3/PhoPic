import React, { useState } from 'react';
import ImageDisplay from './ImageDisplay';

// --- MOCK DATA ---
// In a real app, this would come from your API
const mockImageData = {
  sunset: [
    { id: 1, url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wyMDIwNzJ8MHwxfHNlYXJjaHwxfHxzdW5zZXQlMjBsYW5kc2NhcGV8ZW58MHx8fHwxNzI4MzU4MjU0fDA&ixlib=rb-4.0.3&q=80&w=1080', caption: 'Golden hour' },
    { id: 2, url: 'https://images.unsplash.com/photo-1501426026826-31c667bdf23d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wyMDIwNzJ8MHwxfHNlYXJjaHwyfHxzdW5zZXQlMjBiZWFjaHxlbnwwfHx8fDE3MjgzNTgyNzd8MA&ixlib=rb-4.0.3&q=80&w=1080', caption: 'Beach sunset' },
    { id: 3, url: 'https://images.unsplash.com/photo-1470252649378-9c29740c9f80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wyMDIwNzJ8MHwxfHNlYXJjaHw1fHxzdW5zZXQlMjBmb3Jlc3R8ZW58MHx8fHwxNzI4MzU4Mjk0fDA&ixlib=rb-4.0.3&q=80&w=1080', caption: 'Misty forest' },
  ],
  city: [
    { id: 4, url: 'https://images.unsplash.com/photo-1512850183-6d0b4f489E13?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wyMDIwNzJ8MHwxfHNlYXJjaHwyfHxjaXR5JTIwbmlnaHR8ZW58MHx8fHwxNzI4MzU4MzE3fDA&ixlib=rb-4.0.3&q=80&w=1080', caption: 'Night lights' },
    { id: 5, url: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wyMDIwNzJ8MHwxfHNlYXJjaHwxfHxjaXR5JTIwYWVyaWFsfGVufDB8fHx8MTcyODM1ODMyNnww&ixlib=rb-4.0.3&q=80&w=1080', caption: 'From above' },
  ],
};
// --- END MOCK DATA ---


const Home = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = () => {
    if (!searchTerm) return;
    
    setLoading(true);
    setImages([]); // Clear previous images

    // ==========================================================
    // == API CALL GOES HERE ==
    // ==========================================================
    // You would use fetch() or axios here to call your backend.
    // e.g., fetch(`/api/images?prompt=${searchTerm}`)
    //   .then(res => res.json())
    //   .then(data => {
    //     setImages(data.images);
    //     setLoading(false);
    //   })
    //   .catch(err => {
    //     console.error(err);
    //     setLoading(false);
    //   });

    // --- MOCK API CALL (Remove this in production) ---
    console.log(`Searching for: ${searchTerm}`);
    setTimeout(() => {
      // We'll use the mock data based on the search term
      const results = mockImageData[searchTerm.toLowerCase()] || [];
      setImages(results);
      setLoading(false);
    }, 1000); // Simulate 1 second network delay
    // --- End Mock API Call ---
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-left">
        <h1 className="hero-title">
          PhoPic: <br />
          <span>Pick Your Photo.</span>
        </h1>
        <div className="search-container">
          <input
            type="text"
            className="search-input"
            placeholder="Enter a photo prompt (e.g., 'sunset')"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          />
          <button className="search-button" onClick={handleSearch} disabled={loading}>
            {loading ? '...' : 'Search'}
          </button>
        </div>
      </div>
      <div className="hero-right">
        <ImageDisplay images={images} />
      </div>
    </section>
  );
};

export default Home;