import React from 'react';
import './Footer.css';

const Footer = () => (
  <footer className="footer">
    <div className="footer-container">
      <div className="footer-brand">AGENCY WHICH MAKE DREAMS TRUE</div>
      <div className="footer-links">
        <a href="https://wa.me/91XXXXXXXXXX" target="_blank" rel="noopener noreferrer">WhatsApp</a>
        <a href="mailto:your@email.com">Email</a>
        <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer">GitHub</a>
      </div>
      <div className="footer-copyright">
        © {new Date().getFullYear()} PriyanshuAI. All Rights Reserved.
      </div>
    </div>
  </footer>
);

export default Footer;