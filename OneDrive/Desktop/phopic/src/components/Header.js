import React from 'react';

const Header = () => {
  return (
    <header className="header">
      <a href="#home" className="logo">
        <strong>PhoPic</strong>
      </a>
      <nav>
        <ul className="nav-links">
          <li><a href="#home" className="active">Home</a></li>
          <li><a href="#about">About Us</a></li>
          <li><a href="#contact">Contact Us</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;