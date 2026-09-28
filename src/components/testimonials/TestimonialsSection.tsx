import React, { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '../../utils/gsapSetup';
import { StudioCanvas } from '../studio3d/StudioCanvas';
import { GlassCard } from './GlassCard';
import { TESTIMONIALS } from '../../data/testimonials';
import { RecordingBadge } from '../about/RecordingBadge';

const AnimatedWords = ({ text }: { text: string }) => {
  return (
    <>
      {text.split(' ').map((word, wIdx, arr) => (
        <React.Fragment key={wIdx}>
          <span className="inline-block whitespace-nowrap">
            {word.split('').map((char, cIdx) => (
              <span
                key={cIdx}
                className="inline-block split-char will-change-transform opacity-0"
                style={{
                  filter: 'blur(4px)',
                  transform: 'translateY(15px)'
                }}
              >
                {char}
              </span>
            ))}
          </span>
          {wIdx < arr.length - 1 && <span className="inline-block" style={{ width: '0.25em' }}>&nbsp;</span>}
        </React.Fragment>
      ))}
    </>
  );
};

interface TestimonialsSectionProps {
  onOpenContact?: () => void;
  isReady?: boolean;
  shouldRender3D?: boolean;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  onOpenContact,
  isReady = true,
  shouldRender3D = true,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const scrollProgressRef = useRef<number>(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting);
    }, { rootMargin: '300px' });
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  const quoteBadge1Ref = useRef<HTMLDivElement | null>(null);
  const quoteBadge2Ref = useRef<HTMLDivElement | null>(null);
  const card1Ref = useRef<HTMLDivElement | null>(null);
  const card2Ref = useRef<HTMLDivElement | null>(null);
  const card3Ref = useRef<HTMLDivElement | null>(null);
  const recordingBadgeRef = useRef<HTMLDivElement | null>(null);

  const conclusionContentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !isReady) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: '+=240%',
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          scrub: 2.4,
          onUpdate: (self) => {
            scrollProgressRef.current = self.progress;
          },
        },
      });

      // 1. Choreographed individual exit of testimonial cards & quote badges
      tl.to(
        [recordingBadgeRef.current, card1Ref.current, quoteBadge1Ref.current],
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

      const headlineChars = conclusionContentRef.current?.querySelectorAll('.split-char');
      if (headlineChars && headlineChars.length > 0) {
        tl.to(headlineChars, {
          y: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 1,
          stagger: { amount: 0.8, from: 'random' },
          ease: 'power3.out',
        }, 0.65);
      }
    }, container);

    return () => ctx.revert();
  }, [isReady]);

  return (
    <div
      ref={containerRef}
      id="testimonials"
      className="relative w-full h-screen bg-onyx-deep overflow-hidden select-none"
    >
      <div className="hidden lg:block absolute inset-0 w-full h-full z-10 pointer-events-none">
        {shouldRender3D && <StudioCanvas scrollProgressRef={scrollProgressRef} isVisible={isVisible} />}
      </div>

      {/* Decorative Dotted Texture Background */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <img
          src="/assets/pontilhado-testimonials.webp"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-contain object-center select-none"
        />
      </div>

      {/* Red Luminous Glow at Bottom Left */}
      <div
        className="absolute -bottom-90 -left-100 w-200 md:w-300 h-200 md:h-300 rounded-full pointer-events-none z-5"
        style={{ background: 'radial-gradient(circle at center, rgba(255,0,0,0.12) 0%, transparent 65%)' }}
        aria-hidden="true"
      />

      {/* Atmospheric Vignette Overlay to enhance contrast */}
      <div
        className="absolute inset-0 pointer-events-none z-15 bg-radial from-transparent via-onyx-deep/30 to-onyx-deep/90"
        aria-hidden="true"
      />

      {/* Main 12-Column Responsive Layout */}
      <div className="relative z-20 w-full h-full px-6 md:px-12 lg:px-16 flex flex-col justify-center">
        <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-4 md:gap-6 lg:gap-8 h-full items-center pb-0">
          {/* Left / Center: Left 3D Area is intentionally clear on desktop to spotlight the 3D room */}
          <div className="hidden lg:flex lg:col-span-6 h-full items-center justify-center pointer-events-none">
            {/* Space intentionally kept clear for the 3D studio model */}
          </div>

          {/* Right Column: Dynamic Stage Container */}
          <div className="col-span-4 md:col-span-8 lg:col-span-6 flex flex-col justify-center items-center lg:items-end relative min-h-0 lg:min-h-140">
            {/* State A: Testimonials Grid (Fades & scatters out smoothly on scroll) */}
            <div className="w-full max-w-xl flex flex-col relative z-20 preserve-3d">
              {/* Recording Badge */}
              <div ref={recordingBadgeRef} className="preserve-3d mb-4 flex justify-center lg:justify-start pointer-events-none">
                <RecordingBadge text="O QUE ANDAM FALANDO" variant="minimal" />
              </div>

              <div className="w-full flex flex-col relative preserve-3d">
                {/* Top-Left Floating Quote Badge */}
                <div
                  ref={quoteBadge1Ref}
                  className="hidden sm:flex absolute -top-5 -left-5 sm:-top-6 sm:-left-6 w-12 h-12 sm:w-14 sm:h-14 bg-onyx border border-white/15 shadow-[0_10px_25px_rgba(0,0,0,0.8)] rounded-full items-center justify-center z-30 pointer-events-none will-change-transform"
                  style={{ transform: 'translateZ(40px)', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
                  aria-hidden="true"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-5 h-5 sm:w-6 sm:h-6 text-brand-red translate-y-0.5"
                  >
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </div>

                {/* Bottom-Right Floating Quote Badge */}
                <div
                  ref={quoteBadge2Ref}
                  className="hidden sm:flex absolute -bottom-5 -right-5 sm:-bottom-6 sm:-right-6 w-12 h-12 sm:w-14 sm:h-14 bg-onyx border border-white/15 shadow-[0_10px_25px_rgba(0,0,0,0.8)] rounded-full items-center justify-center z-30 pointer-events-none will-change-transform"
                  style={{ transform: 'translateZ(40px)', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
                  aria-hidden="true"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-5 h-5 sm:w-6 sm:h-6 text-brand-red translate-y-0.5 rotate-180"
                  >
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </div>

                {/* Top Wide Card (Renison Moita) - Initial opacity-85 for subtle translucent glass look */}
                <div ref={card1Ref} className="preserve-3d mb-2 sm:mb-4 opacity-85">
                  <GlassCard testimonial={TESTIMONIALS[0]} variant="wide" />
                </div>

                {/* Bottom 2 Columns Grid (Luis Tiago & Eduardo Xavier) - Initial opacity-85 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 preserve-3d">
                  <div ref={card2Ref} className="preserve-3d h-full opacity-85">
                    <GlassCard
                      testimonial={TESTIMONIALS[1]}
                      variant="compact"
                      className="h-full"
                    />
                  </div>
                  <div ref={card3Ref} className="preserve-3d h-full opacity-85">
                    <GlassCard
                      testimonial={TESTIMONIALS[2]}
                      variant="compact"
                      className="h-full"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* State B: Conclusion Final Narrative (Positioned Right, Enters upon scroll) */}
            <div
              ref={conclusionContentRef}
              className="absolute max-w-xl w-full space-y-4 lg:space-y-6 z-30 preserve-3d opacity-0 pointer-events-none flex flex-col items-center lg:items-end text-center lg:text-right top-1/2 -translate-y-1/2 lg:top-auto lg:translate-y-0 lg:bottom-auto"
            >
              {/* Staggered 3D Headline - Strictly 2 lines */}
              <h2 className="font-brand-title text-heading-xxl text-brand-red leading-[1.05] tracking-tight uppercase preserve-3d text-center lg:text-right">
                <span className="block whitespace-nowrap">
                  <AnimatedWords text="TEM UMA" />
                </span>
                <span className="block whitespace-nowrap">
                  <AnimatedWords text="MÚSICA AÍ?" />
                </span>
              </h2>

              <div className="max-w-lg mx-auto lg:ml-auto lg:mr-0">
                <p className="text-xs sm:text-[13px] md:text-sm text-platinum font-normal leading-relaxed tracking-wider uppercase text-center lg:text-right">
                  SEJA UMA DEMO, MÚSICA INACABADA, OU UMA IDEIA QUE AINDA EXISTE SÓ NA SUA CABEÇA: MANDA UMA MENSAGEM E NÓS FAZEMOS UMA PRODUÇÃO DE QUALIDADE E LANÇAMOS PRO MUNDO!
                </p>
              </div>

              {/* Action CTA Button - Exactly like Header button */}
              <div className="pt-2 flex justify-center lg:justify-end">
                <a
                  href="https://wa.me/558882288063?text=Ol%C3%A1%20Welber%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento%20para%20o%20meu%20projeto..."
                  className="group relative overflow-hidden inline-flex items-center justify-center gap-2.5 bg-transparent border border-white rounded-[4px] text-[11px] uppercase tracking-[0.25em] font-normal px-6 py-2.5 transition-colors duration-500"
                >
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] aspect-square bg-white rounded-full scale-100 group-hover:scale-0 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] z-0"></div>
                  <div className="relative z-10 flex items-center justify-center gap-2.5 w-full h-full text-onyx group-hover:text-white transition-colors duration-500">
                    <img
                      src="/assets/DOTTED-GRAPHIC-ELEMENT.svg"
                      alt=""
                      aria-hidden="true"
                      className="w-5 h-auto transition-all duration-500 group-hover:brightness-0 group-hover:invert"
                    />
                    <span>ENTRAR EM CONTATO</span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
