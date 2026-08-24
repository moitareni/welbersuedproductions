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
    position: [-1.8, -0.2, -2] as [number, number, number], // [X, Y, Z]
    rotation: [0, 1.2, 0] as [number, number, number],     // [rotX, rotY, rotZ] ~45deg
    scale: 1,
  },

  // Estado Final (Conclusão - Fim do scroll)
  final: {
    position: [-1, -0.05, 3.8] as [number, number, number], // [X, Y, Z]
    rotation: [0.1, 1.9, 0] as [number, number, number],      // [rotX, rotY, rotZ]
    scale: 2,
  },

  // Ajustes para Mobile (Telas pequenas)
  mobile: {
    initial: {
      position: [0.1, 1, 0] as [number, number, number], // [X, Y, Z]
      rotation: [0.2, 1.2, 0] as [number, number, number],     // [rotX, rotY, rotZ]
      scale: 0.5,
    },
    final: {
      position: [-0.5, 1, 0] as [number, number, number], // [X, Y, Z]
      rotation: [0.150, 1.5, 0] as [number, number, number],      // [rotX, rotY, rotZ]
      scale: 1.05,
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

  // Primary Overhead Warm Spotlight targeting the amp/guitar/mic stage area
  const spotLightObj = useMemo(() => {
    const spot = new THREE.SpotLight('#ffaa38', 36);
    spot.position.set(0.72, 2.25, 0.38);
    spot.target.position.set(0.75, -1.25, 0.18);
    spot.angle = 0.62;
    spot.penumbra = 0.7;
    spot.decay = 1.5;
    spot.castShadow = true;
    spot.shadow.mapSize.set(1024, 1024);
    spot.shadow.bias = -0.00015;
    spot.shadow.radius = 4;
    return spot;
  }, []);

  // Center, normalize and meticulously enhance materials of the GLTF model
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

    // Cache para reutilizar materiais clonados baseados na regra (branch) aplicada.
    // Isso previne que a Three.js compile centenas de shaders redundantes (causando travamentos).
    const materialCache = new Map<string, THREE.Material>();

    // Enhance materials & configure shadow casting
    cloned.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        if (!mesh.material) return;

        const originalMat = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
        const meshName = mesh.name || '';
        const matName = originalMat.name || '';

        // Determinar qual "regra" (branch) será aplicada a este mesh
        let branchId = 18; // Default fallback

        if (meshName.includes('Plane.001_Material.024') || (matName.includes('Material.024') && !meshName.includes('Cylinder'))) {
          branchId = 1;
        } else if (meshName.includes('Plane.001_Material.023') || matName.includes('Material.023')) {
          branchId = 2;
        } else if (meshName.includes('monitor_Material.017') || meshName.includes('monitor.001_Material.004')) {
          branchId = 3;
        } else if (meshName.includes('cover_Material.004') || meshName.includes('cabinet_Material.002')) {
          branchId = 4;
        } else if (meshName.includes('Plane.002_Material.002')) {
          branchId = 5;
        } else if (meshName.includes('Plane.002_Material.001')) {
          branchId = 6;
        } else if (meshName.includes('cabinet_Material.001')) {
          branchId = 7;
        } else if (meshName.includes('lamp head') && matName.includes('Material.006')) {
          branchId = 8;
        } else if (meshName.includes('Cylinder.007_Material.012') || matName.includes('Material.012')) {
          branchId = 9;
        } else if (meshName.includes('lamp head_Material.001')) {
          branchId = 10;
        } else if (meshName.includes('gitar_Material.014')) {
          branchId = 11;
        } else if (meshName.includes('gitar white')) {
          branchId = 12;
        } else if (meshName.includes('stoika') || meshName.includes('stoik') || meshName.includes('micro')) {
          branchId = meshName.includes('micro_head') || meshName.includes('micro_md') ? 131 : 132;
        } else if (meshName.includes('stol')) {
          branchId = 14;
        } else if (meshName.includes('pianino')) {
          if (meshName.includes('klavisha_Material.005')) branchId = 151;
          else if (meshName.includes('klavishi.ch')) branchId = 152;
          else branchId = 153;
        } else if (meshName.includes('micsher')) {
          branchId = 16;
        } else if (meshName.includes('book')) {
          if (matName.includes('Material.011')) branchId = 171;
          else if (matName.includes('Material.008')) branchId = 172;
          else if (matName.includes('Material.013')) branchId = 173;
          else branchId = 174;
        }

        // Aplicar configurações de shadow diretamente no mesh
        mesh.castShadow = true;
        mesh.receiveShadow = true;

        if (branchId === 1 || branchId === 2) {
          mesh.castShadow = false;
        } else if (branchId === 3) {
          mesh.castShadow = false;
          mesh.receiveShadow = false;
        }

        // Checar cache do material
        const cacheKey = `${originalMat.uuid}_${branchId}`;
        let mat = materialCache.get(cacheKey) as THREE.MeshStandardMaterial;

        if (!mat) {
          mat = (originalMat as THREE.MeshStandardMaterial).clone();
          
          if (branchId === 1) {
            mat.color = new THREE.Color('#131115');
            mat.roughness = 0.58;
            mat.metalness = 0.12;
          } else if (branchId === 2) {
            mat.color = new THREE.Color('#500911');
            mat.roughness = 0.92;
            mat.metalness = 0.04;
          } else if (branchId === 3) {
            if (mat.map) {
              mat.emissiveMap = mat.map;
              mat.emissive = new THREE.Color('#ffffff');
              mat.emissiveIntensity = 3.6;
            } else {
              mat.emissive = new THREE.Color('#00e5ff');
              mat.emissiveIntensity = 2.8;
            }
            mat.roughness = 0.15;
            mat.metalness = 0.1;
          } else if (branchId === 4) {
            mat.color = new THREE.Color('#222228');
            mat.roughness = 0.88;
            mat.metalness = 0.05;
            mat.emissive = new THREE.Color('#000000');
            mat.emissiveIntensity = 0;
            mat.map = null;
          } else if (branchId === 5) {
            mat.color = new THREE.Color('#141418');
            mat.roughness = 0.92;
            mat.metalness = 0.08;
          } else if (branchId === 6) {
            mat.color = new THREE.Color('#dcdde2');
            mat.roughness = 0.4;
            mat.metalness = 0.6;
          } else if (branchId === 7) {
            mat.color = new THREE.Color('#101013');
            mat.roughness = 0.82;
            mat.metalness = 0.2;
          } else if (branchId === 8) {
            mat.color = new THREE.Color('#cfa352');
            mat.roughness = 0.45;
            mat.metalness = 0.35;
          } else if (branchId === 9) {
            mat.emissive = new THREE.Color('#ff4400');
            mat.emissiveIntensity = 3.5;
          } else if (branchId === 10) {
            mat.color = new THREE.Color('#121215');
            mat.roughness = 0.8;
            mat.metalness = 0.2;
          } else if (branchId === 11) {
            mat.color = new THREE.Color('#940b15');
            mat.roughness = 0.32;
            mat.metalness = 0.25;
          } else if (branchId === 12) {
            mat.color = new THREE.Color('#e0ded6');
            mat.roughness = 0.4;
            mat.metalness = 0.1;
          } else if (branchId === 131) {
            mat.color = new THREE.Color('#b8bcc4');
            mat.roughness = 0.25;
            mat.metalness = 0.85;
          } else if (branchId === 132) {
            mat.color = new THREE.Color('#18181c');
            mat.roughness = 0.65;
            mat.metalness = 0.4;
          } else if (branchId === 14) {
            mat.color = new THREE.Color('#1c1d23');
            mat.roughness = 0.78;
            mat.metalness = 0.18;
          } else if (branchId === 151) {
            mat.color = new THREE.Color('#dedee4');
            mat.roughness = 0.4;
            mat.metalness = 0.1;
          } else if (branchId === 152) {
            mat.color = new THREE.Color('#101013');
            mat.roughness = 0.5;
            mat.metalness = 0.2;
          } else if (branchId === 153) {
            mat.color = new THREE.Color('#16161a');
            mat.roughness = 0.75;
            mat.metalness = 0.2;
          } else if (branchId === 16) {
            mat.color = new THREE.Color('#18191e');
            mat.roughness = 0.7;
            mat.metalness = 0.3;
          } else if (branchId === 171) {
            mat.color = new THREE.Color('#1e3a5f');
            mat.roughness = 0.85;
          } else if (branchId === 172) {
            mat.color = new THREE.Color('#1b4332');
            mat.roughness = 0.85;
          } else if (branchId === 173) {
            mat.color = new THREE.Color('#d4a373');
            mat.roughness = 0.85;
          } else if (branchId === 174) {
            mat.roughness = 0.85;
          } else {
            mat.roughness = 0.75;
          }

          mat.needsUpdate = true;
          materialCache.set(cacheKey, mat);
        }
        
        mesh.material = mat;
      }
    });

    return wrapper;
  }, [scene]);

  const currentProgress = useRef(0);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    // Valor alvo recebido do ScrollTrigger
    const targetProgress = Math.min(Math.max(scrollProgressRef.current || 0, 0), 1);

    // Amortecimento (damp) extra para deixar o 3D "mais deslizante e fluido"
    // Um valor de lambda menor (ex: 3.5) aumenta a inércia, deixando mais deslizante
    currentProgress.current = THREE.MathUtils.damp(
      currentProgress.current,
      targetProgress,
      3.5,
      delta
    );

    // Easing suave (smoothstep) para desacelerar graciosamente nas pontas
    const p = currentProgress.current;
    const smoothP = p * p * (3 - 2 * p);

    const t = state.clock.getElapsedTime();

    // Micro-movimentos flutuantes aprimorados em todos os eixos para dar mais vida
    const floatY = Math.sin(t * 1.1) * 0.04;
    const floatRotX = Math.sin(t * 0.8) * 0.015;
    const floatRotY = Math.cos(t * 0.9) * 0.025;
    const floatRotZ = Math.sin(t * 1.2) * 0.012;

    // Responsive aspect ratio check
    const isMobile = state.viewport.width < 5.5;

    // Get positions & scales
    const startPos = isMobile ? STUDIO_3D_CONFIG.mobile.initial.position : STUDIO_3D_CONFIG.initial.position;
    const endPos = isMobile ? STUDIO_3D_CONFIG.mobile.final.position : STUDIO_3D_CONFIG.final.position;

    const startScale = isMobile ? STUDIO_3D_CONFIG.mobile.initial.scale : STUDIO_3D_CONFIG.initial.scale;
    const endScale = isMobile ? STUDIO_3D_CONFIG.mobile.final.scale : STUDIO_3D_CONFIG.final.scale;

    const startRot = isMobile ? STUDIO_3D_CONFIG.mobile.initial.rotation : STUDIO_3D_CONFIG.initial.rotation;
    const endRot = isMobile ? STUDIO_3D_CONFIG.mobile.final.rotation : STUDIO_3D_CONFIG.final.rotation;

    // Interpolation using the ultra-smoothed progress
    const posX = THREE.MathUtils.lerp(startPos[0], endPos[0], smoothP);
    const posY = THREE.MathUtils.lerp(startPos[1], endPos[1], smoothP) + floatY;
    const posZ = THREE.MathUtils.lerp(startPos[2], endPos[2], smoothP);

    const rotX = THREE.MathUtils.lerp(startRot[0], endRot[0], smoothP) + floatRotX;
    const rotY = THREE.MathUtils.lerp(startRot[1], endRot[1], smoothP) + floatRotY;
    const rotZ = THREE.MathUtils.lerp(startRot[2], endRot[2], smoothP) + floatRotZ;

    const scale = THREE.MathUtils.lerp(startScale, endScale, smoothP);

    groupRef.current.position.set(posX, posY, posZ);
    groupRef.current.rotation.set(rotX, rotY, rotZ);
    groupRef.current.scale.set(scale, scale, scale);
  });

  return (
    <group ref={groupRef} dispose={null}>
      {/* 3D Model Normalized Geometry */}
      <primitive object={normalizedModel} />

      {/* ========================================================================= */}
      {/* 💡 1. WARM STAGE SPOTLIGHT (Right side: Amp, Guitar, Mic & Floor Pool)    */}
      {/* ========================================================================= */}
      {/* Primary Overhead Spotlight & its target */}
      <primitive object={spotLightObj} />
      <primitive object={spotLightObj.target} />

      {/* Warm Stage Floor Pool Highlight (Creates the distinct golden amber pool) */}
      <pointLight
        position={[0.75, -1.18, 0.22]}
        color="#ff9e3b"
        intensity={8.5}
        decay={2}
      />

      {/* Warm Fill on Amp Face & Vintage Panel */}
      <pointLight
        position={[0.68, 0.38, 0.38]}
        color="#ff8818"
        intensity={4.2}
        decay={2}
      />

      {/* ========================================================================= */}
      {/* 💡 2. COLD SYNTHWAVE EMISSIVE LIGHTS (Left side: Gamer Setup & Spill)    */}
      {/* ========================================================================= */}
      {/* Primary Cyan Glow from Left Monitor */}
      <pointLight
        position={[-0.72, 0.05, 0.38]}
        color="#00f0ff"
        intensity={6.5}
        decay={2}
      />

      {/* Vibrant Magenta / Neon Purple Keyboard & Mousepad Spill */}
      <pointLight
        position={[-0.55, -0.22, 0.42]}
        color="#d946ef"
        intensity={6}
        decay={2}
      />

      {/* Soft Cyan/Purple Floor Spill on Left Floor */}
      <pointLight
        position={[-1.0, -0.65, 0.65]}
        color="#38bdf8"
        intensity={3.2}
        decay={2}
      />

      {/* Ambient Blue Fill around PC Tower */}
      <pointLight
        position={[-1.15, -0.1, 0.2]}
        color="#818cf8"
        intensity={2.4}
        decay={2}
      />

      {/* ========================================================================= */}
      {/* 💡 3. AMBIENT & RED WALLS FILL LIGHT                                     */}
      {/* ========================================================================= */}
      {/* Hemispheric Light: Deep dark crimson top to dark floor ground */}
      <hemisphereLight
        args={['#460910', '#09080c', 0.72]}
      />

      {/* Subdued Global Ambient Light to preserve high drama shadows */}
      <ambientLight
        color="#ffffff"
        intensity={0.16}
      />

      {/* Soft Rim Light on Top of Red Acoustic Walls */}
      <directionalLight
        position={[0, 3.4, -1.6]}
        color="#700d19"
        intensity={1.15}
      />
    </group>
  );
};
