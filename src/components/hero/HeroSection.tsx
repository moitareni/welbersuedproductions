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
      {/* Mobile Dotted Pattern - behind everything */}
      <div className="md:hidden absolute top-0 inset-x-0 pointer-events-none overflow-hidden z-0">
        <img
          src="/assets/pontilhado-hero-mobile.webp"
          alt=""
          aria-hidden="true"
          className="w-full h-auto"
        />
      </div>

      {/* --- MIDDLE CONTENT ON MOBILE / BOTTOM CONTENT ON DESKTOP --- */}
      <div className="relative z-20 shrink-0 w-full px-5 md:px-12 lg:px-16 pt-36 md:pt-20 pb-0 md:pb-3 bg-transparent md:bg-transparent order-2 md:order-3 flex-1 md:flex-none flex flex-col justify-center md:justify-end">
        {/* Dotted Pattern band - desktop */}
        <div className="hidden md:block absolute inset-0 pointer-events-none overflow-hidden z-0">
          <img
            src="/assets/pontilhado-hero.webp"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover object-top"
          />
        </div>

        {/* Base-aligned content wrapper */}
        <div className="relative z-10 w-full flex flex-col md:flex-row items-center md:items-end justify-center gap-7 md:gap-0 mt-16 md:mt-0">
          
          {/* Subtitle */}
          <div className="relative md:absolute left-0 bottom-0 z-20 pointer-events-auto w-full md:w-auto">
            <p className="hero-subtitle text-platinum text-[12px] md:text-[13px] lg:text-sm leading-[1.6] md:leading-relaxed tracking-widest md:tracking-wider uppercase font-normal text-center md:text-left mx-auto md:mx-0">
              Sua música,
              <br />
              do jeito que ela{' '}
              <span className="text-brand-red font-bold md:font-normal">
                precisa ser<span className="md:hidden">.</span>
              </span>
            </p>
          </div>


          {/* Logo */}
          <div className="hero-logo relative flex items-center md:items-end justify-center pointer-events-none w-full">
            <div className="relative inline-flex items-center justify-center w-full md:w-auto">
              {/* Left Clefs Cluster (Desktop only) */}
              <div className="hidden md:block absolute right-full top-[37%] -translate-y-1/2 mr-2 sm:mr-4 md:mr-6 lg:mr-8 pointer-events-none">
                <AnimatedClefs side="left" />
              </div>

              <img
                id="hero-logo"
                src="/assets/LOGO/LOGO.svg"
                alt="Welber Sued"
                className="w-full h-auto max-w-full md:max-w-[min(72vw,920px)] max-h-[26vh] md:max-h-[44vh] select-none block"
              />

              {/* Right Clefs Cluster (Desktop only) */}
              <div className="hidden md:block absolute left-full top-[37%] -translate-y-1/2 ml-2 sm:ml-4 md:ml-6 lg:ml-8 pointer-events-none">
                <AnimatedClefs side="right" />
              </div>
            </div>
          </div>

          {/* Secondary CTA */}
          <div className="relative md:absolute right-0 bottom-0 z-20 pointer-events-auto hero-cta w-full md:w-auto flex justify-center">
            <button
              type="button"
              onClick={() => scrollToTarget('portfolio')}
              className="inline-flex cta-draw group items-center gap-2.5 sm:gap-3 px-4 py-2 sm:px-5 sm:py-2.5 md:px-6 text-platinum hover:text-white transition-colors duration-300 rounded-sm"
            >
              <img
                src="/assets/SUN-GRAPHIC-ELEMENT.svg"
                alt=""
                aria-hidden="true"
                className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 opacity-90 group-hover:opacity-100 group-hover:rotate-45 group-hover:scale-80 transition-transform duration-500"
              />
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] font-normal whitespace-nowrap mt-0.5">
                VER PROJETOS
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* --- SPECTRUM --- */}
      <div
        className="hero-spectrum relative z-10 flex-none md:flex-1 h-[20vh] md:h-auto min-h-0 md:min-h-40 pt-0 md:pt-20 pb-0 shrink-0 overflow-hidden flex flex-col justify-end md:justify-start order-3 md:order-2"
      >
        <div className="w-full h-full">
          <HeroSpectrumCanvas />
        </div>
      </div>

      {/* --- BOTTOM MARQUEE --- */}
      <div className="order-4 relative z-20 shrink-0 w-full pb-6 md:pb-0 pt-4 md:pt-0 bg-onyx md:bg-transparent">
        {/* Mobile static text ("MIXAGEM • MASTERIZAÇÃO • GRAVAÇÃO") */}
        <div className="hero-marquee md:hidden w-full text-center">
           <p className="text-[#888] text-[9px] tracking-[0.25em] font-medium flex justify-center items-center gap-2">
             <span>MIXAGEM</span>
             <span className="w-1 h-1 bg-[#888] rounded-full"></span>
             <span>MASTERIZAÇÃO</span>
             <span className="w-1 h-1 bg-[#888] rounded-full"></span>
             <span>GRAVAÇÃO</span>
           </p>
        </div>

        {/* Desktop Marquee */}
        <div className="hero-marquee hidden md:block relative w-full">
          <HeroMarquee />
        </div>
      </div>
    </section>
  );
};