import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Track } from '../../types';

interface AnimatedTrackInfoProps {
  track: Track;
}

// Componente auxiliar para quebrar o texto em letras individuais
const SplitText = ({ text, className }: { text: string; className?: string }) => {
  return (
    <span className={`inline-block ${className || ''}`}>
      {text.split('').map((char, i) => (
        <span 
          key={i} 
          className="inline-block split-char will-change-transform opacity-100" 
          style={{ minWidth: char === ' ' ? '0.25em' : 'auto' }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </span>
  );
};

export const AnimatedTrackInfo: React.FC<AnimatedTrackInfoProps> = ({ track }) => {
  const [displayTrack, setDisplayTrack] = useState<Track>(track);
  
  const containerRef = useRef<HTMLDivElement>(null);
  
  const isFirstRender = useRef(true);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (track.id !== displayTrack.id) {
      if (timelineRef.current) {
        timelineRef.current.kill();
      }

      const tl = gsap.timeline({
        onComplete: () => {
          setDisplayTrack(track);
        }
      });
      
      timelineRef.current = tl;

      if (!containerRef.current) return;
      const chars = containerRef.current.querySelectorAll('.split-char');

      // Saída Letra por Letra (Random Stagger)
      // Dissolve as letras em ordem aleatória para mascarar a diferença de tamanho
      tl.to(chars, {
        y: -15,
        opacity: 0,
        filter: 'blur(4px)',
        duration: 0.3,
        stagger: { amount: 0.2, from: 'random' },
        ease: 'power2.in',
      });
    }
  }, [track, displayTrack.id]);

  useEffect(() => {
    if (!isFirstRender.current && track.id === displayTrack.id) {
      if (!containerRef.current) return;
      const chars = containerRef.current.querySelectorAll('.split-char');

      // Prepara as novas letras embaixo e invisíveis
      gsap.set(chars, {
        y: 15,
        opacity: 0,
        filter: 'blur(4px)'
      });

      const tl = gsap.timeline();
      timelineRef.current = tl;

      // Entrada Letra por Letra (Random Stagger)
      // Resolve as letras formando o novo nome a partir do nada
      tl.to(chars, {
        y: 0,
        opacity: 1,
        filter: 'blur(0px)',
        duration: 0.5,
        stagger: { amount: 0.3, from: 'random' },
        ease: 'power3.out',
      });
    }
  }, [displayTrack, track.id]);

  return (
    <div ref={containerRef} className="w-full max-w-[860px] flex flex-col items-center">
      
      {/* Artista */}
      <div className="w-full flex justify-center mb-3 pb-1 overflow-visible">
        <span className="text-[10px] text-platinum/50 uppercase tracking-widest font-geologica pointer-events-none">
          <SplitText text={displayTrack.artist || 'Detrito Espacial'} />
        </span>
      </div>

      {/* Título Principal */}
      <div className="w-full pb-[15px] flex justify-center overflow-visible">
        <h2 
          className="text-brand-red font-cygrotesk font-black text-4xl sm:text-5xl md:text-[64px] leading-[0.85] text-center uppercase whitespace-pre-line pointer-events-auto" 
          style={{ textShadow: '0px 4px 10px rgba(0,0,0,0.5)' }}
        >
          {/* Ao separar as palavras por espaços reais, mantemos a quebra de linha natural do flex/text-center, 
              mas animamos os caracteres. Para quebra de linha automática funcionar perfeitamente,
              separamos por palavras primeiro, e depois em letras. */}
          {displayTrack.title.split(' ').map((word, wIdx, arr) => (
            <React.Fragment key={wIdx}>
              <SplitText text={word} />
              {wIdx < arr.length - 1 && <span className="inline-block" style={{ width: '0.25em' }}>&nbsp;</span>}
            </React.Fragment>
          ))}
        </h2>
      </div>

    </div>
  );
};
