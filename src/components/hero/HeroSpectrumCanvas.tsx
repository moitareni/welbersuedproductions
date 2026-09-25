import React, { useEffect, useRef } from 'react';

interface Column {
  x: number;
  h: number;
  v: number;
  seed: number;
  phase: number;
  ignited: boolean;
  ignitedAt: number;
}

interface ShockwavePulse {
  x: number;
  y: number;
  r: number;
  a: number;
}

export const HeroSpectrumCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number = 0;
    let W = 0;
    let H = 0;
    let DPR = 1;
    let canvasRectLeft = 0;
    let canvasRectTop = 0;
    let isVisible = true;

    const mouse = {
      x: window.innerWidth * 0.5,
      y: window.innerHeight * 0.5,
      px: window.innerWidth * 0.5,
      py: window.innerHeight * 0.5,
      vx: 0,
      vy: 0,
      speed: 0,
      energy: 0,
      lastMove: performance.now(),
    };

    const cols: Column[] = [];
    const pulses: ShockwavePulse[] = [];
    let t = 0;

    const introStart = performance.now();
    const introDuration = 1500;
    let introOrigin = window.innerWidth * 0.5;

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
          ignited: false,
          ignitedAt: 0,
        });
      }
    };

    const handleResize = () => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      canvasRectLeft = rect.left;
      canvasRectTop = rect.top;
      W = rect.width || window.innerWidth;
      H = rect.height || 450;
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * DPR;
      canvas.height = H * DPR;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      introOrigin = W * 0.5;
      buildColumns();
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        isVisible = entry.isIntersecting;
        if (isVisible && !animId) {
          animId = requestAnimationFrame(renderFrame);
        }
      });
    }, { threshold: 0 });
    observer.observe(canvas);

    const handlePointerMove = (e: MouseEvent | PointerEvent) => {
      const localX = e.clientX - canvasRectLeft;
      const localY = e.clientY - canvasRectTop;

      mouse.px = mouse.x;
      mouse.py = mouse.y;
      mouse.x = localX;
      mouse.y = localY;
      mouse.lastMove = performance.now();
      mouse.vx = mouse.x - mouse.px;
      mouse.vy = mouse.y - mouse.py;
      mouse.speed = Math.hypot(mouse.vx, mouse.vy);
      mouse.energy = Math.min(1, mouse.energy + mouse.speed * 0.018);
    };

    const handlePointerDown = (e: MouseEvent | PointerEvent) => {
      pulses.push({
        x: e.clientX - canvasRectLeft,
        y: e.clientY - canvasRectTop,
        r: 0,
        a: 1,
      });
      mouse.energy = 1;
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerdown', handlePointerDown);

    const noise = (x: number) => {
      return (
        Math.sin(x * 1.71 + t * 0.0008) * 0.5 +
        Math.sin(x * 0.73 - t * 0.0011) * 0.3 +
        Math.sin(x * 3.13 + t * 0.0017) * 0.2
      );
    };

    const renderFrame = () => {
      if (!isVisible) {
        animId = 0;
        return;
      }
      
      t++;
      ctx.clearRect(0, 0, W, H);

      // Visible full-width baseline line at 50vh (bottom of canvas)
      const base = H - 2;
      ctx.strokeStyle = 'rgba(229, 229, 229, 0.14)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, base + 0.5);
      ctx.lineTo(W, base + 0.5);
      ctx.stroke();

      const agitation = Math.min(1, mouse.energy);
      const targetX = mouse.x;
      const idle = mouse.speed < 0.15;
      const idleFade = idle
        ? Math.max(0, 1 - (performance.now() - (mouse.lastMove || performance.now())) / 2400)
        : 1;

      // Entrance ignition wave
      const now = performance.now();
      const introElapsed = now - introStart;
      const introActive = introElapsed < introDuration + 500;
      const waveFront = (introElapsed / introDuration) * (W * 0.7 + 260);

      for (let i = 0; i < cols.length; i++) {
        const c = cols[i];
        const dx = c.x - targetX;
        const dist = Math.abs(dx);

        if (introActive && !c.ignited) {
          const distFromOrigin = Math.abs(c.x - introOrigin) + Math.sin(c.seed) * 22;
          if (waveFront >= distFromOrigin) {
            c.ignited = true;
            c.ignitedAt = now;
            const falloff = Math.exp(-(distFromOrigin * distFromOrigin) / (2 * Math.pow(W * 0.4, 2)));
            c.v += 5 + falloff * 30;
          }
        }

        // Gaussian cursor influence + secondary lobe
        const main = Math.exp(-(dx * dx) / (2 * Math.pow(38 + agitation * 32, 2)));
        const side = Math.exp(-Math.pow((dist - 56) / 38, 2)) * 0.28;

        // Fluid noise and ripple
        const n = noise(c.x * 0.018 + c.seed) * (0.2 + agitation * 0.6);
        const ripple = Math.sin(c.x * 0.045 - t * 0.035 + Math.abs(dx) * 0.012) * agitation * 0.14;

        // Ambient musical equalizer baseline (so there's always a subtle audio wave presence)
        const ambientHarmonic =
          (Math.sin(c.x * 0.014 + t * 0.022) * 0.5 + 0.5) *
          (Math.cos(c.x * 0.008 - t * 0.015 + c.seed * 0.1) * 0.5 + 0.5);
        const ambientTarget = ambientHarmonic * (H * 0.12);

        let dynamicTarget = (main + side) * (H * 0.44) * (0.8 + n + ripple) * idleFade;
        let target = Math.max(dynamicTarget, ambientTarget);
        target *= 0.92 + 0.08 * Math.sin(c.phase + t * 0.018);
        if (introActive && !c.ignited) target = 0;

        // Shockwaves from click
        for (let j = 0; j < pulses.length; j++) {
          const p = pulses[j];
          const pd = Math.abs(c.x - p.x);
          const wave = Math.exp(-Math.pow((pd - p.r) / 30, 2));
          target += wave * H * 0.35 * p.a;
        }

        // Spring acceleration and damping
        const spring = (target - c.h) * 0.075;
        c.v += spring;
        c.v *= 0.82 - agitation * 0.035;
        c.h += c.v;

        // Turbulence on high agility
        if (agitation > 0.45) {
          c.h += Math.sin(t * 0.12 + c.seed) * agitation * 1.2;
        }
      }

      // ==========================================
      // OPTIMIZED BATCH RENDERING
      // ==========================================
      const dot = 3;
      const gap = 4;
      
      // 1. Render all base columns in a single draw call using setLineDash
      const globalGrad = ctx.createLinearGradient(0, 0, 0, base);
      globalGrad.addColorStop(0, 'rgba(255, 55, 55, 0.34)');
      globalGrad.addColorStop(1, 'rgba(255, 0, 0, 0.80)');
      
      ctx.beginPath();
      for (let i = 0; i < cols.length; i++) {
        const c = cols[i];
        const levels = Math.max(0, Math.floor(c.h / (dot + gap)));
        if (levels > 0) {
          let height = levels * (dot + gap) - gap;
          if (base - height < 4) height = base - 4;
          
          const x = Math.round(c.x) + dot / 2;
          ctx.moveTo(x, base);
          ctx.lineTo(x, base - height);
        }
      }
      ctx.lineWidth = dot;
      ctx.lineCap = 'butt';
      ctx.setLineDash([dot, gap]);
      ctx.strokeStyle = globalGrad;
      ctx.stroke();

      // 2. Render intro ignition sparks (only during the first few seconds)
      if (introActive) {
        for (let i = 0; i < cols.length; i++) {
          const c = cols[i];
          if (c.ignitedAt) {
            const sinceIgnite = now - c.ignitedAt;
            const spark = Math.max(0, 1 - sinceIgnite / 350);
            if (spark > 0) {
              const levels = Math.max(0, Math.floor(c.h / (dot + gap)));
              if (levels > 0) {
                let height = levels * (dot + gap) - gap;
                if (base - height < 4) height = base - 4;
                
                const x = Math.round(c.x) + dot / 2;
                ctx.beginPath();
                ctx.moveTo(x, base);
                ctx.lineTo(x, base - height);
                ctx.strokeStyle = `rgba(255, 255, 255, ${spark})`;
                ctx.stroke();
              }
            }
          }
        }
      }

      // Render shockwave pulse rings
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.r += 7 + agitation * 8;
        p.a *= 0.965;
        if (p.a < 0.025) {
          pulses.splice(i, 1);
          continue;
        }

        ctx.strokeStyle = `rgba(255, 60, 60, ${p.a * 0.25})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(p.x, base, p.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Idle decay
      mouse.energy *= idle ? 0.9 : 0.94;
      mouse.speed *= 0.78;

      animId = requestAnimationFrame(renderFrame);
    };

    animId = requestAnimationFrame(renderFrame);

    return () => {
      if (animId) cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, []);

  return (
    <div className="relative w-full h-full select-none pointer-events-auto">
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
      />
    </div>
  );
};
