import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Benefits from "./components/Benefits";
import OfferTimer from "./components/OfferTimer";
import Portfolio from "./components/Portfolio";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div id="landing-container" className="bg-[#06040d] text-white min-h-screen relative font-sans antialiased selection:bg-emerald-500 selection:text-[#06040d] overflow-x-hidden">
      
      {/* Absolute Ambient Aura Gradients */}
      <div className="absolute top-0 left-0 right-0 h-[1000px] bg-gradient-to-b from-emerald-500/5 via-teal-500/2 to-transparent pointer-events-none -z-10" />
      
      {/* Main Top Header Navbar */}
      <Header />

      <main id="landing-main-content">
        {/* Core Conversion Sections */}
        <Hero />
        
        <Benefits />
        
        <OfferTimer />
        
        <Portfolio />
        
        <Testimonials />
        
        <FAQ />
      </main>

      {/* Corporate Operational Footer */}
      <Footer />
    </div>
  );
}
