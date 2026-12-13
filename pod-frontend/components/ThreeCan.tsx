"use client";

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, MeshDistortMaterial, Float, MeshWobbleMaterial, Cylinder, Environment } from '@react-three/drei';
import * as THREE from 'three';

function CanModel() {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
      meshRef.current.position.y = Math.sin(state.clock.getElapsedTime()) * 0.2;
    }
  });

  return (
    <group ref={meshRef}>
      {/* Main Can Body */}
      <Cylinder args={[1, 1, 3, 32]} castShadow receiveShadow>
        <meshStandardMaterial 
          color="#00F0FF" 
          metalness={0.9} 
          roughness={0.1} 
          emissive="#00F0FF"
          emissiveIntensity={0.2}
        />
      </Cylinder>
      
      {/* Top Rim */}
      <Cylinder args={[1.05, 1.05, 0.1, 32]} position={[0, 1.5, 0]}>
        <meshStandardMaterial color="#ffffff" metalness={1} roughness={0} />
      </Cylinder>

      {/* Bottom Rim */}
      <Cylinder args={[1.05, 1.05, 0.1, 32]} position={[0, -1.5, 0]}>
        <meshStandardMaterial color="#ffffff" metalness={1} roughness={0} />
      </Cylinder>
    </group>
  );
}

export default function ThreeCan() {
  return (
    <div className="w-full h-[600px] relative">
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 8]} />
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        
        <Float speed={2} rotationIntensity={1} floatIntensity={1}>
          <CanModel />
        </Float>

        <Environment preset="city" />
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
      
      {/* Overlay Glow */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-deep-vault via-transparent to-transparent opacity-50" />
    </div>
  );
}
