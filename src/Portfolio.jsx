import React from 'react';
import './Portfolio.css';

const Portfolio = () => {
  const projects = [
    {
      id: 1,
      title: 'DJ Promo Edit',
      category: 'Video Editing',
      description: 'Cinematic club promo with AI upscaling and color grading.',
      tools: ['Premiere Pro', 'AI Upscale'],
      image: '/placeholder-project1.jpg',
    },
    {
      id: 2,
      title: 'AceAlertBot',
      category: 'Bot Development',
      description: 'Telegram bot for live tennis match predictions using AI.',
      tools: ['Node.js', 'Telegram API', 'OpenAI'],
      image: '/SAM.jpg',
    },
    {
      id: 3,
      title: 'Startup Landing Page',
      category: 'Web Development',
      description: 'React landing page with AI chatbot integration.',
      tools: ['React', 'Node.js', 'OpenAI API'],
      image: '/placeholder-project3.jpg',
    },
    {
      id: 4,
      title: 'AI Narration Short',
      category: 'AI Content',
      description: 'Cinematic AI-generated short with custom voice narration.',
      tools: ['Runway ML', 'ElevenLabs', 'Premiere Pro'],
      image: '/placeholder-project4.jpg',
    },
  ];

  return (
    <section className="portfolio" id="portfolio">
      <div className="portfolio-container">
        <h2 className="portfolio-title">My Work</h2>
        <p className="portfolio-subtitle">Projects that blend AI, automation, and creativity.</p>
        
        <div className="portfolio-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-image" style={{ backgroundImage: `url(${project.image})` }}>
                <div className="project-overlay">
                  <span className="project-category">{project.category}</span>
                </div>
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tools">
                  {project.tools.map((tool, index) => (
                    <span key={index} className="tool-tag">{tool}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;