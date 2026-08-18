import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RecordingBadge } from '../about/RecordingBadge';
import { AudioVisualizer } from './AudioVisualizer';
import { SpatialPlayer3D } from './SpatialPlayer3D';

gsap.registerPlugin(ScrollTrigger);

export const PortfolioSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from(headerRef.current, {
        y: 40,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: headerRef.current,
          start: 'top 85%',
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="relative w-full py-28 bg-onyx-deep overflow-hidden"
    >
      {/* Background Canonical Dot Vector Pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-20 flex items-center justify-center">
        <img
          src="/assets/DOT-VECTOR-PORTFOLIO-SECTION.svg"
          alt=""
          className="w-full max-w-7xl object-cover scale-110"
        />
      </div>

      <div className="relative z-10 px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-12 gap-4 md:gap-6 lg:gap-8">
          {/* Section Header (12 columns) */}
          <div ref={headerRef} className="col-span-12 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <RecordingBadge text="SÓ OS SELECIONADOS" variant="minimal" />
           </div>

            <div className="grid grid-cols-12 items-end gap-6">
              <h2 className="col-span-12 lg:col-span-6 font-brand-title text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-platinum leading-none uppercase">
                Dá play nos meus <span className="text-brand-red">trabalhos!</span>
              </h2>

              {/* Audio-Driven Spectrum Visualizer */}
              <div className="col-span-12 lg:col-span-6 flex lg:justify-end pb-1">
                <AudioVisualizer />
              </div>
            </div>

            {/* Extremely thin, low opacity dividing line */}
            <div className="w-full h-px bg-white/[0.07]" />
          </div>

          {/* 3D Spatial Music Player (12 columns) */}
          <div className="col-span-12 pt-6">
            <SpatialPlayer3D />
          </div>
        </div>
      </div>
    </section>
  );
};
