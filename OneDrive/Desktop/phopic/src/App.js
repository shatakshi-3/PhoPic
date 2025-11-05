import React from 'react';
import './App.css'; // Import the main stylesheet

// Import Components
import Header from './components/Header';
import Home from './components/Home';
import AboutUs from './components/AboutUs';
import ContactUs from './components/ContactUs';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app-container">
      <Header />
      
      <main className="content-wrap">
        <Home />
        <AboutUs />
        <ContactUs />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;