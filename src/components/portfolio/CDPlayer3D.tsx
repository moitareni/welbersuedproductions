import React, { useEffect, useRef, useState } from 'react';
import { useGLTF, Environment, Center, View, PerspectiveCamera } from '@react-three/drei';
import { useAudio } from '../../context/AudioContext';
import { CDCaseAnimator } from './CDCaseAnimator';

const Model: React.FC<{
  isPlaying: boolean;
  coverUrl: string;
  onTransitionStart?: () => void;
  onTransitionEnd: () => void;
  onAnimatorReady?: (animator: CDCaseAnimator) => void;
}> = ({ isPlaying, coverUrl, onTransitionStart, onTransitionEnd, onAnimatorReady }) => {
  const gltf = useGLTF('/assets/cd-3d/scene-draco.gltf');
  const animatorRef = useRef<CDCaseAnimator | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const previousCoverRef = useRef<string>(coverUrl);

  // Initialize Animator
  useEffect(() => {
    if (!gltf.scene) return;
    
    // Create animator with spin on Z (the normal of the CD disc in this model)
    const animator = new CDCaseAnimator(gltf.scene, {
      spinAxis: 'z',
    });
    
    animatorRef.current = animator;
    if (onAnimatorReady) onAnimatorReady(animator);

    // Initial cover setup
    if (coverUrl) {
      animator.setInitialCover(coverUrl);
    }

    return () => {
      animator.dispose();
      animatorRef.current = null;
    };
  }, [gltf.scene]);

  // Handle Play/Pause
  useEffect(() => {
    const animator = animatorRef.current;
    if (!animator || isTransitioning) return;

    if (isPlaying) {
      animator.playSpin();
    } else {
      animator.pauseSpin();
    }
  }, [isPlaying, isTransitioning]);

  // Handle Cover Change (Next/Prev / Track Selection)
  useEffect(() => {
    const animator = animatorRef.current;
    if (!animator || coverUrl === previousCoverRef.current) return;

    const performTransition = async () => {
      setIsTransitioning(true);
      if (onTransitionStart) onTransitionStart();
      previousCoverRef.current = coverUrl;
      
      await animator.transitionToNext(coverUrl);
      
      setIsTransitioning(false);
      onTransitionEnd();
      
      // If audio is playing, resume disc spin
      if (isPlaying) {
        animator.playSpin();
      }
    };

    performTransition();
  }, [coverUrl, isPlaying, onTransitionEnd, onTransitionStart]);

  return (
    <Center>
      <primitive 
        object={gltf.scene} 
        scale={1} 
        rotation={[0, -Math.PI * (65 / 180), 0]} 
      />
    </Center>
  );
};

// Preload the 3D model
useGLTF.preload('/assets/cd-3d/scene-draco.gltf');

export const CDPlayer3D: React.FC<{
  onTransitionStart?: () => void;
  onTransitionEnd?: () => void;
}> = ({ onTransitionStart, onTransitionEnd }) => {
  const { isPlaying, currentTrack } = useAudio();
  
  return (
    <div className="w-full h-full">
      <View className="w-full h-full">
        <PerspectiveCamera makeDefault position={[0, 0, 4.5]} fov={45} />
        <ambientLight intensity={1.2} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        
        <Model 
          isPlaying={isPlaying} 
          coverUrl={currentTrack.coverUrl} 
          onTransitionStart={onTransitionStart}
          onTransitionEnd={() => {
            if (onTransitionEnd) onTransitionEnd();
          }} 
        />

        <Environment preset="studio" />
        
      </View>
    </div>
  );
};
