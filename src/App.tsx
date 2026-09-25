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

    let animationCtx: gsap.Context | null = null;

    // We use a timeout to let React render the elements after isSmootherReady
    const timer = setTimeout(() => {
      const heroLogo = document.getElementById('hero-logo');
      const headerLogo = document.getElementById('header-logo');
      const proxyLogo = document.getElementById('logo-proxy');

      const headerNav = document.getElementById('header-nav');

      if (heroLogo && headerLogo && proxyLogo) {
        // --- GSAP Context for full lifecycle control ---
        let ctx = gsap.context(() => {
          // --- 1. Proxy Logo Animation ---
          let cachedHeaderRect: DOMRect | null = null;

          // Force initial state for proxy logo
          gsap.set([proxyLogo, headerLogo], { opacity: 0 });
          gsap.set(heroLogo, { clearProps: 'opacity' });

          ScrollTrigger.create({
            trigger: '#hero',
            start: 'top top',
            end: '+=450',
            scrub: true,
            onRefresh: () => {
              cachedHeaderRect = headerLogo.getBoundingClientRect();
            },
            onUpdate: (self) => {
              const progress = self.progress;

              // Check if we are on mobile dynamically during the update
              const isMobile = window.innerWidth < 768;

              if (isMobile) {
                // Mobile: Hero logo rola 100% natural com a página e proxy desativado.
                gsap.set(heroLogo, { clearProps: 'opacity' });
                gsap.set(proxyLogo, { opacity: 0 });

                // Detecta se a logo do Hero já saiu de cena (passou para trás da navbar)
                const heroRect = heroLogo.getBoundingClientRect();
                const isOutOfScene = heroRect.bottom <= 65;

                if (isOutOfScene) {
                  // Aparição suave, fluida e elegante quando a logo do hero sai de cena
                  if (headerLogo.dataset.state !== 'visible') {
                    headerLogo.dataset.state = 'visible';
                    gsap.fromTo(
                      headerLogo,
                      { y: -12, opacity: 0, scale: 0.92, filter: 'blur(4px)' },
                      {
                        y: 0,
                        opacity: 1,
                        scale: 1,
                        filter: 'blur(0px)',
                        duration: 0.55,
                        ease: 'power3.out',
                        clearProps: 'filter',
                        overwrite: 'auto'
                      }
                    );
                  }
                } else {
                  // Ao rolar de volta para cima e o Hero reaparecer, a logo da navbar sai suavemente
                  if (headerLogo.dataset.state === 'visible') {
                    headerLogo.dataset.state = 'hidden';
                    gsap.to(headerLogo, {
                      y: -10,
                      opacity: 0,
                      scale: 0.92,
                      filter: 'blur(3px)',
                      duration: 0.3,
                      ease: 'power2.in',
                      overwrite: 'auto'
                    });
                  } else if (!headerLogo.dataset.state) {
                    headerLogo.dataset.state = 'hidden';
                    gsap.set(headerLogo, { opacity: 0, y: -10, scale: 0.92 });
                  }
                }
                return;
              }

              // --- DESKTOP LOGIC (100% intocável) ---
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

                const heroRect = heroLogo.getBoundingClientRect();
                const headerRect = cachedHeaderRect || headerLogo.getBoundingClientRect();

                const targetTop = heroRect.top + (headerRect.top - heroRect.top) * progress;
                const targetLeft = heroRect.left + (headerRect.left - heroRect.left) * progress;
                const targetWidth = heroRect.width + (headerRect.width - heroRect.width) * progress;

                if (!proxyLogo.dataset.baseWidth) {
                  gsap.set(proxyLogo, { top: 0, left: 0, width: 1000 });
                  proxyLogo.dataset.baseWidth = "1000";
                }

                const scale = targetWidth / 1000;
                gsap.set(proxyLogo, {
                  x: targetLeft,
                  y: targetTop,
                  scale: scale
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
        }); // End gsap.context

        animationCtx = ctx; // Save context for cleanup
      }
    }, 250); // slight delay to ensure DOM is fully populated

    return () => {
      clearTimeout(timer);
      if (animationCtx) animationCtx.revert();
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
            <Environment preset="apartment" />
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
