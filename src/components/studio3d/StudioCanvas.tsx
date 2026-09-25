import React, { Suspense, useState, useEffect } from 'react';
import { Preload, View, PerspectiveCamera } from '@react-three/drei';
import { StudioFallback } from './StudioFallback';
import { StudioModel } from './StudioModel';

interface StudioCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
  isVisible?: boolean;
}

function hasWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
  } catch {
    return false;
  }
}

export const StudioCanvas: React.FC<StudioCanvasProps> = ({ scrollProgressRef, isVisible = true }) => {
  const [supported, setSupported] = useState<boolean | null>(null);

  useEffect(() => {
    setSupported(hasWebGLSupport());
  }, []);

  if (supported === false) {
    return <StudioFallback />;
  }

  return (
    <div className="w-full h-full relative pointer-events-none">
      <View className="w-full h-full">
        <PerspectiveCamera makeDefault position={[0, 0, 5.2]} fov={40} />
        <Suspense fallback={null}>
          <StudioModel scrollProgressRef={scrollProgressRef} isVisible={isVisible} />
          <Preload all />
        </Suspense>
      </View>
    </div>
  );
};
