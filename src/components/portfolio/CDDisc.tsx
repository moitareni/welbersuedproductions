import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface CDDiscProps {
  coverUrl: string;
  title: string;
  isSpinning?: boolean;
}

export const CDDisc: React.FC<CDDiscProps> = ({
  coverUrl,
  title,
  isSpinning = false,
}) => {
  const discRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    if (!discRef.current) return;

    if (!tweenRef.current) {
      // Cria a animação principal apenas uma vez
      tweenRef.current = gsap.to(discRef.current, {
        rotation: '-=360',
        duration: 5,
        repeat: -1,
        ease: 'none',
        force3D: true,
      });
      
      // Se já começar pausado, define timeScale 0 e pausa
      if (!isSpinning) {
        tweenRef.current.timeScale(0).pause();
      }
    }

    if (isSpinning) {
      tweenRef.current.play();
      gsap.to(tweenRef.current, { timeScale: 1, duration: 0.8, overwrite: true });
    } else {
      gsap.to(tweenRef.current, { 
        timeScale: 0, 
        duration: 1.2, 
        ease: 'power2.out',
        overwrite: true,
        onComplete: () => tweenRef.current?.pause() 
      });
    }
  }, [isSpinning]);

  useEffect(() => {
    return () => {
      if (tweenRef.current) {
        tweenRef.current.kill();
        tweenRef.current = null;
      }
    };
  }, []);

  return (
    <div className="w-full h-full relative rounded-full shadow-2xl pointer-events-none select-none">
      {/* Rotating Disc Container - Separado do posicionamento no DOM para otimização */}
      <div
        ref={discRef}
        className="w-full h-full rounded-full relative overflow-hidden"
        style={{
          boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.1)',
          willChange: 'transform',
          transform: 'translateZ(0)',
        }}
      >
        {/* Cover Artwork */}
        <img
          src={coverUrl}
          alt={title}
          className="w-full h-full object-cover"
          loading="lazy"
        />

        {/* CD Center Polycarbonate Ring (Lightweight & Flickering Free) */}
        <div className="absolute top-1/2 left-1/2 w-[28%] h-[28%] rounded-full flex items-center justify-center bg-black/60 pointer-events-none" style={{ transform: 'translate(-50%, -50%)' }}>
          {/* Inner Clear Hub Ring */}
          <div className="w-[65%] h-[65%] rounded-full border border-white/10 flex items-center justify-center bg-[#111]">
            {/* Center Spindle Hole (Vazado real) */}
            <div className="w-[45%] h-[45%] rounded-full bg-[#0A090C] border border-black" />
          </div>
        </div>

        {/* Sutil brilho de disco fixo para economizar pintura na GPU */}
        <div 
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 40%, rgba(255,255,255,0) 60%, rgba(255,255,255,0.05) 100%)',
            mixBlendMode: 'overlay',
          }}
        />
      </div>
    </div>
  );
};
