import React, { useEffect, useRef } from 'react';
import { Track } from '../../types';
import { CDDisc } from './CDDisc';
import gsap from 'gsap';

interface CDCarouselProps {
  tracks: Track[];
  currentIndex: number;
  isPlaying: boolean;
  onSelectTrack: (index: number) => void;
}

export const CDCarousel: React.FC<CDCarouselProps> = ({
  tracks,
  currentIndex,
  isPlaying,
  onSelectTrack,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;
    
    const total = tracks.length;

    tracks.forEach((_, idx) => {
      const el = itemsRef.current[idx];
      if (!el) return;

      // Calcular o offset circular contínuo
      // Precisamos mapear o offset para a menor distância para suportar loop suave.
      let diff = idx - currentIndex;
      
      // Ajuste circular do carrossel (menor caminho)
      if (diff > Math.floor(total / 2)) diff -= total;
      if (diff < -Math.floor(total / 2)) diff += total;

      // Definir posições com base no offset (-2, -1, 0, 1, 2)
      let xPercent = -50;
      let yPercent = -50; // Referencial zero em -50 (equivale a -translate-x-1/2 -translate-y-1/2)
      let scale = 1;
      let opacity = 1;
      let zIndex = 30;

      if (Math.abs(diff) > 2) {
        // Elementos escondidos muito longe (fora da visão)
        xPercent = diff > 0 ? 200 : -300;
        yPercent = 10;
        scale = 0.3;
        opacity = 0;
        zIndex = 0;
      } else {
        if (diff === -2) {
          xPercent = -210;
          yPercent = -15; // (+35 px relativo ao topo do arco)
          scale = 0.52;
          opacity = 0.65;
          zIndex = 10;
        } else if (diff === -1) {
          xPercent = -135;
          yPercent = -35; // (+15 relativo ao topo do arco)
          scale = 0.72;
          opacity = 0.88;
          zIndex = 20;
        } else if (diff === 0) {
          xPercent = -50; // Centro perfeito
          yPercent = -50; // Centro perfeito vertical
          scale = 1.0;
          opacity = 1;
          zIndex = 30;
        } else if (diff === 1) {
          xPercent = 35;
          yPercent = -35;
          scale = 0.72;
          opacity = 0.88;
          zIndex = 20;
        } else if (diff === 2) {
          xPercent = 110;
          yPercent = -15;
          scale = 0.52;
          opacity = 0.65;
          zIndex = 10;
        }
      }

      // Animamos com GSAP para máxima suavidade no browser (GPU)
      gsap.to(el, {
        xPercent,
        yPercent,
        scale,
        opacity,
        zIndex,
        duration: 0.8,
        ease: 'power3.inOut',
        force3D: true, // Garante que será renderizado pela GPU
      });
    });
  }, [currentIndex, tracks.length]);

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-[320px] sm:h-[360px] md:h-[380px] lg:h-[400px] flex items-center justify-center select-none perspective-[1000px]"
    >
      {tracks.map((track, idx) => (
        <div
          key={`track-${track.id}`}
          ref={(el) => { itemsRef.current[idx] = el; }}
          onClick={() => {
            if (idx !== currentIndex) {
              onSelectTrack(idx);
            }
          }}
          className={`absolute top-1/2 left-1/2 will-change-transform cursor-pointer ${idx === currentIndex ? 'hover:scale-[1.02]' : 'hover:opacity-100 hover:scale-[1.04]'}`}
          style={{ opacity: 0 }} // O GSAP seta a opacidade correta inicial
        >
          <div className="w-[260px] h-[260px] sm:w-[280px] sm:h-[280px] md:w-[320px] md:h-[320px] lg:w-[360px] lg:h-[360px]">
            <CDDisc
              coverUrl={track.coverUrl}
              title={track.title}
              isSpinning={idx === currentIndex && isPlaying}
            />
          </div>
        </div>
      ))}
    </div>
  );
};
