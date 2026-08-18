import React, { useEffect, useRef } from 'react';
import { useAudio } from '../../context/AudioContext';

export const AudioVisualizer: React.FC = () => {
  const { analyserNode, isPlaying } = useAudio();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const S = 2;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const W = 160 * S;
    const H = 36 * S;
    const DPR = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = W * DPR;
    canvas.height = H * DPR;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

    const numBars = 14;
    const barWidth = 6 * S;
    const barGap = 5 * S;
    const dotSize = 2.5 * S;
    const dotGap = 2 * S;

    const currentHeights = new Float32Array(numBars);
    const targetHeights = new Float32Array(numBars);
    const freqData = new Uint8Array(64);

    let time = 0;

    const render = () => {
      time += 0.04;
      ctx.clearRect(0, 0, W, H);

      if (analyserNode && isPlaying) {
        analyserNode.getByteFrequencyData(freqData);
        for (let i = 0; i < numBars; i++) {
          // Sample across bass, mid, high frequencies
          const freqIndex = Math.min(Math.floor((i / numBars) * 28), freqData.length - 1);
          const rawVal = freqData[freqIndex] / 255;
          targetHeights[i] = rawVal * (H - 4);
        }
      } else {
        // Subtle resting idle breathing
        for (let i = 0; i < numBars; i++) {
          targetHeights[i] = (Math.sin(time + i * 0.4) * 0.5 + 0.5) * 6 + 2;
        }
      }

      // Smooth interpolation & drawing
      for (let i = 0; i < numBars; i++) {
        currentHeights[i] += (targetHeights[i] - currentHeights[i]) * 0.22;
        const x = i * (barWidth + barGap);
        const height = Math.max(2, currentHeights[i]);
        const numDots = Math.floor(height / (dotSize + dotGap));

        for (let d = 0; d < numDots; d++) {
          const y = H - d * (dotSize + dotGap) - dotSize;
          const ratio = d / Math.max(1, numDots);

          // Red spectrum gradient
          const alpha = 0.5 + ratio * 0.5;
          const g = Math.round(40 * ratio);
          const b = g;

          ctx.fillStyle = `rgba(255, ${g}, ${b}, ${alpha})`;
          ctx.fillRect(x, y, dotSize, dotSize);
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [analyserNode, isPlaying]);

  return (
    <div className="inline-flex items-center">
      <canvas
        ref={canvasRef}
        style={{ width: `${160 * S}px`, height: `${36 * S}px` }}
        className="block"
      />
    </div>
  );
};
