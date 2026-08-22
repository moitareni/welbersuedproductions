import React, { useState, useEffect, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { View, Environment } from '@react-three/drei';
import * as THREE from 'three';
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

        {/* Global 3D Canvas */}
        <Canvas
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            pointerEvents: 'none',
            zIndex: 10,
          }}
          eventSource={document.getElementById('root') || undefined}
          eventPrefix="client"
          dpr={[1, 2]}
          shadows
          gl={{
            antialias: true,
            alpha: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.15,
          }}
        >
          <Suspense fallback={null}>
            {/* Shader Warm-up: Compila o PMREM e o cache de texturas do HDRI silenciosamente no background, evitando stutters no scroll */}
            <Environment preset="studio" />
          </Suspense>
          <View.Port />
        </Canvas>

        {/* ScrollSmoother DOM Structure */}
        <div id="smooth-wrapper">
          <div id="smooth-content">
            {/* Main Sections */}
            <main className="w-full relative">
              <div className="relative w-full">
                <HeroSection />
              </div>
              <AboutSection isReady={isSmootherReady} />
              <div className="relative w-full">
                <PortfolioSection />
                {/* Ambient Red Glow between Portfolio Player and Testimonials 3D Room (Unclipped) */}
                <div
                  className="absolute -bottom-60 -left-16 sm:left-1/2 sm:-translate-x-1/2 w-[800px] md:w-[1200px] h-[800px] md:h-[1200px] rounded-full pointer-events-none z-20"
                  style={{ background: 'radial-gradient(circle at center, rgba(255,0,0,0.06) 0%, transparent 65%)' }}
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
