import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const MARQUEE_ITEMS = [
  'MIXAGEM',
  'MASTERIZAÇÃO',
  'GRAVAÇÃO',
  'DISTRIBUIÇÃO',
  'PARCERIA',
];

export const HeroMarquee: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    if (!marqueeRef.current) return;

    // Create the infinite scroll tween
    // We assume the content is duplicated so we translate by -50% of the total width
    const ctx = gsap.context(() => {
      const width = marqueeRef.current?.scrollWidth || 0;
      const distance = width / 2;
      const speed = 60; // pixels per second
      const duration = distance / speed;

      tweenRef.current = gsap.to(marqueeRef.current, {
        xPercent: -50,
        ease: 'none',
        duration: duration > 0 ? duration : 20,
        repeat: -1,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleMouseEnter = () => {
    if (tweenRef.current) {
      gsap.to(tweenRef.current, {
        timeScale: 0,
        duration: 1.2,
        ease: 'elastic.out(1, 0.3)',
      });
    }
  };

  const handleMouseLeave = () => {
    if (tweenRef.current) {
      gsap.to(tweenRef.current, {
        timeScale: 1,
        duration: 0.8,
        ease: 'power2.out',
      });
    }
  };

  return (
    <div
      ref={containerRef}
      className="w-full overflow-hidden py-4 cursor-default select-none"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div
        ref={marqueeRef}
        className="flex items-center w-max"
      >
        {/* Render items multiple times to ensure seamless looping on any screen size */}
        {[...Array(16)].map((_, i) => (
          <React.Fragment key={i}>
            {MARQUEE_ITEMS.map((item, j) => (
              <div key={`${i}-${j}`} className="flex items-center">
                <span className="text-[11px] uppercase tracking-[0.25em] text-platinum/50 font-normal whitespace-nowrap">
                  {item}
                </span>
                <div className="mx-6 w-1 h-1 rounded-full bg-platinum/50" />
              </div>
            ))}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
