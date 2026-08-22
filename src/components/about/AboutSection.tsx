import React from 'react';
import { RecordingBadge } from './RecordingBadge';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      // Remoção do overflow-hidden e adição de z-20 para garantir que o brilho vaze POR CIMA das próximas seções
      className="relative z-20 w-full min-h-screen flex items-center justify-center bg-onyx py-24"
    >
      {/* Decorative Dotted Texture Background */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <img
          src="/assets/pontilhado-about.webp"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover select-none"
        />
      </div>

      {/* Background Glows (Pontos luminosos que podem vazar para outras seções) */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-70">
        <div
          className="absolute -top-[30%] -left-[20%] w-[600px] md:w-[900px] h-[600px] md:h-[900px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle at center, rgba(255,0,0,0.12) 0%, transparent 65%)' }}
        />
        <div
          className="absolute top-[40%] -right-[20%] w-[600px] md:w-[900px] h-[600px] md:h-[900px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle at center, rgba(255,0,0,0.12) 0%, transparent 65%)' }}
        />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 w-full max-w-5xl px-6 flex flex-col items-center text-center">
        {/* Headline */}
        <h2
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
