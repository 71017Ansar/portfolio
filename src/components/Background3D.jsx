import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Sphere, Stars } from '@react-three/drei';

function AnimatedShapes() {
  const groupRef = useRef();

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.05;
      groupRef.current.rotation.x += delta * 0.02;
    }
  });

  return (
    <group ref={groupRef}>
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      {Array.from({ length: 30 }).map((_, i) => (
        <Float key={i} speed={1.5} rotationIntensity={2} floatIntensity={3}>
          <Sphere 
            args={[Math.random() * 0.4 + 0.1, 32, 32]} 
            position={[
              (Math.random() - 0.5) * 20, 
              (Math.random() - 0.5) * 20, 
              (Math.random() - 0.5) * 10 - 5
            ]}
          >
            <meshStandardMaterial 
              color={Math.random() > 0.5 ? '#6366f1' : '#a855f7'} 
              roughness={0.2} 
              metalness={0.8}
              transparent
              opacity={0.6}
            />
          </Sphere>
        </Float>
      ))}
    </group>
  );
}

export default function Background3D() {
  return (
    <div className="fixed inset-0 z-0 h-screen w-full pointer-events-none bg-[#050510]">
      <Canvas camera={{ position: [0, 0, 10] }}>
        <Environment preset="city" />
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} color="#6366f1" />
        <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#a855f7" />
        <AnimatedShapes />
      </Canvas>
    </div>
  );
}
