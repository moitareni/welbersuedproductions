import React, { useState } from 'react';
import { AudioProvider } from './context/AudioContext';
import { Navbar } from './components/navbar/Navbar';
import { HeroSection } from './components/hero/HeroSection';
import { AboutSection } from './components/about/AboutSection';
import { PortfolioSection } from './components/portfolio/PortfolioSection';
import { TestimonialsSection } from './components/testimonials/TestimonialsSection';
import { ContactModal } from './components/conclusion/ContactModal';

export const App: React.FC = () => {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <AudioProvider>
      <div className="relative min-h-screen w-full bg-onyx text-platinum selection:bg-brand-red selection:text-white">
        {/* Global Navigation Bar */}
        <Navbar onOpenContact={() => setIsContactOpen(true)} />

        {/* Main Sections */}
        <main className="w-full">
          <HeroSection />
          <AboutSection />
          <PortfolioSection />
          <TestimonialsSection onOpenContact={() => setIsContactOpen(true)} />
        </main>

        {/* Interactive Contact Modal */}
        <ContactModal
          isOpen={isContactOpen}
          onClose={() => setIsContactOpen(false)}
        />
      </div>
    </AudioProvider>
  );
};

export default App;
