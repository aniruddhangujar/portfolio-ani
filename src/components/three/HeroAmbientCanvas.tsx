import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface PointerOffset {
  x: number;
  y: number;
}

function CyberOrbitalField({ pointer }: { pointer: React.MutableRefObject<PointerOffset> }) {
  const groupRef = useRef<THREE.Group>(null);
  const ringOneRef = useRef<THREE.Mesh>(null);
  const ringTwoRef = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);

  const particlePositions = useMemo(() => {
    const count = 240;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random spread for crisp reproducible cyber dust
      const seed1 = Math.sin(i * 12.9898) * 43758.5453;
      const seed2 = Math.sin(i * 78.233) * 23421.631;
      const seed3 = Math.sin(i * 39.425) * 19283.117;
      const rx = seed1 - Math.floor(seed1);
      const ry = seed2 - Math.floor(seed2);
      const rz = seed3 - Math.floor(seed3);
      arr[i * 3] = (rx - 0.5) * 14;
      arr[i * 3 + 1] = (ry - 0.5) * 8;
      arr[i * 3 + 2] = (rz - 0.5) * 6 - 1;
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.current.x * 0.22,
        Math.min(1, delta * 4)
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointer.current.y * 0.14,
        Math.min(1, delta * 4)
      );
    }
    if (ringOneRef.current) {
      ringOneRef.current.rotation.z = t * 0.14;
      ringOneRef.current.rotation.x = 1.15 + Math.sin(t * 0.35) * 0.08;
    }
    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.z = -t * 0.11;
      ringTwoRef.current.rotation.y = 0.6 + Math.cos(t * 0.3) * 0.1;
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y = t * 0.025;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Glowing Orbital Ring 1 (Cyan) */}
      <mesh ref={ringOneRef} position={[0, -0.55, -1.6]}>
        <torusGeometry args={[2.55, 0.014, 16, 120]} />
        <meshStandardMaterial
          color="#00F0FF"
          emissive="#00F0FF"
          emissiveIntensity={1.6}
          roughness={0.2}
          metalness={0.8}
          transparent
          opacity={0.42}
        />
      </mesh>

      {/* Glowing Orbital Ring 2 (Magenta-Violet) */}
      <mesh ref={ringTwoRef} position={[0, -0.45, -1.9]}>
        <torusGeometry args={[3.2, 0.012, 16, 120]} />
        <meshStandardMaterial
          color="#FF2EF5"
          emissive="#FF2EF5"
          emissiveIntensity={1.4}
          roughness={0.2}
          metalness={0.8}
          transparent
          opacity={0.34}
        />
      </mesh>

      {/* Subtle Floating 3D Cyber Star Dust */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.032}
          color="#B6EEFF"
          transparent
          opacity={0.55}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

export function HeroAmbientCanvas({
  pointer,
}: {
  pointer: React.MutableRefObject<PointerOffset>;
}) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.5], fov: 45 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[-4, 2, 3]} intensity={14} color="#00F0FF" />
        <pointLight position={[4, -1, 3]} intensity={14} color="#FF2EF5" />
        <CyberOrbitalField pointer={pointer} />
      </Canvas>
    </div>
  );
}
