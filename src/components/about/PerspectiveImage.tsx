import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const PerspectiveImage: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const image = imageRef.current;
    if (!container || !image) return;

    const ctx = gsap.context(() => {
      // 3D Perspective rotation & lift tied to scroll progress
      gsap.fromTo(
        image,
        {
          rotateX: 28,
          translateY: 80,
          scale: 0.92,
          transformPerspective: 1200,
          transformOrigin: '50% 100%',
        },
        {
          rotateX: 0,
          translateY: 0,
          scale: 1,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: container,
            start: 'top 85%',
            end: 'center 45%',
            scrub: 1.2,
          },
        }
      );
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full perspective-1500 py-6"
    >
      {/* Main Perspective Image Card */}
      <div
        ref={imageRef}
        className="preserve-3d relative overflow-hidden bg-onyx-300 rounded-2xl:rounded-[20px]"
      >
        <img
          src="/assets/welber-studio-photo.webp"
          alt="Welber Sued no estúdio de mixagem e masterização"
          className="w-full h-auto object-cover max-h-145 select-none"
          loading="lazy"
        />

        {/* Cinematic Gradient Overlays */}
        <div className="absolute inset-0 bg-linear-to-t from-onyx/60 via-transparent to-transparent pointer-events-none" />
      </div>
    </div>
  );
};