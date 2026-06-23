"use client";

import { useRef, useState, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";

export default function MayxCore() {
  const coreRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHover] = useState(false);

  // Mouse tracking for core tilt
  const mouse = useRef({ x: 0, y: 0 });
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Pre-create geometries once
  const ring1Geo = useMemo(() => new THREE.TorusGeometry(3.1, 0.018, 8, 120), []);
  const ring2Geo = useMemo(() => new THREE.TorusGeometry(3.9, 0.013, 8, 120), []);

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime;
    const scrollY = typeof window !== "undefined" ? window.scrollY : 0;
    const scrollProgress = Math.min(scrollY / (document.documentElement.scrollHeight - window.innerHeight || 1), 1);

    // Group tilt towards mouse
    if (groupRef.current) {
        groupRef.current.rotation.x += (mouse.current.y * 0.5 - groupRef.current.rotation.x) * 0.05;
        groupRef.current.rotation.y += (mouse.current.x * 0.5 - groupRef.current.rotation.y) * 0.05;
    }

    if (coreRef.current) {
      // Rotate faster based on scroll
      coreRef.current.rotation.x += delta * (0.18 + scrollProgress * 0.5);
      coreRef.current.rotation.y += delta * (0.32 + scrollProgress * 0.5);
      
      // Scale based on hover and slightly on scroll
      const targetScale = hovered ? 1.1 : 1 + scrollProgress * 0.2;
      coreRef.current.scale.x += (targetScale - coreRef.current.scale.x) * 0.1;
      coreRef.current.scale.y += (targetScale - coreRef.current.scale.y) * 0.1;
      coreRef.current.scale.z += (targetScale - coreRef.current.scale.z) * 0.1;
    }

    if (wireRef.current) {
      wireRef.current.rotation.x -= delta * (0.14 + scrollProgress * 0.2);
      wireRef.current.rotation.y -= delta * (0.09 + scrollProgress * 0.2);
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * (0.45 + scrollProgress * 0.5);
      ring1Ref.current.rotation.x = Math.PI * 0.28 + Math.sin(time * 0.25) * 0.12;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * (0.28 + scrollProgress * 0.5);
      ring2Ref.current.rotation.x = Math.PI * 0.62 + Math.cos(time * 0.18) * 0.09;
    }

    if (innerRef.current) {
      // Pulse faster when scrolling
      const pulse = 0.85 + Math.sin(time * (1.8 + scrollProgress * 2)) * 0.12 + scrollProgress * 0.2;
      innerRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.7}>
      <group ref={groupRef}>
        {/* Central glass icosahedron */}
        <mesh
          ref={coreRef}
          onPointerOver={() => setHover(true)}
          onPointerOut={() => setHover(false)}
        >
          <icosahedronGeometry args={[2, 0]} />
          <MeshTransmissionMaterial
            backside
            thickness={0.55}
            roughness={0.04}
            transmission={1}
            ior={1.35}
            chromaticAberration={0.65}
            color={hovered ? "#93c5fd" : "#60a5fa"}
          />
        </mesh>

        {/* Pulsing inner glow sphere */}
        <mesh ref={innerRef}>
          <sphereGeometry args={[1.15, 16, 16]} />
          <meshBasicMaterial color="#bfdbfe" transparent opacity={0.15} />
        </mesh>

        {/* Counter-rotating wireframe overlay */}
        <mesh ref={wireRef} scale={1.025}>
          <icosahedronGeometry args={[2, 1]} />
          <meshBasicMaterial
            color="#dbeafe"
            wireframe
            transparent
            opacity={0.07}
          />
        </mesh>

        {/* Orbit ring 1 — blue */}
        <mesh ref={ring1Ref} geometry={ring1Geo}>
          <meshBasicMaterial color="#60a5fa" transparent opacity={0.55} />
        </mesh>

        {/* Orbit ring 2 — purple */}
        <mesh ref={ring2Ref} geometry={ring2Geo}>
          <meshBasicMaterial color="#a78bfa" transparent opacity={0.38} />
        </mesh>
      </group>
    </Float>
  );
}
