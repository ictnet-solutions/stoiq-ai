import React from 'react';
import ParticleBackground from './components/ParticleBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './sections/Features';
import ScaleWithConfidence from './sections/ScaleWithConfidence';
import AgentDesigner from './sections/AgentDesigner';
import AIEngineeringStudio from './sections/AIEngineeringStudio';
import LiveAgentCollaboration from './sections/LiveAgentCollaboration';
import CaseStudies from './sections/CaseStudies';
import About from './sections/About';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#020817] text-white selection:bg-[#7CFF4D]/30 selection:text-[#95FF69]">
      {/* Ambient Command Center Grid & Floating Particles */}
      <ParticleBackground />

      {/* Sticky Navigation Bar */}
      <Navbar />

      {/* Main Single-Page Scrolling Content */}
      <main>
        <Hero />
        <Features />
        <ScaleWithConfidence />
        <AgentDesigner />
        <AIEngineeringStudio />
        <LiveAgentCollaboration />
        <CaseStudies />
        <About />
      </main>

      {/* Premium Dark Footer */}
      <Footer />
    </div>
  );
}

