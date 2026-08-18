import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { HeroSpectrumCanvas } from './HeroSpectrumCanvas';
import { AnimatedClefs } from './AnimatedClefs';

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const logoRef = useRef<HTMLDivElement | null>(null);
  const subtitleRef = useRef<HTMLParagraphElement | null>(null);
  const ctaRef = useRef<HTMLButtonElement | null>(null);
  const spectrumRef = useRef<HTMLDivElement | null>(null);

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
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden bg-onyx flex flex-col"
    >
      {/* Top Spectrum + Full-Width Line at 50vh */}
      <div
        ref={spectrumRef}
        className="relative z-10 h-[50vh] pt-20 md:pt-24 shrink-0"
      >
        <HeroSpectrumCanvas />
     </div>

{/* Content area below the line */}
      <div className="relative flex-1 min-h-0">
        {/* Dotted Pattern band - starting right below the central line */}
        <div className="absolute top-0 left-0 right-0 pointer-events-none">
          <img
            src="/assets/DOT-VECTOR-HERO-SECTION.svg"
            alt=""
            aria-hidden="true"
            className="w-full h-auto object-cover object-top opacity-50"
          />
        </div>

        {/* Base-aligned content */}
        <div className="relative z-10 h-full px-6 md:px-12 lg:px-16">
          <div className="relative h-full flex flex-col justify-end pb-6 md:pb-8">
            {/* Logo centered with side clefs aligned precisely to the 'WELBER' row */}
            <div
              ref={logoRef}
              className="absolute left-0 right-0 bottom-6 md:bottom-8 flex items-end justify-center pointer-events-none"
            >
              <div className="relative inline-flex items-center justify-center">
                {/* Left Clefs Cluster */}
                <div className="absolute right-full top-[37%] -translate-y-1/2 mr-2 sm:mr-4 md:mr-6 lg:mr-8 pointer-events-none">
                  <AnimatedClefs side="left" />
                </div>

                <img
                  src="/assets/LOGO/LOGO.svg"
                  alt="Welber Sued"
                  className="w-auto h-auto max-w-[min(70vw,880px)] md:max-w-[min(76vw,920px)] max-h-[34vh] md:max-h-[40vh] select-none"
                />

                {/* Right Clefs Cluster */}
                <div className="absolute left-full top-[37%] -translate-y-1/2 ml-2 sm:ml-4 md:ml-6 lg:ml-8 pointer-events-none">
                  <AnimatedClefs side="right" />
                </div>
              </div>
            </div>

            {/* Bottom row: subtitle left + CTA right */}
            <div className="grid grid-cols-12 items-end w-full">
              <p
                ref={subtitleRef}
                className="col-span-12 md:col-span-6 text-platinum text-xs sm:text-[13px] md:text-sm leading-relaxed tracking-wider uppercase font-normal"
              >
                Sua música,
                <br />
                do jeito que ela{' '}
                <span className="text-brand-red font-normal">precisa ser</span>
              </p>

              {/* Bottom-right: VER PROJETOS */}
              <div className="col-span-12 md:col-span-6 flex md:justify-end pt-4 md:pt-0">
                <button
                  ref={ctaRef}
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('portfolio');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="cta-draw group inline-flex items-center gap-3 px-5 py-2.5 md:px-6 text-platinum hover:text-white transition-colors duration-300 rounded-sm"
                >
                  <img
                    src="/assets/SUN-GRAPHIC-ELEMENT.svg"
                    alt=""
                    aria-hidden="true"
                    className="w-6 h-6 md:w-7 md:h-7 opacity-90 group-hover:opacity-100 group-hover:rotate-45 group-hover:scale-80 transition-transform duration-500"
                  />
                  <span className="text-[11px] uppercase tracking-[0.25em] font-normal whitespace-nowrap">
                    VER PROJETOS
                  </span>
                </button>
              </div>
            </div>
         </div>
       </div>
     </div>
   </section>
  );
};