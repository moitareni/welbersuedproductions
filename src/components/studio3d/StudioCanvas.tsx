import React, { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Preload } from '@react-three/drei';
import * as THREE from 'three';
import { StudioModel } from './StudioModel';
import { StudioFallback } from './StudioFallback';

interface StudioCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

function hasWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
  } catch {
    return false;
  }
}

export const StudioCanvas: React.FC<StudioCanvasProps> = ({ scrollProgressRef }) => {
  const [supported, setSupported] = useState<boolean | null>(null);

  useEffect(() => {
    setSupported(hasWebGLSupport());
  }, []);

  if (supported === false) {
    return <StudioFallback />;
  }

  return (
    <div className="w-full h-full relative pointer-events-none">
      <Canvas
        dpr={[1, 2]}
        shadows
        camera={{ position: [0, 0, 5.2], fov: 40 }}
        gl={{
          antialias: true,
          alpha: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.15,
        }}
      >
        <Suspense fallback={null}>
          <StudioModel scrollProgressRef={scrollProgressRef} />
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
};
