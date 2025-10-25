import React from 'react';
import Navbar from './Navbar';
import HeroSection from './HeroSection';
import Services from './Services';
import Portfolio from './Portfolio';
import About from './About';
import ToolBanner from './ToolBanner';
import Contact from './Contact';
import Footer from './Footer';
function App() {
  return (
    <div>
      <Navbar />
      <HeroSection/>
      <Services/>
      <Portfolio/>
      <About/>
      <ToolBanner/>
      <Contact/>
      <Footer/>
    </div>
  );
}

export default App;