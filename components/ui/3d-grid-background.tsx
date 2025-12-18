"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Group } from "three";

function Grid3D() {
  const gridRef = useRef<Group>(null);

  useFrame(({ clock }) => {
    if (gridRef.current) {
      gridRef.current.rotation.y = clock.getElapsedTime() * 0.02;
    }
  });

  return (
    <group ref={gridRef}>
      {/* Main grid plane - subtle and clean */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3, 0]}>
        <planeGeometry args={[100, 100, 30, 30]} />
        <meshBasicMaterial
          color="#1a1a1a"
          wireframe
          transparent
          opacity={0.15}
        />
      </mesh>

      {/* Subtle accent lines */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.9, 0]}>
        <planeGeometry args={[100, 100, 10, 10]} />
        <meshBasicMaterial
          color="#3b82f6"
          wireframe
          transparent
          opacity={0.08}
        />
      </mesh>
    </group>
  );
}

export function Grid3DBackground() {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      <Canvas
        camera={{ position: [0, 8, 15], fov: 50 }}
        style={{ background: "transparent" }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={0.4} color="#3b82f6" />
        <pointLight position={[-10, 5, -10]} intensity={0.2} color="#8b5cf6" />
        <Grid3D />
      </Canvas>
      
      {/* Clean black overlay */}
      <div className="absolute inset-0 bg-black" />
    </div>
  );
}

