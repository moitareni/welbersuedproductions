import React, { useState, useEffect } from 'react';
import { AudioProvider } from './context/AudioContext';
import { Navbar } from './components/navbar/Navbar';
import { HeroSection } from './components/hero/HeroSection';
import { AboutSection } from './components/about/AboutSection';
import { PortfolioSection } from './components/portfolio/PortfolioSection';
import { TestimonialsSection } from './components/testimonials/TestimonialsSection';
import { ContactModal } from './components/conclusion/ContactModal';
import { ScrollSmoother, ScrollTrigger } from './utils/gsapSetup';

export const App: React.FC = () => {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isSmootherReady, setIsSmootherReady] = useState(false);

  useEffect(() => {
    // 1. Initialize single global ScrollSmoother instance FIRST
    const smoother = ScrollSmoother.create({
      wrapper: '#smooth-wrapper',
      content: '#smooth-content',
      smooth: 1.1,
      smoothTouch: 0.1,
      effects: true,
      normalizeScroll: false,
    });

    // 2. Mark smoother as ready so pinned sections build their ScrollTriggers in the right context
    setIsSmootherReady(true);

    // 3. Refresh ScrollTrigger to ensure all virtual dimensions and pin spacers align
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);

    return () => {
      clearTimeout(timer);
      smoother.kill();
    };
  }, []);

  return (
    <AudioProvider>
      <div className="relative min-h-screen w-full bg-onyx text-platinum selection:bg-brand-red selection:text-white">
        {/* Global Navigation Bar - Fixed outside smooth-content */}
        <Navbar onOpenContact={() => setIsContactOpen(true)} />

        {/* ScrollSmoother DOM Structure */}
        <div id="smooth-wrapper">
          <div id="smooth-content">
            {/* Main Sections */}
            <main className="w-full relative">
              <div className="relative w-full">
                <HeroSection />
                {/* Ambient Red Glow between Hero and About Section (Right Edge, Unclipped) */}
                <div
                  className="absolute -bottom-36 sm:-bottom-40 -right-24 sm:-right-36 w-75 h-75 sm:w-90 sm:h-90 rounded-full bg-brand-red/8 blur-[900px] pointer-events-none z-20"
                  aria-hidden="true"
                />
              </div>
              <AboutSection />
              <div className="relative w-full">
                <PortfolioSection />
                {/* Ambient Red Glow between Portfolio Player and Testimonials 3D Room (Unclipped) */}
                <div
                  className="absolute -bottom-60 -left-16 sm:left-1/2 -translate-x-1/2 w-150 h-150 rounded-full bg-brand-red/4 blur-[900px] pointer-events-none z-20"
                  aria-hidden="true"
                />
              </div>
              <TestimonialsSection
                onOpenContact={() => setIsContactOpen(true)}
                isReady={isSmootherReady}
              />
            </main>
          </div>
        </div>

        {/* Interactive Contact Modal - Fixed outside smooth-content */}
        <ContactModal
          isOpen={isContactOpen}
          onClose={() => setIsContactOpen(false)}
        />
      </div>
    </AudioProvider>
  );
};

export default App;
