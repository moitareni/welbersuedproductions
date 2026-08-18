import React, { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Preload, Environment } from '@react-three/drei';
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
        camera={{ position: [0, 0, 5.2], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          {/* Restrained Studio Lighting */}
          <ambientLight intensity={0.65} />
          <directionalLight position={[4, 8, 5]} intensity={1.2} color="#ffffff" />
          <directionalLight position={[-6, 2, -2]} intensity={0.8} color="#FF0000" />
          <pointLight position={[0, 2, 2]} intensity={1.5} color="#FF2222" distance={8} />
          <pointLight position={[-2, -1, 3]} intensity={0.9} color="#ffffff" distance={6} />

          <StudioModel scrollProgressRef={scrollProgressRef} />
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
};
