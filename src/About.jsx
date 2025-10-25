import React from 'react';
import './About.css';

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about-container">
        <h2 className="about-title">About Me</h2>
        <div className="about-flex">
         <div className="about-avatar">
  <video
    src="/AVV.mp4"
    className="about-video"
    autoPlay
    loop
    muted
    playsInline
    width={200} height={200}
    style={{ borderRadius: '100%' }}
  />
</div>
          <div className="about-content">
            <p className="about-description">
              Hi, I'm Priyanshu — an automation and AI enthusiast, video editor, and developer.
              I help creators and startups <span className="neon">scale smarter</span> using cutting-edge tech and creative automation.<br /><br />
              <span className="neon">Transforming ideas into visuals, bots, and business tools…</span>
            </p>
            <div className="about-lists">
              <div>
                <h3>Tech Stack</h3>
                <ul>
                  <li>⚛️ React.js, Node.js, Express</li>
                  <li>🤖 OpenAI API, Automation Bots</li>
                  <li>🎬 Premiere Pro, Runway ML</li>
                  <li>💻 MongoDB, REST APIs</li>
                </ul>
              </div>
              <div>
                <h3>What I Do</h3>
                <ul>
                  <li>AI bot development & automation</li>
                  <li>Video editing & post-production</li>
                  <li>AI visual & audio content creation</li>
                  <li>Web app design (landing pages, tools, portals)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;