import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface HeroPlanetProps {
  textureUrl: string;
  mouseX?: number;
  mouseY?: number;
}

function PlanetSphere({ textureUrl }: { textureUrl: string; mouseX?: number; mouseY?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const textureRef = useRef<THREE.Texture | null>(null);

  if (!textureRef.current) {
    const texture = new THREE.TextureLoader().load(textureUrl);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    textureRef.current = texture;
  }

  useFrame(() => {
    if (meshRef.current) {
      // Rotacao continua no eixo Y — planeta girando como a Terra
      // A faixa de luz (horizonte/atmosfera) permanece fixa enquanto a superficie gira
      meshRef.current.rotation.y += 0.005;
    }
  });

  return (
    <mesh ref={meshRef} rotation={[0, -Math.PI / 2, 0]}>
      <sphereGeometry args={[1, 40, 40]} />
      <meshBasicMaterial
        map={textureRef.current}
        side={THREE.FrontSide}
        transparent={true}
        opacity={1}
      />
    </mesh>
  );
}

export default function HeroPlanet({ textureUrl, mouseX, mouseY }: HeroPlanetProps) {
  return (
    <>
      <color attach="background" args={['#000000']} />
      <ambientLight intensity={0.8} />
      <PlanetSphere textureUrl={textureUrl} mouseX={mouseX} mouseY={mouseY} />
    </>
  );
}
