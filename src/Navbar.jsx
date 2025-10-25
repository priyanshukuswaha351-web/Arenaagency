import React from 'react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <span>&lt;PriyanshuAI&gt;</span>
      </div>
      <ul className="navbar-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#services">Services</a></li>
        <li><a href="#portfolio">Portfolio</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
      <a href="https://wa.me/91XXXXXXXXXX" 
         className="navbar-whatsapp" 
         target="_blank" 
         rel="noopener noreferrer">
        💬 Chat on WhatsApp
      </a>
    </nav>
  );
};

export default Navbar;