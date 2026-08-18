import React, { useRef, useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// =========================================================================
// 🎛️ CONFIGURAÇÃO DO MODELO 3D — AJUSTE OS VALORES AQUI
// =========================================================================
export const STUDIO_3D_CONFIG = {
  // Estado Inicial (Depoimentos - Início do scroll)
  initial: {
    position: [-1.7, -0.15, 0] as [number, number, number], // [X, Y, Z]
    rotation: [0, 20.1, 0] as [number, number, number],    // [rotX, rotY, rotZ]
    scale: 0.7,
  },

  // Estado Final (Conclusão - Fim do scroll)
  final: {
    position: [-3, .5, 0] as [number, number, number], // [X, Y, Z]
    rotation: [0, 20.8, 0] as [number, number, number],       // [rotX, rotY, rotZ]
    scale: 3.5,
  },

  // Ajustes para Mobile (Telas pequenas)
  mobile: {
    initial: {
      position: [0, -0.15, 0] as [number, number, number], // [X, Y, Z]
      scale: 0.75,
    },
    final: {
      position: [0, .5, 0] as [number, number, number], // [X, Y, Z]
      scale: 0.95,
    },
  },
};

interface StudioModelProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

// Preload the GLTF model
useGLTF.preload('/assets/3d-model/scene.gltf');

export const StudioModel: React.FC<StudioModelProps> = ({ scrollProgressRef }) => {
  const groupRef = useRef<THREE.Group | null>(null);
  const { scene } = useGLTF('/assets/3d-model/scene.gltf');

  // Center and normalize the GLTF model to fit nicely in 3D scene units
  const normalizedModel = useMemo(() => {
    const cloned = scene.clone(true);

    // Compute bounding box of entire model
    const box = new THREE.Box3().setFromObject(cloned);
    const center = new THREE.Vector3();
    box.getCenter(center);

    const size = new THREE.Vector3();
    box.getSize(size);

    // Center model at local (0, 0, 0)
    cloned.position.x = -center.x;
    cloned.position.y = -center.y;
    cloned.position.z = -center.z;

    // Normalize size so maximum dimension is ~3.8 units
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const normScale = 3.8 / maxDim;

    const wrapper = new THREE.Group();
    wrapper.scale.set(normScale, normScale, normScale);
    wrapper.add(cloned);

    return wrapper;
  }, [scene]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const p = Math.min(Math.max(scrollProgressRef.current || 0, 0), 1);
    const t = state.clock.getElapsedTime();

    // Subtle floating micro-motion
    const floatY = Math.sin(t * 1.2) * 0.04;
    const floatRotY = Math.cos(t * 0.8) * 0.02;

    // Responsive aspect ratio check
    const isMobile = state.viewport.width < 5.5;

    // Pegar posições e escalas (desktop ou mobile)
    const startPos = isMobile ? STUDIO_3D_CONFIG.mobile.initial.position : STUDIO_3D_CONFIG.initial.position;
    const endPos = isMobile ? STUDIO_3D_CONFIG.mobile.final.position : STUDIO_3D_CONFIG.final.position;

    const startScale = isMobile ? STUDIO_3D_CONFIG.mobile.initial.scale : STUDIO_3D_CONFIG.initial.scale;
    const endScale = isMobile ? STUDIO_3D_CONFIG.mobile.final.scale : STUDIO_3D_CONFIG.final.scale;

    const startRot = STUDIO_3D_CONFIG.initial.rotation;
    const endRot = STUDIO_3D_CONFIG.final.rotation;

    // Interpolação de Posição
    const posX = THREE.MathUtils.lerp(startPos[0], endPos[0], p);
    const posY = THREE.MathUtils.lerp(startPos[1], endPos[1], p) + floatY;
    const posZ = THREE.MathUtils.lerp(startPos[2], endPos[2], p);

    // Interpolação de Rotação
    const rotX = THREE.MathUtils.lerp(startRot[0], endRot[0], p);
    const rotY = THREE.MathUtils.lerp(startRot[1], endRot[1], p) + floatRotY;
    const rotZ = THREE.MathUtils.lerp(startRot[2], endRot[2], p);

    // Interpolação de Escala
    const scale = THREE.MathUtils.lerp(startScale, endScale, p);

    // Aplicar transformações no modelo
    groupRef.current.position.set(posX, posY, posZ);
    groupRef.current.rotation.set(rotX, rotY, rotZ);
    groupRef.current.scale.set(scale, scale, scale);
  });

  return (
    <group ref={groupRef} dispose={null}>
      <primitive object={normalizedModel} />
    </group>
  );
};
