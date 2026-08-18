import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { StudioCanvas } from '../studio3d/StudioCanvas';
import { GlassCard } from './GlassCard';
import { TESTIMONIALS } from '../../data/testimonials';

gsap.registerPlugin(ScrollTrigger);

interface TestimonialsSectionProps {
  onOpenContact?: () => void;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  onOpenContact,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const scrollProgressRef = useRef<number>(0);

  const quoteBadge1Ref = useRef<HTMLDivElement | null>(null);
  const quoteBadge2Ref = useRef<HTMLDivElement | null>(null);
  const card1Ref = useRef<HTMLDivElement | null>(null);
  const card2Ref = useRef<HTMLDivElement | null>(null);
  const card3Ref = useRef<HTMLDivElement | null>(null);

  const conclusionContentRef = useRef<HTMLDivElement | null>(null);
  const titleLine1Ref = useRef<HTMLSpanElement | null>(null);
  const titleLine2Ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: '+=200%',
          pin: true,
          scrub: 1.2,
          onUpdate: (self) => {
            scrollProgressRef.current = self.progress;
          },
        },
      });

      // 1. Choreographed individual exit of testimonial cards & quote badges
      tl.to(
        [card1Ref.current, quoteBadge1Ref.current],
        {
          x: 180,
          y: -90,
          rotationZ: 14,
          rotationY: 25,
          scale: 0.75,
          opacity: 0,
          duration: 0.45,
          ease: 'power2.in',
        },
        0.1
      )
      .to(
        card2Ref.current,
        {
          x: 220,
          y: 60,
          rotationZ: -12,
          rotationY: 30,
          scale: 0.7,
          opacity: 0,
          duration: 0.48,
          ease: 'power2.in',
        },
        0.18
      )
      .to(
        [card3Ref.current, quoteBadge2Ref.current],
        {
          x: 120,
          y: 160,
          rotationZ: 18,
          rotationY: -20,
          scale: 0.65,
          opacity: 0,
          duration: 0.5,
          ease: 'power2.in',
        },
        0.26
      );

      // 2. Conclusion Entrance - Staggered 3D Lines
      tl.fromTo(
        conclusionContentRef.current,
        { opacity: 0, pointerEvents: 'none' },
        { opacity: 1, pointerEvents: 'auto', duration: 0.35 },
        0.55
      );

      const lines = [titleLine1Ref.current, titleLine2Ref.current];
      lines.forEach((line, idx) => {
        if (line) {
          tl.fromTo(
            line,
            {
              y: 60,
              rotateX: 35,
              scale: 0.9,
              opacity: 0,
            },
            {
              y: 0,
              rotateX: 0,
              scale: 1,
              opacity: 1,
              duration: 0.4,
              ease: 'power3.out',
            },
            0.6 + idx * 0.12
          );
        }
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <div
      id="conclusion"
      ref={containerRef}
      className="relative w-full h-screen bg-onyx-deep overflow-hidden select-none"
    >
      {/* Background Vector Dots - Adjusted lower, more to the left, and larger */}
      <div className="absolute top-[8%] sm:top-[12%] right-[-5%] lg:right-[5%] pointer-events-none opacity-45 flex justify-center overflow-hidden z-0">
        <img
          src="/assets/DOT-VECTOR-TESTIMONIAL-SECTION.svg"
          alt=""
          aria-hidden="true"
          className="w-[110vw] max-w-[2100px] min-w-[1400px] h-auto object-contain select-none"
        />
      </div>

      {/* 3D Studio Canvas Layer */}
      <div className="absolute inset-0 w-full h-full z-10">
        <StudioCanvas scrollProgressRef={scrollProgressRef} />
      </div>

      {/* Foreground Content Container with 12-Column Grid */}
      <div className="relative z-20 w-full h-full px-6 md:px-12 lg:px-16 flex items-center">
        <div className="w-full grid grid-cols-12 gap-4 md:gap-6 lg:gap-8 items-center">
          {/* Left area reserved for 3D Studio: cols 1-6 */}
          <div className="hidden lg:block lg:col-span-5 xl:col-span-6 pointer-events-none" />

          {/* Right area: Testimonial Cards / Conclusion State: cols 7-12 */}
          <div className="col-span-12 lg:col-span-7 xl:col-span-6 flex justify-center lg:justify-end relative">
            {/* State A: Testimonials Cards Group (Positioned Right matching Figma) */}
            <div className="relative w-full max-w-[560px] lg:max-w-[620px] preserve-3d">
              {/* Floating Top-Left Decorative Quote Circle Badge */}
              <div
                ref={quoteBadge1Ref}
                className="absolute -top-5 -left-5 sm:-top-6 sm:-left-6 w-12 h-12 sm:w-14 sm:h-14 bg-onyx border border-white/[0.15] shadow-[0_10px_25px_rgba(0,0,0,0.8)] rounded-full flex items-center justify-center z-30 pointer-events-none"
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-5 h-5 sm:w-6 sm:h-6 text-platinum rotate-180 -translate-y-px"
                >
                  <path d="M19.417 6.679C20.447 7.773 21 9 21 10.989c0 3.5-2.457 6.637-6.03 8.188l-.893-1.378c3.335-1.804 3.987-4.145 4.247-5.621-.537.278-1.24.375-1.929.311-1.804-.167-3.226-1.648-3.226-3.489a3.5 3.5 0 013.5-3.5c1.073 0 2.099.49 2.748 1.179zm-10 0C10.447 7.773 11 9 11 10.989c0 3.5-2.457 6.637-6.03 8.188l-.893-1.378c3.335-1.804 3.987-4.145 4.247-5.621-.537.278-1.24.375-1.929.311-1.804-.167-3.226-1.648-3.226-3.489a3.5 3.5 0 013.5-3.5c1.073 0 2.099.49 2.748 1.179z" />
                </svg>
              </div>

              {/* Floating Bottom-Right Decorative Quote Circle Badge */}
              <div
                ref={quoteBadge2Ref}
                className="absolute -bottom-5 -right-5 sm:-bottom-6 sm:-right-6 w-12 h-12 sm:w-14 sm:h-14 bg-onyx border border-white/[0.15] shadow-[0_10px_25px_rgba(0,0,0,0.8)] rounded-full flex items-center justify-center z-30 pointer-events-none"
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-5 h-5 sm:w-6 sm:h-6 text-platinum translate-y-[2px]"
                >
                  <path d="M19.417 6.679C20.447 7.773 21 9 21 10.989c0 3.5-2.457 6.637-6.03 8.188l-.893-1.378c3.335-1.804 3.987-4.145 4.247-5.621-.537.278-1.24.375-1.929.311-1.804-.167-3.226-1.648-3.226-3.489a3.5 3.5 0 013.5-3.5c1.073 0 2.099.49 2.748 1.179zm-10 0C10.447 7.773 11 9 11 10.989c0 3.5-2.457 6.637-6.03 8.188l-.893-1.378c3.335-1.804 3.987-4.145 4.247-5.621-.537.278-1.24.375-1.929.311-1.804-.167-3.226-1.648-3.226-3.489a3.5 3.5 0 013.5-3.5c1.073 0 2.099.49 2.748 1.179z" />
                </svg>
              </div>

              {/* Top Wide Card (Renison Moita) */}
              <div ref={card1Ref} className="preserve-3d mb-3.5 sm:mb-4">
                <GlassCard testimonial={TESTIMONIALS[0]} variant="wide" />
              </div>

              {/* Bottom 2 Columns Grid (Luis Tiago & Eduardo Xavier) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 preserve-3d">
                <div ref={card2Ref} className="preserve-3d h-full">
                  <GlassCard
                    testimonial={TESTIMONIALS[1]}
                    variant="compact"
                    className="h-full"
                  />
                </div>
                <div ref={card3Ref} className="preserve-3d h-full">
                  <GlassCard
                    testimonial={TESTIMONIALS[2]}
                    variant="compact"
                    className="h-full"
                  />
                </div>
              </div>
            </div>

            {/* State B: Conclusion Final Narrative (Positioned Right, Enters upon scroll) */}
            <div
              ref={conclusionContentRef}
              className="absolute max-w-xl w-full space-y-6 z-30 preserve-3d opacity-0 pointer-events-none flex flex-col items-end text-right"
            >
              {/* Staggered 3D Headline - Strictly 2 lines */}
              <h2 className="font-brand-title text-4xl sm:text-5xl md:text-6xl lg:text-[70px] xl:text-[78px] text-brand-red leading-[1.05] tracking-tight uppercase preserve-3d text-right">
                <span ref={titleLine1Ref} className="block whitespace-nowrap">
                  TEM UMA
                </span>
                <span ref={titleLine2Ref} className="block whitespace-nowrap">
                  MÚSICA AÍ?
                </span>
              </h2>

              <div className="max-w-lg ml-auto">
                <p className="text-xs sm:text-[13px] md:text-sm text-platinum font-normal leading-relaxed tracking-wider uppercase text-right">
                  SEJA UMA DEMO, MÚSICA INACABADA, OU UMA IDEIA QUE AINDA EXISTE SÓ NA SUA CABEÇA: MANDA UMA MENSAGEM E NÓS FAZEMOS UMA PRODUÇÃO DE QUALIDADE E LANÇAMOS PRO MUNDO!
                </p>
              </div>

              {/* Action CTA Button - Exactly like Header button */}
              <div className="pt-2 flex justify-end">
                <button
                  onClick={onOpenContact}
                  className="inline-flex items-center gap-2.5 bg-white text-onyx text-[11px] uppercase tracking-[0.25em] font-normal px-6 py-2.5 hover:bg-brand-red hover:text-white transition-colors duration-300"
                >
                  <img
                    src="/assets/DOTTED-GRAPHIC-ELEMENT.svg"
                    alt=""
                    aria-hidden="true"
                    className="w-5 h-auto"
                  />
                  <span>ENTRAR EM CONTATO</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
