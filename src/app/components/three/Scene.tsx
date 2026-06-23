"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import * as THREE from "three";
import MayxCore from "./MayxCore";

export default function Scene() {
  return (
    <div className="fixed inset-0 z-0 bg-[#050505]">
      <Canvas
        frameloop="always"
        shadows={{ type: THREE.PCFShadowMap }}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 8], fov: 45 }}
        gl={{ antialias: true, alpha: false }}
      >
        {/* Lighting */}
        <ambientLight intensity={0.25} />
        <spotLight
          position={[10, 10, 10]}
          angle={0.15}
          penumbra={1}
          intensity={1.5}
          castShadow
        />
        {/* Accent fill lights for color richness */}
        <pointLight position={[-6, -4, -6]} intensity={0.6} color="#8b5cf6" />
        <pointLight position={[6, 4, 2]} intensity={0.3} color="#06b6d4" />

        <Environment preset="city" />

        <Suspense fallback={null}>
          <MayxCore />
        </Suspense>
      </Canvas>
    </div>
  );
}
