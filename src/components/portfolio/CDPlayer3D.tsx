import React, { useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { useGLTF, Environment, PresentationControls, ContactShadows, Center } from '@react-three/drei';
import { useAudio } from '../../context/AudioContext';
import { CDCaseAnimator } from './CDCaseAnimator';

const Model: React.FC<{
  isPlaying: boolean;
  coverUrl: string;
  onTransitionEnd: () => void;
  onAnimatorReady?: (animator: CDCaseAnimator) => void;
}> = ({ isPlaying, coverUrl, onTransitionEnd, onAnimatorReady }) => {
  const gltf = useGLTF('/assets/cd-3d/scene.gltf');
  const animatorRef = useRef<CDCaseAnimator | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const previousCoverRef = useRef<string>(coverUrl);

  // Initialize Animator
  useEffect(() => {
    if (!gltf.scene) return;
    
    // Create animator with spin on X (the normal of the CD disc in this model)
    const animator = new CDCaseAnimator(gltf.scene, {
      spinAxis: 'x',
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
  }, [coverUrl, isPlaying, onTransitionEnd]);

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
useGLTF.preload('/assets/cd-3d/scene.gltf');

export const CDPlayer3D: React.FC = () => {
  const { isPlaying, currentTrack } = useAudio();
  
  return (
    <div className="w-full h-full cursor-grab active:cursor-grabbing">
      <Canvas
        camera={{ position: [0, 0, 4.5], fov: 45 }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={1.2} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        
        <PresentationControls 
          global 
          snap={true} 
          rotation={[0, 0, 0]} 
          polar={[-Math.PI / 6, Math.PI / 6]} 
          azimuth={[-Math.PI / 4, Math.PI / 4]}
        >
          <Model 
            isPlaying={isPlaying} 
            coverUrl={currentTrack.coverUrl} 
            onTransitionEnd={() => {}} 
          />
        </PresentationControls>

        <Environment preset="studio" />
        
        <ContactShadows 
          position={[0, -1.4, 0]} 
          opacity={0.4} 
          scale={10} 
          blur={2.5} 
          far={4} 
        />
      </Canvas>
    </div>
  );
};
