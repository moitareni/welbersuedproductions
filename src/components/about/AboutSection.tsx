import React, { useEffect, useRef } from 'react';
import { RecordingBadge } from './RecordingBadge';
import { gsap, ScrollTrigger } from '../../utils/gsapSetup';

interface AnimatedWordsProps {
  text: string;
  dimmed?: boolean;
}

const AnimatedWords = ({ text, dimmed = false }: AnimatedWordsProps) => {
  return (
    <>
      {text.split(' ').map((word, wIdx, arr) => (
        <React.Fragment key={wIdx}>
          <span className="inline-block whitespace-nowrap">
            {word.split('').map((char, cIdx) => (
              <span
                key={cIdx}
                className={`inline-block split-char ${dimmed
                    ? 'opacity-[0.15] will-change-[opacity]'
                    : 'opacity-0 will-change-transform'
                  }`}
                style={
                  dimmed
                    ? undefined
                    : {
                      filter: 'blur(4px)',
                      transform: 'translateY(15px)'
                    }
                }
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

interface AboutSectionProps {
  isReady?: boolean;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ isReady = true }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!isReady || !sectionRef.current || !headlineRef.current || !paragraphRef.current) return;

    const ctx = gsap.context(() => {
      const headlineChars = headlineRef.current?.querySelectorAll('.split-char');
      const paragraphChars = paragraphRef.current?.querySelectorAll('.split-char');
      const images = sectionRef.current?.querySelectorAll('.about-image');

      if (!headlineChars || !paragraphChars || !images) return;

      // Inicializa o estado das imagens: lá embaixo, menores, com rotação 2D
      gsap.set(images, {
        y: '80vh',
        opacity: 0,
        rotation: () => gsap.utils.random(-25, 25),
        scale: 0.5,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          id: 'trigger-about',
          trigger: sectionRef.current,
          start: 'center center',
          end: '+=350%', // Aumentamos a distância para dar tempo do texto e das imagens subirem devagar
          pin: true,
          pinSpacing: true, // Garante que a próxima seção seja empurrada
          scrub: 1,
        }
      });

      // 1. Anima a headline (Letreiro acendendo letra por letra a partir do estado apagado)
      if (headlineChars.length > 0) {
        tl.to(headlineChars, {
          opacity: 1,
          duration: 0.8,
          stagger: { amount: 0.8, from: 'random' },
          ease: 'power2.out',
        });
      }

      // 2. Anima o parágrafo (Text Reveal original mantido com blur e deslocamento vertical)
      if (paragraphChars.length > 0) {
        tl.to(paragraphChars, {
          y: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 1,
          stagger: { amount: 0.8, from: 'random' },
          ease: 'power3.out',
        }, '+=0.2'); // Um pequeno delay após a headline
      }

      // 3. Anima as imagens subindo com fluidez (escala, rotação 2D e opacidade)
      if (images.length > 0) {
        tl.to(images, {
          y: 0,
          opacity: 1,
          rotation: () => gsap.utils.random(-8, 8), // Assentam com uma leve rotação 2D
          scale: 1,
          duration: 1.8,
          stagger: 0.4, // Delay alternado mais rápido entre elas
          ease: 'power3.out',
        }, '+=0.3'); // Adiciona um espaçamento mais curto na timeline após o texto
      }
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, [isReady]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-20 w-full min-h-screen flex items-center justify-center bg-transparent py-24"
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

      {/* Background Glows */}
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

      {/* 2D Images Sequence - Z-index entre o background e o texto */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* Imagem 1 - Esquerda Alta (No mobile, vira destaque superior/fundo) */}
        <div className="absolute left-[-15%] top-[10%] md:left-[5%] md:top-[12%] w-[160px] sm:w-[180px] md:w-[220px] lg:w-[260px] aspect-[3/4] about-image">
          <img src="/assets/IMAGENS%20WELBER/1.webp" alt="Welber Sued no estúdio" className="w-full h-full object-cover rounded-[10px] shadow-2xl opacity-40 md:opacity-70 border border-white/5" />
        </div>

        {/* Imagem 2 - Direita Baixa (No mobile, vira destaque inferior direito) */}
        <div className="absolute right-[-10%] top-[65%] md:right-[3%] md:top-[55%] w-[180px] sm:w-[200px] md:w-[250px] lg:w-[280px] aspect-[3/4] about-image">
          <img src="/assets/IMAGENS%20WELBER/2.webp" alt="Equipamentos do estúdio" className="w-full h-full object-cover rounded-[10px] shadow-2xl opacity-40 md:opacity-70 border border-white/5" />
        </div>

        {/* Imagem 3 - Esquerda Baixa (Oculta no mobile para focar o design) */}
        <div className="hidden md:block absolute left-[12%] md:left-[18%] top-[55%] md:top-[60%] w-[130px] sm:w-[160px] md:w-[190px] lg:w-[220px] aspect-[3/4] about-image">
          <img src="/assets/IMAGENS%20WELBER/3.webp" alt="Detalhe do estúdio" className="w-full h-full object-cover rounded-[10px] shadow-2xl opacity-70 border border-white/5" />
        </div>

        {/* Imagem 4 - Direita Alta (Oculta no mobile) */}
        <div className="hidden md:block absolute right-[10%] md:right-[15%] top-[8%] md:top-[10%] w-[140px] sm:w-[170px] md:w-[210px] lg:w-[240px] aspect-[3/4] about-image">
          <img src="/assets/IMAGENS%20WELBER/4.webp" alt="Ambiente de gravação" className="w-full h-full object-cover rounded-[10px] shadow-2xl opacity-70 border border-white/5" />
        </div>
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 w-full max-w-5xl px-6 flex flex-col items-center text-center">
        {/* Badge */}
        <div className="mb-1">
          <RecordingBadge text="TÁ GRAVANDO?" variant="minimal" />
        </div>
        {/* Headline */}
        <h2
          ref={headlineRef}
          className="font-brand-title text-heading-xxl leading-[1.1] md:leading-[1.05] tracking-tight uppercase flex flex-col items-center"
        >
          <span className="block text-platinum text-center">
            <AnimatedWords text="PRODUZIR UMA" dimmed />
          </span>
          <span className="block text-center mt-1 md:mt-0">
            <span className="text-platinum"><AnimatedWords text="MÚSICA" dimmed /> </span>
            <span className="text-brand-red"><AnimatedWords text="NÃO É SÓ" dimmed /></span>
          </span>
          <span className="block text-brand-red text-center mt-1 md:mt-0">
            <AnimatedWords text="FAZER ELA SOAR BEM." dimmed />
          </span>
        </h2>

        {/* Paragraph */}
        <p
          ref={paragraphRef}
          className="mt-10 sm:mt-12 max-w-[680px] mx-auto text-platinum/80 text-[11px] sm:text-[13px] md:text-[14px] lg:text-[15px] font-medium leading-[1.8] md:leading-relaxed tracking-[0.15em] md:tracking-widest uppercase"
        >
          <AnimatedWords text="TRABALHO COM ARTISTAS INDEPENDENTES DE TODO O BRASIL QUE QUEREM FAZER MÚSICA COM CUIDADO, PERSONALIDADE E QUALIDADE, SEM TRANSFORMAR UMA BOA PRODUÇÃO EM ALGO DISTANTE OU INACESSÍVEL." />
        </p>
      </div>

    </section>
  );
};
