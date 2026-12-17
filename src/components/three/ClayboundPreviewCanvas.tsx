import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function ClayDioramaScene() {
  const dioramaRef = useRef<THREE.Group>(null);
  const explorerRef = useRef<THREE.Group>(null);
  const crystalRef = useRef<THREE.Mesh>(null);
  const leftLegRef = useRef<THREE.Mesh>(null);
  const rightLegRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Quantize time to ~10 FPS for authentic handmade claymation stop-motion feel
    const t = prefersReducedMotion ? 0 : Math.floor(state.clock.getElapsedTime() * 10) / 10;

    if (dioramaRef.current) {
      dioramaRef.current.rotation.y = Math.sin(t * 0.45) * 0.14;
    }

    if (explorerRef.current) {
      const hopPhase = Math.abs(Math.sin(t * 3.2));
      const stride = Math.sin(t * 1.6) * 0.65;
      explorerRef.current.position.x = stride;
      explorerRef.current.position.y = 0.38 + hopPhase * 0.28;
      explorerRef.current.rotation.y = Math.cos(t * 1.6) >= 0 ? 0.35 : -0.35;
      // Subtle squash-and-stretch on landing
      const squash = 1 - hopPhase * 0.08;
      const stretch = 1 + hopPhase * 0.12;
      explorerRef.current.scale.set(squash, stretch, squash);
    }

    if (leftLegRef.current && rightLegRef.current) {
      leftLegRef.current.rotation.x = Math.sin(t * 6.4) * 0.5;
      rightLegRef.current.rotation.x = -Math.sin(t * 6.4) * 0.5;
    }

    if (crystalRef.current) {
      crystalRef.current.rotation.y = t * 1.4;
      crystalRef.current.position.y = 1.15 + Math.sin(t * 2.5) * 0.1;
    }
  });

  return (
    <group ref={dioramaRef} position={[0, -0.35, 0]}>
      {/* Main Terracotta & Ochre Clay Island Base */}
      <mesh position={[0, -0.18, 0]}>
        <boxGeometry args={[3.4, 0.42, 1.8]} />
        <meshStandardMaterial color="#E76F51" roughness={0.9} metalness={0.04} />
      </mesh>
      <mesh position={[0, 0.08, 0]}>
        <boxGeometry args={[3.1, 0.16, 1.55]} />
        <meshStandardMaterial color="#2A9D8F" roughness={0.86} metalness={0.04} />
      </mesh>

      {/* Stepped Clay Platforms */}
      <mesh position={[-0.95, 0.28, -0.1]}>
        <boxGeometry args={[0.85, 0.26, 0.85]} />
        <meshStandardMaterial color="#F4A261" roughness={0.88} metalness={0.04} />
      </mesh>
      <mesh position={[1.0, 0.34, 0.05]}>
        <boxGeometry args={[0.85, 0.38, 0.85]} />
        <meshStandardMaterial color="#E9C46A" roughness={0.88} metalness={0.04} />
      </mesh>

      {/* Sculpted Clay Trees */}
      <group position={[-1.15, 0.42, -0.25]}>
        <mesh position={[0, 0.22, 0]}>
          <cylinderGeometry args={[0.07, 0.09, 0.44, 10]} />
          <meshStandardMaterial color="#8D5B4C" roughness={0.92} />
        </mesh>
        <mesh position={[0, 0.56, 0]}>
          <sphereGeometry args={[0.26, 14, 14]} />
          <meshStandardMaterial color="#2A9D8F" roughness={0.88} />
        </mesh>
      </group>

      <group position={[1.15, 0.54, -0.2]}>
        <mesh position={[0, 0.18, 0]}>
          <cylinderGeometry args={[0.06, 0.08, 0.36, 10]} />
          <meshStandardMaterial color="#8D5B4C" roughness={0.92} />
        </mesh>
        <mesh position={[0, 0.46, 0]}>
          <sphereGeometry args={[0.22, 14, 14]} />
          <meshStandardMaterial color="#E76F51" roughness={0.88} />
        </mesh>
      </group>

      {/* Chibi Clay Explorer */}
      <group ref={explorerRef} position={[0, 0.38, 0.18]}>
        {/* Torso */}
        <mesh position={[0, 0.12, 0]}>
          <capsuleGeometry args={[0.16, 0.14, 8, 14]} />
          <meshStandardMaterial color="#F4A261" roughness={0.85} metalness={0.05} />
        </mesh>
        {/* Head */}
        <mesh position={[0, 0.42, 0]}>
          <sphereGeometry args={[0.18, 16, 16]} />
          <meshStandardMaterial color="#F6BD60" roughness={0.84} metalness={0.04} />
        </mesh>
        {/* Button Eyes */}
        <mesh position={[-0.06, 0.44, 0.15]}>
          <sphereGeometry args={[0.025, 8, 8]} />
          <meshStandardMaterial color="#14131A" roughness={0.5} />
        </mesh>
        <mesh position={[0.06, 0.44, 0.15]}>
          <sphereGeometry args={[0.025, 8, 8]} />
          <meshStandardMaterial color="#14131A" roughness={0.5} />
        </mesh>
        {/* Clay Backpack */}
        <mesh position={[0, 0.14, -0.15]}>
          <boxGeometry args={[0.2, 0.22, 0.12]} />
          <meshStandardMaterial color="#7A3BFF" roughness={0.85} />
        </mesh>
        {/* Legs */}
        <mesh ref={leftLegRef} position={[-0.07, -0.08, 0]}>
          <capsuleGeometry args={[0.045, 0.08, 6, 10]} />
          <meshStandardMaterial color="#264653" roughness={0.9} />
        </mesh>
        <mesh ref={rightLegRef} position={[0.07, -0.08, 0]}>
          <capsuleGeometry args={[0.045, 0.08, 6, 10]} />
          <meshStandardMaterial color="#264653" roughness={0.9} />
        </mesh>
      </group>

      {/* Hovering Faceted Clay-Crystal Objective */}
      <mesh ref={crystalRef} position={[1.0, 1.15, 0.05]}>
        <octahedronGeometry args={[0.18, 0]} />
        <meshStandardMaterial
          color="#00F0FF"
          emissive="#7A3BFF"
          emissiveIntensity={0.65}
          roughness={0.35}
          metalness={0.25}
        />
      </mesh>
    </group>
  );
}

export default function ClayboundPreviewCanvas() {
  return (
    <div
      aria-label="Interactive 3D clay stop-motion diorama preview for Claybound"
      className="pointer-events-none h-full w-full bg-[radial-gradient(circle_at_50%_40%,#1F1426_0%,#0C0910_75%)]"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.85, 4.1], fov: 40 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.65} color="#FFE8D6" />
        <directionalLight position={[3.5, 5, 4]} intensity={1.8} color="#FFF1E6" />
        <pointLight position={[-3, 1.5, 2]} intensity={8} color="#FF2EF5" />
        <pointLight position={[3, 2, -2]} intensity={8} color="#00F0FF" />
        <ClayDioramaScene />
      </Canvas>
    </div>
  );
}
