import React, { useLayoutEffect, useRef, useState } from 'react';
import { Track } from '../../types';
import gsap from 'gsap';

interface AnimatedTrackServicesProps {
  track: Track;
}

export const AnimatedTrackServices: React.FC<AnimatedTrackServicesProps> = ({ track }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [renderTrack, setRenderTrack] = useState<Track>(track);
  
  const currentTl = useRef<gsap.core.Timeline | null>(null);

  // Efeito 1: Transição de Saída (quando a prop muda e não é a que está renderizada)
  useLayoutEffect(() => {
    if (track.id === renderTrack.id) return;
    if (!containerRef.current) return;

    if (currentTl.current) {
      currentTl.current.kill();
    }

    const items = containerRef.current.querySelectorAll('.service-item');

    currentTl.current = gsap.timeline({
      onComplete: () => {
        setRenderTrack(track);
      }
    });

    currentTl.current.to(items, {
      y: 10,
      opacity: 0,
      filter: 'blur(0px)',
      duration: 0.25,
      ease: 'power2.in',
      stagger: 0.05,
    }, 0);

    return () => {
      if (currentTl.current) currentTl.current.kill();
    };
  }, [track.id, renderTrack.id]);

  // Efeito 2: Transição de Entrada (quando o state internal atualizou com a música nova e ela combinou)
  useLayoutEffect(() => {
    if (track.id !== renderTrack.id) return;
    if (!containerRef.current) return;

    if (currentTl.current) {
      currentTl.current.kill();
    }

    const items = containerRef.current.querySelectorAll('.service-item');

    currentTl.current = gsap.timeline();

    gsap.set(items, { y: 10, opacity: 0, filter: 'blur(0px)' });

    currentTl.current.to(items, {
      y: 0,
      opacity: 1,
      duration: 0.5,
      ease: 'power2.out',
      stagger: 0.05,
    });

    return () => {
      if (currentTl.current) currentTl.current.kill();
    };
  }, [renderTrack.id, track.id]);

  return (
    <div
      ref={containerRef}
      className="hidden lg:flex flex-col items-end justify-start z-20 absolute right-6 md:right-10 lg:right-14 top-[5%] md:top-[8%] lg:top-[12%] pointer-events-none gap-2"
    >
      {renderTrack.services?.map((service, idx) => (
        <span
          key={`${renderTrack.id}-${idx}`}
          className="service-item font-brand-title text-3xl xl:text-4xl 2xl:text-5xl uppercase tracking-wider text-right whitespace-nowrap leading-[1.05] opacity-0"
          style={{
            WebkitTextStroke: '1.5px rgba(240, 237, 238, 0.45)',
            color: 'transparent',
          }}
        >
          {service}
        </span>
      ))}
    </div>
  );
};
