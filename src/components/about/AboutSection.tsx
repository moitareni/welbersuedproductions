import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RecordingBadge } from './RecordingBadge';
import { PerspectiveImage } from './PerspectiveImage';

gsap.registerPlugin(ScrollTrigger);

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const paragraphRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from(headlineRef.current, {
        y: 50,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: headlineRef.current,
          start: 'top 85%',
        },
      });

      gsap.from(paragraphRef.current, {
        y: 40,
        opacity: 0,
        duration: 1.2,
        delay: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: paragraphRef.current,
          start: 'top 85%',
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full py-28 bg-onyx overflow-hidden"
    >
      <div className="relative z-10 px-6 md:px-12 lg:px-16">
        {/* 12-column grid */}
        <div className="grid grid-cols-12 items-end gap-4 md:gap-6 lg:gap-8">
          {/* Left Column: Badge & Main Headline (7 cols) */}
          <div className="col-span-12 lg:col-span-7 space-y-6">
            <RecordingBadge text="TÁ GRAVANDO?" variant="minimal" />

            <h2
              ref={headlineRef}
              className="font-brand-title text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-platinum leading-[1.05] tracking-tight uppercase"
            >
              Produzir uma música
              <span className="block text-brand-red">
                não é só fazer ela
              </span>
              <span className="block text-brand-red">soar bem.</span>
            </h2>
          </div>

          {/* Right Column: Editorial Body Text (last 4 cols) */}
          <div className="col-span-12 lg:col-span-4 lg:col-start-9">
            <p
              ref={paragraphRef}
              className="text-platinum/90 text-xs sm:text-[13px] md:text-sm font-normal leading-relaxed tracking-wider uppercase text-right"
            >
              TRABALHO COM ARTISTAS INDEPENDENTES DE TODO O BRASIL QUE QUEREM FAZER MÚSICA COM CUIDADO, PERSONALIDADE E QUALIDADE, SEM TRANSFORMAR UMA BOA PRODUÇÃO EM ALGO DISTANTE OU INACESSÍVEL.
            </p>
          </div>

          {/* 3D Perspective Studio Photo (cols 1-12) */}
          <div className="col-span-12">
            <PerspectiveImage />
          </div>
        </div>
      </div>
    </section>
  );
};
