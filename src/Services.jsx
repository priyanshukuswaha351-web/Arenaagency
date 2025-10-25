import React from 'react';
import './Services.css';

const Services = () => {
  const services = [
    {
      id: 1,
      icon: '🧠',
      title: 'AI Automation & Bot Development',
      description: 'Automate your process. From Telegram & WhatsApp bots to custom OpenAI integrations — build smarter systems that save time.'
    },
    {
      id: 2,
      icon: '💻',
      title: 'Website Development (React + Node.js)',
      description: 'Modern, fast, and functional. I create landing pages, business sites, and AI-enhanced dashboards tailored to your brand.'
    },
    {
      id: 3,
      icon: '🎬',
      title: 'Video Editing & Post Production',
      description: 'Transform clips into cinematic stories — perfect for DJs, influencers, and brands. Smooth cuts, clean sound, and AI-powered enhancements.'
    },
    {
      id: 4,
      icon: '🎨',
      title: 'AI Visual & Voice Content',
      description: 'Generate powerful visuals and voices. From AI video scenes to dubbing, narrations, and creative concept visuals.'
    },
    {
      id: 5,
      icon: '📈',
      title: 'Social Media Automation Tools',
      description: 'Automate content creation & posting. Schedule reels, auto-generate captions, and track analytics — hands-free.'
    }
  ];

  return (
    <section className="services" id="services">
      <div className="services-container">
        <h2 className="services-title">My Services</h2>
        <p className="services-subtitle">From automation to visuals — everything built for impact.</p>
        
        <div className="services-grid">
          {services.map((service) => (
            <div key={service.id} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;