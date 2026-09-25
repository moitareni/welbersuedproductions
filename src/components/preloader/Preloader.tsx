import React, { useEffect, useState, useRef } from 'react';

import { gsap } from '../../utils/gsapSetup';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Simulate loading progress
    // In a real scenario, you'd track THREE.js load manager, fonts, and images.
    // Here we simulate a fluid loading experience over ~2.5 seconds
    const duration = 2500; 
    const startTime = performance.now();
    
    let animId: number;

    const updateProgress = () => {
      const elapsed = performance.now() - startTime;
      let p = (elapsed / duration) * 100;
      
      // Use ease-out logic for the progress percentage so it slows down near the end
      const easeProgress = 1 - Math.pow(1 - Math.min(p / 100, 1), 3);
      const currentVal = easeProgress * 100;
      
      if (currentVal >= 99.9) {
        setProgress(100);
        
        // Trigger completion animation
        gsap.to(textRef.current, {
          opacity: 0,
          y: -20,
          duration: 0.5,
          ease: 'power2.inOut'
        });
        
        gsap.to(containerRef.current, {
          opacity: 0,
          duration: 0.8,
          delay: 0.4,
          ease: 'power2.inOut',
          onComplete: () => {
             // Hide it from DOM
             if (containerRef.current) containerRef.current.style.display = 'none';
             onComplete();
          }
        });
        return;
      }
      
      setProgress(currentVal);
      animId = requestAnimationFrame(updateProgress);
    };

    animId = requestAnimationFrame(updateProgress);

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [onComplete]);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-onyx text-platinum"
    >
      <div className="absolute inset-0 w-full h-full flex items-center justify-center pointer-events-none">
        <img 
          src="/assets/SUN-GRAPHIC-ELEMENT.svg" 
          alt="Loading" 
          className="w-48 h-48 opacity-30 animate-spin"
          style={{ animationDuration: '4s' }}
        />
      </div>
      
      {/* Percentage Text placed below the canvas baseline which is at H*0.55 */}
      <div 
        ref={textRef}
        className="absolute w-full text-center flex flex-col items-center justify-center pointer-events-none"
        style={{ top: 'calc(55% + 3rem)' }}
      >
        <div className="text-heading-xl font-light tracking-wider font-mono opacity-80" style={{ fontVariantNumeric: 'tabular-nums' }}>
          {Math.floor(progress)}<span className="text-brand-red text-heading-lg">%</span>
        </div>
        <div className="mt-2 text-sm uppercase tracking-[0.3em] text-gray-400 opacity-60">
          Loading
        </div>
      </div>
    </div>
  );
};
