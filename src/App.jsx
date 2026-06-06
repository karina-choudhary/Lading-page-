import React from 'react';
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Service from "./components/Service";
import Testimonial from "./components/Testimonial";
import Newletter from "./components/Newletter";
import Footer from "./components/Footer";
import HelpSection from "./components/HelpSection";



function App() {
  return (
    <>
    
      <Navbar />
      <Hero />
      <About />
      <Service />
      <Testimonial />
      <Newletter />
      <HelpSection/>
      <Footer />
    </>
  );
}

export default App;