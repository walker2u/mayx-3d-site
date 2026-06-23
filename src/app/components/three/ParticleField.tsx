"use client";

import { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const PARTICLE_COUNT = 1400;

export default function ParticleField() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  
  // Stable mouse ref updated via event listener
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", handler, { passive: true });
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  // Fibonacci sphere distribution for even spread
  const particles = useMemo(() => {
    const goldenRatio = (1 + Math.sqrt(5)) / 2;
    return Array.from({ length: PARTICLE_COUNT }, (_, i) => {
      const theta = (2 * Math.PI * i) / goldenRatio;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / PARTICLE_COUNT);
      return {
        phi,
        theta: theta + (Math.random() - 0.5) * 0.4,
        baseRadius: 6 + Math.random() * 14,
        orbitSpeed: (Math.random() > 0.5 ? 1 : -1) * (0.03 + Math.random() * 0.12),
        size: 0.015 + Math.random() * 0.035,
        phaseOffset: Math.random() * Math.PI * 2,
        currentRadius: 0, // For spring physics
      };
    });
  }, []);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    const time = state.clock.elapsedTime;
    const camera = state.camera;
    const scrollY =
      typeof window !== "undefined" ? window.scrollY : 0;
    const scrollProgress = Math.min(
      scrollY / (document.documentElement.scrollHeight - window.innerHeight || 1),
      1
    );
    const spreadFactor = 1 + scrollProgress * 1.8;

    particles.forEach((p, i) => {
      const angle = p.theta + time * (p.orbitSpeed * (1 + scrollProgress * 2)); // Rotate faster on scroll
      
      // Calculate target position
      const targetR = p.baseRadius * spreadFactor;
      
      // Interpolate current radius towards target (spring-like)
      p.currentRadius += (targetR - p.currentRadius) * delta * 2;

      let x = Math.sin(p.phi) * Math.cos(angle) * p.currentRadius;
      let y = Math.cos(p.phi) * p.currentRadius * 0.42;
      let z = Math.sin(p.phi) * Math.sin(angle) * p.currentRadius - 4;

      // Mouse repulsion
      // We map mouse NDC coordinates to roughly match the world space of the particles
      const mouseWorldX = mouse.current.x * 12;
      const mouseWorldY = mouse.current.y * 12;
      
      const dx = x - mouseWorldX;
      const dy = y - mouseWorldY;
      // Ignoring Z for the distance calculation keeps the repulsion feeling responsive in 2D space
      const dist = Math.sqrt(dx * dx + dy * dy);
      
      if (dist < 4) {
          const force = (4 - dist) * 0.5;
          x += (dx / dist) * force;
          y += (dy / dist) * force;
      }

      dummy.position.set(x, y, z);
      const pulse = p.size * (0.75 + Math.sin(time * 1.5 + p.phaseOffset) * 0.25);
      dummy.scale.setScalar(pulse);
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });

    meshRef.current.instanceMatrix.needsUpdate = true;

    // Camera movement based on mouse
    (camera.position as THREE.Vector3).x +=
      (mouse.current.x * 0.8 - camera.position.x) * 0.05;
    (camera.position as THREE.Vector3).y +=
      (mouse.current.y * 0.8 - camera.position.y) * 0.05;

    // Scroll-based camera pull-back
    const targetZ = 8 + scrollProgress * 4;
    (camera.position as THREE.Vector3).z +=
      (targetZ - camera.position.z) * 0.05;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, PARTICLE_COUNT]}>
      <sphereGeometry args={[1, 4, 4]} />
      <meshBasicMaterial color="#60a5fa" transparent opacity={0.45} />
    </instancedMesh>
  );
}
