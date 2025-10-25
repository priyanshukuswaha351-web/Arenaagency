import React from 'react';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="hero">
      {/* Background Video */}
      <video autoPlay loop muted playsInline className="hero-video">
        <source src="/M2.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="hero-overlay"></div>

      

      {/* Content */}
      <div className="hero-content">
        <h1 className="hero-headline">
          Where AI, Automation & Creativity Come Together.
        </h1>
        <p className="hero-subline">
          I build AI systems, automate workflows, and craft cinematic visuals — helping creators and startups scale smarter.
        </p>
        <div className="hero-buttons">
          <a href="#portfolio" className="btn btn-primary">
            ⚙️ See My Work
          </a>
          <a 
            href="https://wa.me/91XXXXXXXXXX" 
            className="btn btn-secondary"
            target="_blank"
            rel="noopener noreferrer"
          >
            💬 Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;