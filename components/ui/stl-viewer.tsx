"use client";

import React, { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { STLLoader } from "three/examples/jsm/loaders/STLLoader.js";

function RotatingSpotlight({ target }: { target: React.RefObject<THREE.Mesh> }) {
  const spotlightRef = useRef<THREE.SpotLight>(null);
  
  useFrame((state) => {
    if (spotlightRef.current && target.current) {
      const time = state.clock.elapsedTime;
      const radius = 6;
      const height = 5;
      
      // Rotate spotlight around the model
      spotlightRef.current.position.x = Math.cos(time * 0.3) * radius;
      spotlightRef.current.position.z = Math.sin(time * 0.3) * radius;
      spotlightRef.current.position.y = height;
      
      // Make spotlight look at the model
      spotlightRef.current.target.position.set(0, 0, 0);
      spotlightRef.current.target.updateMatrixWorld();
    }
  });

  return (
    <spotLight
      ref={spotlightRef}
      angle={0.5}
      penumbra={0.4}
      intensity={5}
      castShadow
      color="#ffffff"
    />
  );
}

function STLViewer({ url }: { url: string }) {
  const modelRef = useRef<THREE.Mesh>(null);
  
  return (
    <div className="w-full h-full relative">
      <Canvas
        camera={{ position: [0, 0, 3], fov: 50 }}
        style={{ background: "transparent" }}
        gl={{ alpha: true, antialias: true, preserveDrawingBuffer: false }}
      >
        <Suspense fallback={null}>
          <directionalLight position={[5, 10, 5]} intensity={3} color="#ffffff" />
          <directionalLight position={[-5, 10, -5]} intensity={2} color="#ffffff" />
          <directionalLight position={[0, 10, 0]} intensity={2.5} color="#ffffff" />
          <RotatingSpotlight target={modelRef} />
          <spotLight
            position={[0, 8, 0]}
            angle={0.6}
            penumbra={0.5}
            intensity={4}
            castShadow
            color="#ffffff"
          />
          <STLModel url={url} ref={modelRef} />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.5}
            enableDamping
            dampingFactor={0.05}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}

const STLModel = React.forwardRef<THREE.Mesh, { url: string }>(({ url }, ref) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Sync the forwarded ref with the internal ref
  React.useImperativeHandle(ref, () => meshRef.current!);
  const [geometry, setGeometry] = React.useState<THREE.BufferGeometry | null>(
    null
  );
  const [scale, setScale] = React.useState(1);

  React.useEffect(() => {
    const loader = new STLLoader();
    loader.load(
      url,
      (loadedGeometry) => {
        // Compute bounding box first
        loadedGeometry.computeBoundingBox();
        const box = loadedGeometry.boundingBox;
        
        if (box) {
          // Center the geometry
          const center = box.getCenter(new THREE.Vector3());
          loadedGeometry.translate(-center.x, -center.y, -center.z);
          
          // Calculate scale to fit
          const size = box.getSize(new THREE.Vector3());
          const maxDim = Math.max(size.x, size.y, size.z);
          const normalizedScale = maxDim > 0 ? 2 / maxDim : 1;
          setScale(normalizedScale);
        }
        
        setGeometry(loadedGeometry);
      },
      undefined,
      (error) => {
        console.error("Error loading STL file:", error);
      }
    );
  }, [url]);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });

  if (!geometry) return null;

  return (
    <mesh ref={meshRef} geometry={geometry} scale={scale}>
      <meshStandardMaterial
        color="#93c5fd"
        metalness={0.7}
        roughness={0.2}
        emissive="#3b82f6"
        emissiveIntensity={0.3}
        opacity={1}
        transparent={false}
      />
    </mesh>
  );
});

STLModel.displayName = "STLModel";

export default STLViewer;
