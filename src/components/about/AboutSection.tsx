import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RecordingBadge } from './RecordingBadge';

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
        y: 60,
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
      // Remoção do overflow-hidden e adição de z-20 para garantir que o brilho vaze POR CIMA das próximas seções
      className="relative z-20 w-full min-h-screen flex items-center justify-center bg-onyx py-24"
    >
      {/* Background Glows (Pontos luminosos que podem vazar para outras seções) */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-[-10vw] w-[35vw] h-[35vw] bg-brand-red/9 rounded-full blur-[800px] mix-blend-screen" />
        <div className="absolute bottom-2/4 right-[-10vw] w-[35vw] h-[35vw] bg-brand-red/9 rounded-full blur-[800px] mix-blend-screen" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 w-full max-w-5xl px-6 flex flex-col items-center text-center">
        {/* Headline */}
        <h2
          ref={headlineRef}
          className="font-brand-title text-4xl sm:text-5xl md:text-6xl lg:text-[70px] xl:text-[78px] leading-[1.05] tracking-tight uppercase"
        >
          <span className="block text-platinum">PRODUZIR UMA</span>
          <span className="block">
            <span className="text-platinum">MÚSICA </span>
            <span className="text-brand-red">NÃO É SÓ</span>
          </span>
          <span className="block text-brand-red">FAZER ELA SOAR BEM.</span>
        </h2>

        {/* Paragraph */}
        <p
          ref={paragraphRef}
          className="mt-8 sm:mt-10 max-w-[680px] mx-auto text-platinum/90 text-xs sm:text-[13px] md:text-[14px] lg:text-[15px] font-normal leading-relaxed tracking-widest uppercase"
        >
          TRABALHO COM ARTISTAS INDEPENDENTES DE TODO O BRASIL QUE QUEREM FAZER MÚSICA COM CUIDADO, PERSONALIDADE E QUALIDADE, SEM TRANSFORMAR UMA BOA PRODUÇÃO EM ALGO DISTANTE OU INACESSÍVEL.
        </p>
      </div>

      {/* Absolute Badge on Bottom Left */}
      <div className="absolute bottom-8 left-6 md:bottom-12 md:left-12 z-20">
        <RecordingBadge text="TÁ GRAVANDO?" variant="minimal" />
      </div>
    </section>
  );
};
