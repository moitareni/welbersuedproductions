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
import { Footer } from './components/footer/Footer';
import { ContactModal } from './components/conclusion/ContactModal';
import { Preloader } from './components/preloader/Preloader';
import { gsap, ScrollSmoother, ScrollTrigger } from './utils/gsapSetup';

export const App: React.FC = () => {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isSmootherReady, setIsSmootherReady] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // 1. Initialize single global ScrollSmoother instance FIRST
    const smoother = ScrollSmoother.create({
      wrapper: '#smooth-wrapper',
      content: '#smooth-content',
      smooth: 1.8, // Increased for a more buttery, premium scroll feel
      smoothTouch: 0.15,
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

  // Dedicated useEffect for transitions
  useEffect(() => {
    if (!isSmootherReady) return;

    let st: ScrollTrigger | null = null;

    // We use a timeout to let React render the elements after isSmootherReady
    const timer = setTimeout(() => {
      const heroLogo = document.getElementById('hero-logo');
      const headerLogo = document.getElementById('header-logo');
      const proxyLogo = document.getElementById('logo-proxy');

      const headerNav = document.getElementById('header-nav');

      if (heroLogo && headerLogo && proxyLogo) {
        // --- 1. Proxy Logo Animation ---

        // Force initial state for proxy logo
        gsap.set([proxyLogo, headerLogo], { opacity: 0 });
        gsap.set(heroLogo, { clearProps: 'opacity' });

        st = ScrollTrigger.create({
          trigger: '#hero',
          start: 'top top',
          end: '+=450',
          scrub: true,
          onUpdate: (self) => {
            const progress = self.progress;

            // Handle Logo Transition
            if (progress === 0) {
              gsap.set([proxyLogo, headerLogo], { opacity: 0 });
              gsap.set(heroLogo, { clearProps: 'opacity' });
            } else if (progress === 1) {
              gsap.set([proxyLogo, heroLogo], { opacity: 0 });
              gsap.set(headerLogo, { opacity: 1 });
            } else {
              // Hide both original logos and show proxy
              gsap.set([heroLogo, headerLogo], { opacity: 0 });
              gsap.set(proxyLogo, { opacity: 1 });

              // Get current rects
              const heroRect = heroLogo.getBoundingClientRect();
              const headerRect = headerLogo.getBoundingClientRect();

              // Interpolate with the moving heroRect for a nice ease-out curve
              const targetTop = heroRect.top + (headerRect.top - heroRect.top) * progress;
              const targetLeft = heroRect.left + (headerRect.left - heroRect.left) * progress;
              const targetWidth = heroRect.width + (headerRect.width - heroRect.width) * progress;

              gsap.set(proxyLogo, {
                top: targetTop,
                left: targetLeft,
                width: targetWidth,
                height: 'auto'
              });
            }
          }
        });

        // --- 2. Nav Items Animation ---
        if (headerNav) {
          // Both headerNav and headerLogo are fixed outside smooth-content, 
          // so their natural bounds don't change with scroll.

          // clear x first in case of re-runs
          gsap.set(headerNav, { clearProps: 'x' });
          const navRect = headerNav.getBoundingClientRect();
          const headerRect = headerLogo.getBoundingClientRect();

          // We want the nav items to start at the header logo's left edge
          const startX = headerRect.left - navRect.left;

          gsap.fromTo(headerNav,
            {
              x: startX,
              opacity: 1 // Override opacity-0 class immediately
            },
            {
              x: 0,
              opacity: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: '#hero',
                start: 'top top',
                end: '+=450',
                scrub: true
              }
            }
          );
        }
      }
    }, 250); // slight delay to ensure DOM is fully populated

    return () => {
      clearTimeout(timer);
      if (st) st.kill();
    };
  }, [isSmootherReady]);

  return (
    <AudioProvider>
      <div className="relative min-h-screen w-full bg-onyx text-platinum selection:bg-brand-red selection:text-white">
        <div className="noise" />
        {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}

        {/* Global Navigation Bar - Fixed outside smooth-content */}
        <Navbar onOpenContact={() => setIsContactOpen(true)} />

        {/* Logo Transition Proxy */}
        <img
          id="logo-proxy"
          src="/assets/LOGO/LOGO.svg"
          alt=""
          className="fixed z-60 pointer-events-none opacity-0"
          style={{ transformOrigin: 'top left' }}
        />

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
                <HeroSection onOpenContact={() => setIsContactOpen(true)} />
              </div>
              <AboutSection isReady={isSmootherReady} />
              <div className="relative w-full">
                <PortfolioSection />
                {/* Ambient Red Glow between Portfolio Player and Testimonials 3D Room (Unclipped) */}
                <div
                  className="absolute -bottom-60 -left-16 sm:left-1/2 sm:-translate-x-1/2 w-200 md:w-300 h-200 md:h-300 rounded-full pointer-events-none z-20"
                  style={{ background: 'radial-gradient(circle at center, rgba(255,0,0,0.06) 0%, transparent 65%)' }}
                  aria-hidden="true"
                />
              </div>
              <TestimonialsSection
                onOpenContact={() => setIsContactOpen(true)}
                isReady={isSmootherReady}
                shouldRender3D={true}
              />
              <Footer onOpenContact={() => setIsContactOpen(true)} />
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
