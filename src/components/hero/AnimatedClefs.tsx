import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface AnimatedClefsProps {
  side: 'left' | 'right';
}

const SparkleGlint: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none ${className}`}
  >
    {/* 4-pointed sparkle flare ray */}
    <path
      d="M12 0C12 6.627 6.627 12 0 12C6.627 12 12 17.373 12 24C12 17.373 17.373 12 24 12C17.373 12 12 6.627 12 0Z"
      fill="#FF0000"
    />
    <path
      d="M12 3C12 7.97 7.97 12 3 12C7.97 12 12 16.03 12 21C12 16.03 16.03 12 21 12C16.03 12 12 7.97 12 3Z"
      fill="#FF4444"
    />
    {/* White-hot center core */}
    <circle cx="12" cy="12" r="2.8" fill="#FFFFFF" />
  </svg>
);

const ClefSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 58 46"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`w-full h-full select-none ${className}`}
  >
    <path
      d="M26.4967 9.5225C26.1071 10.2598 25.6872 11.071 25.3222 11.9589L14.4041 38.4146L12.0723 37.5642L11.0804 39.7405L9.02064 38.9911L8.02658 41.199L1.22686 38.3823L2.06913 36.1228L9.6316e-06 35.1858L2.79936 28.4546L4.93096 29.266L5.8092 27.1294L8.03545 27.9472L8.98388 25.8504L15.5524 28.572L27.3188 -9.42433e-06L33.9895 2.70963L34.9553 0.544209L40.6881 2.8791L41.6463 0.732182L48.9993 3.75471L49.9831 1.65075L57.9395 4.88885L42.6101 42.1811L40.4372 41.4177L39.503 43.5852L37.3524 42.8201L36.3709 45.0764L29.6468 42.3124L30.4966 40.0345L28.4574 39.0773L31.1991 32.3549L33.3144 33.1271L34.2949 30.9785L36.3954 31.7338L37.2814 29.7626L41.0446 31.2339L43.6419 32.0961L50.9035 14.4303L44.4313 11.7374L43.3617 13.8926L35.0353 10.5024L34.0608 12.6102L26.5059 9.5263L26.4967 9.5225Z"
      fill="#FF0000"
    />
  </svg>
);

export const AnimatedClefs: React.FC<AnimatedClefsProps> = ({ side }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const primaryNoteRef = useRef<HTMLDivElement | null>(null);
  const minorNoteRef = useRef<HTMLDivElement | null>(null);
  const primaryGlintRef = useRef<HTMLDivElement | null>(null);
  const minorGlintRef = useRef<HTMLDivElement | null>(null);
  const extraGlintRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const primary = primaryNoteRef.current;
    const minor = minorNoteRef.current;
    const pGlint = primaryGlintRef.current;
    const mGlint = minorGlintRef.current;
    const eGlint = extraGlintRef.current;

    if (!primary || !minor || !pGlint || !mGlint || !eGlint) return;

    // Initial state: fully collapsed and hidden
    gsap.set([primary, minor], {
      scale: 0,
      opacity: 0,
      transformOrigin: '50% 50%',
      filter: 'brightness(1) drop-shadow(0 0 0px rgba(255,0,0,0))',
    });
    gsap.set([pGlint, mGlint, eGlint], {
      scale: 0,
      opacity: 0,
      transformOrigin: '50% 50%',
    });

    const ctx = gsap.context(() => {
      // Synchronized timeline: identical timing on both left and right sides
      const masterTl = gsap.timeline({
        repeat: -1,
        repeatDelay: 0.75, // Pause while vanished before reappearing
        delay: 0.25,       // Synchronized start delay for both sides
      });

      // --- 1. IGNITION & FLARE (Very tight stagger between Primary & Minor) ---
      // Primary Clef bursts open
      masterTl.fromTo(
        primary,
        {
          scale: 0,
          opacity: 0,
          rotation: -16,
          filter: 'brightness(2.4) drop-shadow(0 0 18px rgba(255, 40, 40, 1)) drop-shadow(0 0 32px rgba(255, 0, 0, 0.8))',
        },
        {
          scale: 1.15,
          opacity: 1,
          rotation: -2,
          filter: 'brightness(1.5) drop-shadow(0 0 12px rgba(255, 0, 0, 0.85))',
          duration: 0.32,
          ease: 'back.out(2.4)',
        },
        0 // time 0s
      );

      // Primary Star Glint flare
      masterTl.fromTo(
        pGlint,
        { scale: 0, opacity: 0, rotation: -45 },
        {
          scale: 1.35,
          opacity: 1,
          rotation: 45,
          duration: 0.22,
          ease: 'power2.out',
        },
        0.06
      );
      masterTl.to(
        pGlint,
        {
          scale: 0,
          opacity: 0,
          rotation: 90,
          duration: 0.22,
          ease: 'power2.in',
        },
        0.26
      );

      // Minor Clef bursts with a TIGHT stagger (only 0.09s after primary)
      masterTl.fromTo(
        minor,
        {
          scale: 0,
          opacity: 0,
          rotation: 14,
          filter: 'brightness(2.4) drop-shadow(0 0 16px rgba(255, 40, 40, 1)) drop-shadow(0 0 28px rgba(255, 0, 0, 0.8))',
        },
        {
          scale: 1.05,
          opacity: 1,
          rotation: 3,
          filter: 'brightness(1.45) drop-shadow(0 0 10px rgba(255, 0, 0, 0.8))',
          duration: 0.3,
          ease: 'back.out(2.4)',
        },
        0.09 // tight stagger!
      );

      // Minor Star Glint flare
      masterTl.fromTo(
        mGlint,
        { scale: 0, opacity: 0, rotation: -45 },
        {
          scale: 1.25,
          opacity: 1,
          rotation: 45,
          duration: 0.2,
          ease: 'power2.out',
        },
        0.15
      );
      masterTl.to(
        mGlint,
        {
          scale: 0,
          opacity: 0,
          rotation: 90,
          duration: 0.22,
          ease: 'power2.in',
        },
        0.33
      );

      // Extra spark in the gap between the notes
      masterTl.fromTo(
        eGlint,
        { scale: 0, opacity: 0, rotation: 0 },
        {
          scale: 1.1,
          opacity: 0.9,
          rotation: 60,
          duration: 0.18,
          ease: 'power2.out',
        },
        0.22
      );
      masterTl.to(
        eGlint,
        {
          scale: 0,
          opacity: 0,
          rotation: 120,
          duration: 0.2,
          ease: 'power2.in',
        },
        0.38
      );

      // --- 2. VIBRANT TWINKLE & SHIMMER (Both clefs shimmer together) ---
      masterTl.to(
        primary,
        {
          scale: 0.96,
          rotation: 2,
          filter: 'brightness(1.15) drop-shadow(0 0 7px rgba(255, 0, 0, 0.6))',
          duration: 0.22,
          ease: 'sine.inOut',
        },
        0.34
      );
      masterTl.to(
        minor,
        {
          scale: 0.92,
          rotation: -2,
          filter: 'brightness(1.1) drop-shadow(0 0 6px rgba(255, 0, 0, 0.55))',
          duration: 0.22,
          ease: 'sine.inOut',
        },
        0.38
      );

      masterTl.to(
        primary,
        {
          scale: 1.04,
          rotation: -1,
          filter: 'brightness(1.6) drop-shadow(0 0 14px rgba(255, 30, 30, 0.9))',
          duration: 0.24,
          ease: 'sine.inOut',
        },
        0.56
      );
      masterTl.to(
        minor,
        {
          scale: 1.0,
          rotation: 1,
          filter: 'brightness(1.5) drop-shadow(0 0 12px rgba(255, 30, 30, 0.85))',
          duration: 0.24,
          ease: 'sine.inOut',
        },
        0.60
      );

      // --- 3. DISSOLVE / VANISH (Clean collapsing fade-out in tight stagger) ---
      masterTl.to(
        primary,
        {
          scale: 0,
          opacity: 0,
          rotation: 14,
          filter: 'brightness(2.2) drop-shadow(0 0 20px rgba(255, 0, 0, 0))',
          duration: 0.28,
          ease: 'power2.in',
        },
        0.82
      );

      masterTl.to(
        minor,
        {
          scale: 0,
          opacity: 0,
          rotation: -10,
          filter: 'brightness(2.2) drop-shadow(0 0 18px rgba(255, 0, 0, 0))',
          duration: 0.28,
          ease: 'power2.in',
        },
        0.90 // tight dissolve stagger
      );
    }, containerRef);

    return () => ctx.revert();
  }, [side]);

  return (
    <div
      ref={containerRef}
      className={`relative inline-flex items-center select-none pointer-events-none ${
        side === 'right' ? 'scale-x-[-1]' : ''
      }`}
      style={{
        // Proportional responsive dimensions
        width: 'clamp(46px, 5.5vw, 86px)',
        height: 'clamp(36px, 4.4vw, 68px)',
      }}
    >
      {/* Primary Clef (Outer, Larger) */}
      <div
        ref={primaryNoteRef}
        className="absolute left-0 top-0 w-[58%] h-auto pointer-events-none"
        style={{ willChange: 'transform, opacity, filter' }}
      >
        <ClefSvg />
        {/* Flare Glint on primary clef's beam */}
        <div
          ref={primaryGlintRef}
          className="absolute -top-3 -right-2 w-6 h-6 sm:w-8 sm:h-8"
          style={{ willChange: 'transform, opacity' }}
        >
          <SparkleGlint className="w-full h-full" />
        </div>
      </div>

      {/* Minor Replica Clef (Inner, Smaller, slightly shifted down) */}
      <div
        ref={minorNoteRef}
        className="absolute right-0 bottom-1 w-[46%] h-auto pointer-events-none"
        style={{ willChange: 'transform, opacity, filter' }}
      >
        <ClefSvg />
        {/* Flare Glint on minor clef */}
        <div
          ref={minorGlintRef}
          className="absolute -top-2 -right-2 w-5 h-5 sm:w-7 sm:h-7"
          style={{ willChange: 'transform, opacity' }}
        >
          <SparkleGlint className="w-full h-full" />
        </div>
      </div>

      {/* Extra Ambient Glint in the space between notes */}
      <div
        ref={extraGlintRef}
        className="absolute left-[44%] top-[25%] w-4 h-4 sm:w-6 sm:h-6 pointer-events-none"
        style={{ willChange: 'transform, opacity' }}
      >
        <SparkleGlint className="w-full h-full" />
      </div>
    </div>
  );
};
