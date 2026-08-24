import React, { useEffect, useRef } from 'react';

interface PreloaderSpectrumCanvasProps {
  progress: number; // 0 to 100
}

interface Column {
  x: number;
  h: number;
  v: number;
  seed: number;
  phase: number;
  targetH: number;
}

export const PreloaderSpectrumCanvas: React.FC<PreloaderSpectrumCanvasProps> = ({ progress }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  
  // keep a ref for progress to use in render loop without re-triggering effect
  const progressRef = useRef(progress);
  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let W = 0;
    let H = 0;
    let DPR = 1;

    const cols: Column[] = [];
    let t = 0;

    const buildColumns = () => {
      cols.length = 0;
      const spacing = 11;
      for (let x = 0; x < W + spacing; x += spacing) {
        cols.push({
          x,
          h: 0,
          v: 0,
          seed: Math.random() * 1000,
          phase: Math.random() * Math.PI * 2,
          targetH: Math.random() * 0.6 + 0.4, // 0.4 to 1.0 multiplier
        });
      }
    };

    const handleResize = () => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      W = rect.width || window.innerWidth;
      H = rect.height || window.innerHeight;
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * DPR;
      canvas.height = H * DPR;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      buildColumns();
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const noise = (x: number) => {
      return (
        Math.sin(x * 1.71 + t * 0.0008) * 0.5 +
        Math.sin(x * 0.73 - t * 0.0011) * 0.3 +
        Math.sin(x * 3.13 + t * 0.0017) * 0.2
      );
    };

    const renderFrame = () => {
      t++;
      ctx.clearRect(0, 0, W, H);

      const base = H * 0.55; // Line slightly below center
      
      // Draw Base Line
      ctx.strokeStyle = 'rgba(229, 229, 229, 0.14)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, base + 0.5);
      ctx.lineTo(W, base + 0.5);
      ctx.stroke();

      const currentProgress = progressRef.current;
      const activeWidth = (currentProgress / 100) * W;

      for (let i = 0; i < cols.length; i++) {
        const c = cols[i];
        
        let target = 0;
        
        // If column is within the active width (loading progress), it rises
        if (c.x <= activeWidth) {
          const n = noise(c.x * 0.018 + c.seed) * 0.4;
          // Target height varies slightly based on noise and its own targetH multiplier
          const dynamicTarget = (H * 0.30) * c.targetH * (1 + n);
          
          target = dynamicTarget;
          target *= 0.9 + 0.1 * Math.sin(c.phase + t * 0.018); // slight breathing
        } else {
            // slightly rise for columns just ahead to create a smoother leading edge
            const dist = c.x - activeWidth;
            if(dist < 120) {
               target = (H * 0.1) * Math.pow(1 - dist/120, 2);
            }
        }

        // Spring animation to target
        const spring = (target - c.h) * 0.1;
        c.v += spring;
        c.v *= 0.75; // damping
        c.h += c.v;

        const dot = 3;
        const gap = 4;
        const levels = Math.max(0, Math.floor(c.h / (dot + gap)));

        for (let row = 0; row < levels; row++) {
          const y = base - row * (dot + gap) - dot;
          if (y < 4) break;

          const local = Math.max(0, 1 - row / Math.max(1, levels));
          const columnPulse = 0.92 + 0.08 * Math.sin(c.seed * 2.1 + t * 0.012);
          const alpha = (0.34 + local * 0.46) * columnPulse;
          
          // Brand color #FF3737 logic
          const g = Math.round(55 * (1 - local));
          const b = g;
          
          const rr = 255;
          const gg = Math.max(g, 55);
          const bb = Math.max(b, 55);

          ctx.fillStyle = `rgba(${rr},${gg},${bb},${alpha})`;
          ctx.fillRect(Math.round(c.x), Math.round(y), dot, dot);
        }
      }

      animId = requestAnimationFrame(renderFrame);
    };

    animId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="relative w-full h-full select-none pointer-events-none">
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
      />
    </div>
  );
};
