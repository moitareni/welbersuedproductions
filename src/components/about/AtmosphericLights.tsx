import React, { useEffect, useRef } from 'react';

interface LightPoint {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  radius: number;
  opacity: number;
  speed: number;
  phase: number;
}

export const AtmosphericLights: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = 0;
    let height = 0;
    const points: LightPoint[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width;
      canvas.height = height;

      // Spawn subtle atmospheric red points
      points.length = 0;
      const count = Math.floor(width > 768 ? 16 : 8);
      for (let i = 0; i < count; i++) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        points.push({
          x,
          y,
          baseX: x,
          baseY: y,
          radius: 1.5 + Math.random() * 2.5,
          opacity: 0.08 + Math.random() * 0.16,
          speed: 0.2 + Math.random() * 0.4,
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    resize();
    window.addEventListener('resize', resize);

    let time = 0;
    const animate = () => {
      time += 0.015;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        // Organic noise drift
        p.x = p.baseX + Math.sin(time * p.speed + p.phase) * 18 + Math.cos(time * 0.5 + p.phase) * 8;
        p.y = p.baseY + Math.cos(time * p.speed + p.phase) * 14 + Math.sin(time * 0.7 + p.phase) * 6;

        const currentOpacity = p.opacity * (0.7 + 0.3 * Math.sin(time * 1.2 + p.phase));

        // Soft radial glow
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 6);
        grad.addColorStop(0, `rgba(255, 30, 39, ${currentOpacity * 1.5})`);
        grad.addColorStop(0.4, `rgba(255, 30, 39, ${currentOpacity * 0.6})`);
        grad.addColorStop(1, 'rgba(255, 30, 39, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 6, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
      aria-hidden="true"
    />
  );
};
