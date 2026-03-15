import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const MOUSE_FACTOR = 0.12;
const LERP = 0.06;

/* Mesma faixa do gradiente da landing (App.css) para continuidade visual */
const BACKGROUND_COLOR = '#06080b';

function DistantStars() {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 1200;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i += 3) {
      const r = 2 + Math.random() * 2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i] = r * Math.sin(phi) * Math.cos(theta);
      pos[i + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i + 2] = r * Math.cos(phi);
    }
    return pos;
  }, []);

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.018}
        color="#ffffff"
        sizeAttenuation
        transparent
        opacity={0.7}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

interface PartnersSceneProps {
  mouseX?: number;
  mouseY?: number;
}

export default function PartnersScene({ mouseX = 0, mouseY = 0 }: PartnersSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const currentRotation = useRef({ x: 0, y: 0 });

  useFrame(() => {
    if (!groupRef.current) return;
    const targetX = mouseY * MOUSE_FACTOR;
    const targetY = mouseX * MOUSE_FACTOR;
    currentRotation.current.x += (targetX - currentRotation.current.x) * LERP;
    currentRotation.current.y += (targetY - currentRotation.current.y) * LERP;
    groupRef.current.rotation.x = currentRotation.current.x;
    groupRef.current.rotation.y = currentRotation.current.y;
  });

  return (
    <>
      <color attach="background" args={[BACKGROUND_COLOR]} />
      <group ref={groupRef}>
        <DistantStars />
      </group>
    </>
  );
}
