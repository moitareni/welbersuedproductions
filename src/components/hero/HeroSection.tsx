import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { HeroSpectrumCanvas } from './HeroSpectrumCanvas';
import { AnimatedClefs } from './AnimatedClefs';
import { HeroMarquee } from './HeroMarquee';
import { scrollToTarget } from '../../utils/gsapSetup';

interface HeroSectionProps {
  onOpenContact?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenContact }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const logoRef = useRef<HTMLDivElement | null>(null);
  const subtitleRef = useRef<HTMLParagraphElement | null>(null);
  const ctaRef = useRef<HTMLButtonElement | null>(null);
  const spectrumRef = useRef<HTMLDivElement | null>(null);
  const marqueeContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.hero-spectrum', {
        opacity: 0,
        duration: 1.2,
        delay: 0.15,
      })
        .from(
          '.hero-logo',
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
          '.hero-subtitle',
          {
            y: 14,
            opacity: 0,
            duration: 0.9,
          },
          '-=0.7'
        )
        .from(
          '.hero-cta',
          {
            y: 14,
            opacity: 0,
            duration: 0.9,
          },
          '-=0.7'
        )
        .from(
          '.hero-marquee',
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
      className="relative w-full h-[100svh] overflow-hidden bg-onyx flex flex-col justify-between"
    >
      {/* --- MOBILE TOP CONTENT (Subtitle & CTA) --- */}
      <div className="md:hidden flex flex-col items-center justify-center pt-32 pb-4 z-20 px-6 gap-6 relative">
        {/* Dotted Pattern band - mobile */}
        <div className="absolute top-0 inset-x-0 h-[65svh] pointer-events-none overflow-hidden -z-10">
          <img
            src="/assets/pontilhado-hero-mobile.webp"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover object-top"
          />
        </div>

        <p className="hero-subtitle text-platinum text-[12px] leading-[1.6] tracking-widest uppercase font-normal text-center">
          Sua música,<br/>
          do jeito que ela <span className="text-brand-red font-bold">precisa ser.</span>
        </p>
        
        <div className="flex flex-col gap-3 w-full max-w-[260px] hero-cta">
          {/* New Contact Button */}
          <button
            type="button"
            onClick={() => onOpenContact ? onOpenContact() : scrollToTarget('conclusion')}
            className="group flex items-center justify-center gap-3 px-6 py-3 rounded-[10px] bg-white text-onyx hover:bg-brand-red hover:text-white transition-colors duration-300 w-full"
          >
            <img src="/assets/DOTTED-GRAPHIC-ELEMENT.svg" alt="" className="w-5 h-auto opacity-90 group-hover:brightness-0 group-hover:invert transition-all duration-300" />
            <span className="text-[10px] uppercase tracking-[0.25em] font-medium mt-0.5">FALE COMIGO</span>
          </button>

          {/* Original Projects Button */}
          <button
            type="button"
            onClick={() => scrollToTarget('portfolio')}
            className="group flex items-center justify-center gap-3 px-6 py-3 rounded-[10px] border border-white/10 bg-transparent text-platinum hover:bg-white/5 transition-colors duration-300 w-full"
          >
            <img src="/assets/SUN-GRAPHIC-ELEMENT.svg" alt="" className="w-4 h-4 opacity-90 group-hover:rotate-45 transition-transform duration-500" />
            <span className="text-[10px] uppercase tracking-[0.2em] font-medium">VER PROJETOS</span>
          </button>
        </div>
      </div>

      {/* --- SPECTRUM --- */}
      <div
        className="hero-spectrum relative z-10 flex-1 md:min-h-40 pt-0 md:pt-20 pb-10 md:pb-0 shrink-0 overflow-hidden flex flex-col justify-end md:justify-start"
      >
        <div className="w-full h-[45vh] md:h-full">
          <HeroSpectrumCanvas />
        </div>
      </div>


      {/* --- BOTTOM CONTENT (Logo, Desktop Subtitle/CTA, Static Text) --- */}
      <div className="relative z-20 shrink-0 w-full px-5 md:px-12 lg:px-16 pt-0 md:pt-20 pb-6 md:pb-3 bg-onyx md:bg-transparent">
        {/* Dotted Pattern band - starting right below the line */}
        <div className="hidden md:block absolute inset-0 pointer-events-none overflow-hidden">
          <img
            src="/assets/pontilhado-hero.webp"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover object-top"
          />
        </div>

        {/* Base-aligned content wrapper */}
        <div className="relative z-10 w-full flex flex-col md:flex-row md:items-end justify-center">
          {/* Desktop Left: Subtitle */}
          <div className="hidden md:block absolute left-0 bottom-0 z-20 pointer-events-auto">
            <p
              className="hero-subtitle text-platinum text-xs sm:text-[13px] md:text-sm leading-relaxed tracking-wider uppercase font-normal max-w-50 sm:max-w-65 md:max-w-75"
            >
              Sua música,
              <br />
              do jeito que ela{' '}
              <span className="text-brand-red font-normal">precisa ser</span>
            </p>
          </div>

          {/* Center: Logo with Clefs */}
          <div
            className="hero-logo relative flex items-center md:items-end justify-center pointer-events-none w-full"
          >
            <div className="relative inline-flex items-center justify-center w-full md:w-auto">
              {/* Left Clefs Cluster */}
              <div className="hidden md:block absolute right-full top-[37%] -translate-y-1/2 mr-2 sm:mr-4 md:mr-6 lg:mr-8 pointer-events-none">
                <AnimatedClefs side="left" />
              </div>

              <img
                id="hero-logo"
                src="/assets/LOGO/LOGO.svg"
                alt="Welber Sued"
                className="w-auto h-auto max-w-full md:max-w-[min(72vw,920px)] max-h-[16vh] md:max-h-[44vh] select-none block"
              />

              {/* Right Clefs Cluster */}
              <div className="hidden md:block absolute left-full top-[37%] -translate-y-1/2 ml-2 sm:ml-4 md:ml-6 lg:ml-8 pointer-events-none">
                <AnimatedClefs side="right" />
              </div>
            </div>
          </div>

          {/* Desktop Right: CTA Button */}
          <div className="hidden md:block absolute right-0 bottom-0 z-20 pointer-events-auto">
            <button
              type="button"
              onClick={() => {
                scrollToTarget('portfolio');
              }}
              className="hero-cta cta-draw group inline-flex items-center gap-2.5 sm:gap-3 px-4 py-2 sm:px-5 sm:py-2.5 md:px-6 text-platinum hover:text-white transition-colors duration-300 rounded-sm"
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

        {/* Mobile static text ("MIXAGEM • MASTERIZAÇÃO • GRAVAÇÃO") */}
        <div className="hero-marquee md:hidden w-full text-center mt-6">
           <p className="text-[#888] text-[9px] tracking-[0.25em] font-medium flex justify-center items-center gap-2">
             <span>MIXAGEM</span>
             <span className="w-1 h-1 bg-[#888] rounded-full"></span>
             <span>MASTERIZAÇÃO</span>
             <span className="w-1 h-1 bg-[#888] rounded-full"></span>
             <span>GRAVAÇÃO</span>
           </p>
        </div>
      </div>

      {/* Bottom: Hero Marquee (Desktop Only) */}
      <div className="hero-marquee hidden md:block relative z-10 w-full shrink-0">
        <HeroMarquee />
      </div>
    </section>
  );
};