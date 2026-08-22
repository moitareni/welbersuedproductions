import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { HeroSpectrumCanvas } from './HeroSpectrumCanvas';
import { AnimatedClefs } from './AnimatedClefs';
import { HeroMarquee } from './HeroMarquee';

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const logoRef = useRef<HTMLDivElement | null>(null);
  const subtitleRef = useRef<HTMLParagraphElement | null>(null);
  const ctaRef = useRef<HTMLButtonElement | null>(null);
  const spectrumRef = useRef<HTMLDivElement | null>(null);
  const marqueeContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from(spectrumRef.current, {
        opacity: 0,
        duration: 1.2,
        delay: 0.15,
      })
        .from(
          logoRef.current,
          {
            y: 30,
            opacity: 0,
            scale: 0.96,
            duration: 1.2,
            ease: 'expo.out',
          },
          '-=0.7'
        )
        .from(
          subtitleRef.current,
          {
            y: 14,
            opacity: 0,
            duration: 0.9,
          },
          '-=0.7'
        )
        .from(
          ctaRef.current,
          {
            y: 14,
            opacity: 0,
            duration: 0.9,
          },
          '-=0.7'
        )
        .from(
          marqueeContainerRef.current,
          {
            opacity: 0,
            y: 10,
            duration: 0.8,
          },
          '-=0.6'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden bg-onyx flex flex-col justify-between"
    >
      {/* Top Spectrum + Full-Width Dividing Line */}
      <div
        ref={spectrumRef}
        className="relative z-10 flex-1 min-h-40 pt-16 md:pt-20 shrink-0 overflow-hidden"
      >
        <HeroSpectrumCanvas />
      </div>

      {/* Middle Content area: Dotted Pattern + Logo + Subtitle + CTA */}
      <div className="relative z-10 shrink-0 w-full px-6 md:px-12 lg:px-16 pt-24 sm:pt-28 md:pt-20 pb-2 md:pb-3">
        {/* Dotted Pattern band - starting right below the line */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <img
            src="/assets/DOT-VECTOR-HERO-SECTION.svg"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover object-top opacity-50"
          />
        </div>

        {/* Base-aligned content wrapper */}
        <div className="relative z-10 w-full flex items-end justify-center">
          {/* Left: Subtitle */}
          <div className="absolute left-0 bottom-0 z-20 pointer-events-auto">
            <p
              ref={subtitleRef}
              className="text-platinum text-xs sm:text-[13px] md:text-sm leading-relaxed tracking-wider uppercase font-normal max-w-50 sm:max-w-65 md:max-w-75"
            >
              Sua música,
              <br />
              do jeito que ela{' '}
              <span className="text-brand-red font-normal">precisa ser</span>
            </p>
          </div>

          {/* Center: Logo with Clefs */}
          <div
            ref={logoRef}
            className="relative flex items-end justify-center pointer-events-none"
          >
            <div className="relative inline-flex items-center justify-center">
              {/* Left Clefs Cluster */}
              <div className="absolute right-full top-[37%] -translate-y-1/2 mr-2 sm:mr-4 md:mr-6 lg:mr-8 pointer-events-none">
                <AnimatedClefs side="left" />
              </div>

              <img
                src="/assets/LOGO/LOGO.svg"
                alt="Welber Sued"
                className="w-auto h-auto max-w-[min(68vw,860px)] md:max-w-[min(72vw,920px)] max-h-[38vh] md:max-h-[44vh] select-none block"
              />

              {/* Right Clefs Cluster */}
              <div className="absolute left-full top-[37%] -translate-y-1/2 ml-2 sm:ml-4 md:ml-6 lg:ml-8 pointer-events-none">
                <AnimatedClefs side="right" />
              </div>
            </div>
          </div>

          {/* Right: CTA Button */}
          <div className="absolute right-0 bottom-0 z-20 pointer-events-auto">
            <button
              ref={ctaRef}
              type="button"
              onClick={() => {
                const el = document.getElementById('portfolio');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="cta-draw group inline-flex items-center gap-2.5 sm:gap-3 px-4 py-2 sm:px-5 sm:py-2.5 md:px-6 text-platinum hover:text-white transition-colors duration-300 rounded-sm"
            >
              <img
                src="/assets/SUN-GRAPHIC-ELEMENT.svg"
                alt=""
                aria-hidden="true"
                className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 opacity-90 group-hover:opacity-100 group-hover:rotate-45 group-hover:scale-80 transition-transform duration-500"
              />
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] font-normal whitespace-nowrap">
                VER PROJETOS
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom: Hero Marquee */}
      <div ref={marqueeContainerRef} className="relative z-10 w-full shrink-0">
        <HeroMarquee />
      </div>
    </section>
  );
};