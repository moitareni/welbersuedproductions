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
    position: [-1.8, -0.2, -1] as [number, number, number], // [X, Y, Z]
    rotation: [0, 1.2, 0] as [number, number, number],     // [rotX, rotY, rotZ] ~45deg
    scale: 0.88,
  },

  // Estado Final (Conclusão - Fim do scroll)
  final: {
    position: [-0.8, -0.05, 3.8] as [number, number, number], // [X, Y, Z]
    rotation: [0.1, 1.9, 0] as [number, number, number],      // [rotX, rotY, rotZ]
    scale: 1.05,
  },

  // Ajustes para Mobile (Telas pequenas)
  mobile: {
    initial: {
      position: [0, -0.18, 0] as [number, number, number], // [X, Y, Z]
      scale: 0.72,
    },
    final: {
      position: [0, 0.1, 0] as [number, number, number], // [X, Y, Z]
      scale: 0.88,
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
    spot.distance = 7.0;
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

    // Enhance materials & configure shadow casting
    cloned.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        if (!mesh.material) return;

        // Clone material instance so individual mesh modifications don't leak
        const originalMat = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
        const mat = (originalMat as THREE.MeshStandardMaterial).clone();
        mesh.material = mat;

        // Default shadows
        mesh.castShadow = true;
        mesh.receiveShadow = true;

        const meshName = mesh.name || '';
        const matName = mat.name || '';

        // 1. Floor (Material.024 / Plane.001_Material.024)
        if (meshName.includes('Plane.001_Material.024') || (matName.includes('Material.024') && !meshName.includes('Cylinder'))) {
          mesh.castShadow = false;
          mesh.receiveShadow = true;
          mat.color = new THREE.Color('#131115');
          mat.roughness = 0.58;
          mat.metalness = 0.12;
        }

        // 2. Walls (Material.023 / Plane.001_Material.023)
        else if (meshName.includes('Plane.001_Material.023') || matName.includes('Material.023')) {
          mesh.castShadow = false;
          mesh.receiveShadow = true;
          mat.color = new THREE.Color('#500911');
          mat.roughness = 0.92;
          mat.metalness = 0.04;
        }

        // 3. Synthwave Dual Monitor Screens ONLY (monitor_Material.017_0 & monitor.001_Material.004_0)
        else if (
          meshName.includes('monitor_Material.017') ||
          meshName.includes('monitor.001_Material.004')
        ) {
          mesh.castShadow = false;
          mesh.receiveShadow = false;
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
        }

        // 4. Amp Cabinet Speaker Cloth / Cover (cover_Material.004_0, cabinet_Material.002_0)
        else if (
          meshName.includes('cover_Material.004') ||
          meshName.includes('cabinet_Material.002')
        ) {
          mat.color = new THREE.Color('#222228');
          mat.roughness = 0.88;
          mat.metalness = 0.05;
          mat.emissive = new THREE.Color('#000000');
          mat.emissiveIntensity = 0;
          mat.map = null;
        }

        // 5. Speaker Cabinet 4 Cones (Plane.002_Material.002_0)
        else if (meshName.includes('Plane.002_Material.002')) {
          mat.color = new THREE.Color('#141418');
          mat.roughness = 0.92;
          mat.metalness = 0.08;
        }

        // 6. Speaker Cabinet Silver Piping / Border (Plane.002_Material.001_0)
        else if (meshName.includes('Plane.002_Material.001')) {
          mat.color = new THREE.Color('#dcdde2');
          mat.roughness = 0.4;
          mat.metalness = 0.6;
        }

        // 7. Speaker Cabinet Black Tolex Body (cabinet_Material.001_0)
        else if (meshName.includes('cabinet_Material.001')) {
          mat.color = new THREE.Color('#101013');
          mat.roughness = 0.82;
          mat.metalness = 0.2;
        }

        // 8. Amp Head Gold Faceplate & Knobs (lamp head_Material.006_0 / lamp head.xxx)
        else if (meshName.includes('lamp head') && matName.includes('Material.006')) {
          mat.color = new THREE.Color('#cfa352');
          mat.roughness = 0.45;
          mat.metalness = 0.35;
        }

        // 9. Amp Head Red Lights / Tubes (Cylinder.007_Material.012_0)
        else if (meshName.includes('Cylinder.007_Material.012') || matName.includes('Material.012')) {
          mat.emissive = new THREE.Color('#ff4400');
          mat.emissiveIntensity = 3.5;
        }

        // 10. Amp Head Outer Tolex Shell (lamp head_Material.001_0)
        else if (meshName.includes('lamp head_Material.001')) {
          mat.color = new THREE.Color('#121215');
          mat.roughness = 0.8;
          mat.metalness = 0.2;
        }

        // 11. Red Flying V Guitar Body (gitar_Material.014_0)
        else if (meshName.includes('gitar_Material.014')) {
          mat.color = new THREE.Color('#940b15');
          mat.roughness = 0.32;
          mat.metalness = 0.25;
        }

        // 12. Guitar White Pickguard (gitar white_Material_0)
        else if (meshName.includes('gitar white')) {
          mat.color = new THREE.Color('#e0ded6');
          mat.roughness = 0.4;
          mat.metalness = 0.1;
        }

        // 13. Stands (Microphone Stand, Guitar Stand, Monitor Stands)
        else if (
          meshName.includes('stoika') ||
          meshName.includes('stoik') ||
          meshName.includes('micro')
        ) {
          if (meshName.includes('micro_head') || meshName.includes('micro_md')) {
            mat.color = new THREE.Color('#b8bcc4');
            mat.roughness = 0.25;
            mat.metalness = 0.85;
          } else {
            mat.color = new THREE.Color('#18181c');
            mat.roughness = 0.65;
            mat.metalness = 0.4;
          }
        }

        // 14. Studio Desk (stol_Material.003_0, stol_zh)
        else if (meshName.includes('stol')) {
          mat.color = new THREE.Color('#1c1d23');
          mat.roughness = 0.78;
          mat.metalness = 0.18;
        }

        // 15. MIDI Keyboard / Piano (pianino)
        else if (meshName.includes('pianino')) {
          if (meshName.includes('klavisha_Material.005')) {
            mat.color = new THREE.Color('#dedee4');
            mat.roughness = 0.4;
            mat.metalness = 0.1;
          } else if (meshName.includes('klavishi.ch')) {
            mat.color = new THREE.Color('#101013');
            mat.roughness = 0.5;
            mat.metalness = 0.2;
          } else {
            mat.color = new THREE.Color('#16161a');
            mat.roughness = 0.75;
            mat.metalness = 0.2;
          }
        }

        // 16. Audio Mixer & Gear (micsher)
        else if (meshName.includes('micsher')) {
          mat.color = new THREE.Color('#18191e');
          mat.roughness = 0.7;
          mat.metalness = 0.3;
        }

        // 17. Books (book, book2, etc.)
        else if (meshName.includes('book')) {
          if (matName.includes('Material.011')) {
            mat.color = new THREE.Color('#1e3a5f'); // deep navy book
          } else if (matName.includes('Material.008')) {
            mat.color = new THREE.Color('#1b4332'); // forest green book
          } else if (matName.includes('Material.013')) {
            mat.color = new THREE.Color('#d4a373'); // warm beige pages
          }
          mat.roughness = 0.85;
        }

        // 18. Default fallback for other meshes
        else {
          mat.roughness = 0.75;
        }

        mat.needsUpdate = true;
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

    const startRot = STUDIO_3D_CONFIG.initial.rotation;
    const endRot = STUDIO_3D_CONFIG.final.rotation;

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
        distance={2.6}
        decay={2}
      />

      {/* Warm Fill on Amp Face & Vintage Panel */}
      <pointLight
        position={[0.68, 0.38, 0.38]}
        color="#ff8818"
        intensity={4.2}
        distance={2.4}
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
        distance={3.0}
        decay={2}
      />

      {/* Vibrant Magenta / Neon Purple Keyboard & Mousepad Spill */}
      <pointLight
        position={[-0.55, -0.22, 0.42]}
        color="#d946ef"
        intensity={6}
        distance={2.5}
        decay={2}
      />

      {/* Soft Cyan/Purple Floor Spill on Left Floor */}
      <pointLight
        position={[-1.0, -0.65, 0.65]}
        color="#38bdf8"
        intensity={3.2}
        distance={3.4}
        decay={2}
      />

      {/* Ambient Blue Fill around PC Tower */}
      <pointLight
        position={[-1.15, -0.1, 0.2]}
        color="#818cf8"
        intensity={2.4}
        distance={2.4}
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
