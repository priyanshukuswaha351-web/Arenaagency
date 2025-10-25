import React from 'react';
import './ToolBanner.css';

const ToolBanner = () => (
  <section className="tools-banner">
    <video
      className="banner-video"
      src="/BAR2.mp4"  // Apna video yahan daalo (public folder me)
      autoPlay
      loop
      muted
      playsInline
      style={{ width: '100%', height: 'auto' }}
    />
  </section>
);

export default ToolBanner;