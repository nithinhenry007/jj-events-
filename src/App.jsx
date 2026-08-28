import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MovingGallery from './components/MovingGallery';
import SignaturePillars from './components/SignaturePillars';
import CorporateEvents from './components/CorporateEvents';
import EstimateStudio from './components/EstimateStudio';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import ConciergeModal from './components/ConciergeModal';

export default function App() {
  const [isConciergeOpen, setIsConciergeOpen] = useState(false);
  const [conciergeInitialData, setConciergeInitialData] = useState({});

  const handleOpenConcierge = (data = {}) => {
    setConciergeInitialData(data);
    setIsConciergeOpen(true);
  };

  const handleCloseConcierge = () => {
    setIsConciergeOpen(false);
    setConciergeInitialData({});
  };

  return (
    <div className="min-h-[100dvh] bg-onyx-950 text-sandstone-100 relative selection:bg-gold-500 selection:text-onyx-950">
      
      {/* Fixed Ambient Grain Texture (Pointer-events-none, GPU safe) */}
      <div 
        className="fixed inset-0 z-40 pointer-events-none opacity-[0.025] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />

      {/* Floating Transparent Flying Header with Official Logo */}
      <Navbar onOpenConcierge={() => handleOpenConcierge()} />

      {/* Main Experience Stream */}
      <main>
        {/* Full-Cover Background Hero Section */}
        <Hero onOpenConcierge={() => handleOpenConcierge()} />
        
        {/* Continuous Moving Slide Visual Showcase in One Frame */}
        <MovingGallery onOpenConcierge={(data) => handleOpenConcierge(data)} />
        
        {/* Signature Pillars of Royal Craftsmanship */}
        <SignaturePillars onOpenConcierge={(data) => handleOpenConcierge(data)} />
        
        {/* Luxury Corporate Galas & Summits */}
        <CorporateEvents onOpenConcierge={(data) => handleOpenConcierge(data)} />
        
        {/* Clean, Frictionless Plan & Estimate Studio */}
        <EstimateStudio onOpenConcierge={(estimateData) => handleOpenConcierge(estimateData)} />
        
        {/* High-Society Testimonials & Accolades */}
        <Testimonials />
      </main>

      {/* Royal Footer with Official Logo */}
      <Footer onOpenConcierge={() => handleOpenConcierge()} />

      {/* Royal Consultation Concierge Dialog */}
      <ConciergeModal
        isOpen={isConciergeOpen}
        onClose={handleCloseConcierge}
        initialData={conciergeInitialData}
      />

    </div>
  );
}
