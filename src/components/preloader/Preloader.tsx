import React, { useEffect, useState, useRef } from 'react';

import { gsap } from '../../utils/gsapSetup';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [lineTop, setLineTop] = useState<number | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Wait for Chrome DevTools / mobile viewport metrics to stabilize before revealing content
    const rafId = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setIsReady(true);
      });
    });

    // Simulate loading progress
    // In a real scenario, you'd track THREE.js load manager, fonts, and images.
    // Here we simulate a fluid loading experience over ~2.5 seconds
    const duration = 2500; 
    const startTime = performance.now();
    
    let animId: number;

    // Measure spectrum line position for perfect alignment
    const measure = () => {
      const spectrum = document.querySelector('.hero-spectrum canvas') || document.querySelector('.hero-spectrum');
      if (spectrum) {
        const rect = spectrum.getBoundingClientRect();
        setLineTop(rect.bottom - 2);
      }
    };

    const updateProgress = () => {
      measure(); // Continuously measure to adapt to layout shifts (images loading, mobile viewport)
      
      const elapsed = performance.now() - startTime;
      let p = (elapsed / duration) * 100;
      
      // Use ease-out logic for the progress percentage so it slows down near the end
      const easeProgress = 1 - Math.pow(1 - Math.min(p / 100, 1), 3);
      const currentVal = easeProgress * 100;
      
      if (currentVal >= 99.9) {
        setProgress(100);
        
        // Trigger completion animation - single smooth fade out of the whole preloader screen
        gsap.to(containerRef.current, {
          opacity: 0,
          duration: 0.8,
          delay: 0.25,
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

    // Initial measure
    measure();
    window.addEventListener('resize', measure);

    return () => {
      cancelAnimationFrame(animId);
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', measure);
    };
  }, [onComplete]);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-[100] bg-onyx text-platinum"
    >
      {/* Dashed line matching the spectrum baseline */}
      {isReady && lineTop !== null && (
        <div 
          className="absolute inset-x-0 w-full pointer-events-none"
          style={{ 
            top: lineTop,
            height: '1px',
            backgroundImage: 'linear-gradient(to right, rgba(229, 229, 229, 0.15) 50%, transparent 50%)',
            backgroundSize: '8px 1px',
            backgroundRepeat: 'repeat-x',
            clipPath: `inset(0 ${100 - progress}% 0 0)`
          }}
        />
      )}
      
      {/* Percentage Text strictly centered on screen */}
      <div 
        ref={textRef}
        className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none transition-opacity duration-150"
        style={{ opacity: isReady ? 1 : 0 }}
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
