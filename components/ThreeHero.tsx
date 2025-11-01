"use client";

import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Environment } from '@react-three/drei';
import * as THREE from 'three';
import { useRef } from 'react';

function SpinningKnot() {
  const meshRef = useRef<THREE.Mesh>(null!);
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(t / 2) / 2 + 0.4;
      meshRef.current.rotation.y = t / 2;
    }
  });

  return (
    <mesh ref={meshRef} castShadow receiveShadow>
      <torusKnotGeometry args={[1.1, 0.38, 220, 32]} />
      <meshStandardMaterial
        color={new THREE.Color('#7c5cff')}
        roughness={0.25}
        metalness={0.6}
      />
    </mesh>
  );
}

export default function ThreeHero() {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [3.5, 1.7, 3.5], fov: 42 }}
    >
      <color attach="background" args={["#0e1324"]} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 5, 3]} intensity={1.5} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
      <Float speed={1.4} rotationIntensity={0.2} floatIntensity={0.6}>
        <SpinningKnot />
      </Float>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.5, 0]} receiveShadow>
        <circleGeometry args={[20, 64]} />
        <shadowMaterial opacity={0.25} />
      </mesh>
      <Environment preset="city" />
      <OrbitControls enablePan={false} enableZoom={false} maxPolarAngle={Math.PI / 2.1} />
    </Canvas>
  );
}
