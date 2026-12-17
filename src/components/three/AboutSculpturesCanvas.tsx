import { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

interface AboutSculpturesProps {
  scrollProgress: React.MutableRefObject<number>;
}

function createHeartGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(0, -0.55);
  shape.bezierCurveTo(0.15, -0.7, 0.95, -0.1, 0.95, 0.42);
  shape.bezierCurveTo(0.95, 0.85, 0.42, 1.0, 0, 0.62);
  shape.bezierCurveTo(-0.42, 1.0, -0.95, 0.85, -0.95, 0.42);
  shape.bezierCurveTo(-0.95, -0.1, -0.15, -0.7, 0, -0.55);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.34,
    bevelEnabled: true,
    bevelThickness: 0.16,
    bevelSize: 0.14,
    bevelSegments: 8,
    curveSegments: 24,
  });
  geo.center();
  return geo;
}

function CyberSculpturesRig({ scrollProgress }: AboutSculpturesProps) {
  const { viewport } = useThree();
  const chromeRef = useRef<THREE.Mesh>(null);
  const cubesRef = useRef<THREE.Group>(null);
  const heartRef = useRef<THREE.Mesh>(null);
  const flowerRef = useRef<THREE.Group>(null);

  const heartGeometry = useMemo(() => createHeartGeometry(), []);

  // Responsive edge offsets so sculptures hug corners cleanly beneath the fixed navbar
  const spreadX = Math.min(4.6, Math.max(2.1, viewport.width * 0.37));
  const spreadY = Math.min(1.98, Math.max(1.3, viewport.height * 0.24));

  const petalAngles = useMemo(
    () => Array.from({ length: 6 }, (_, i) => (i * Math.PI * 2) / 6),
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const p = scrollProgress.current; // 0 = before section, ~0.5 = centered in frame, 1 = leaving
    // Smooth eased entry curve: 0 -> 1 as scroll reaches 0.48, staying gently settled
    const enterRaw = THREE.MathUtils.clamp(p / 0.46, 0, 1);
    const enter = 1 - Math.pow(1 - enterRaw, 3);
    const exitDrift = Math.max(0, (p - 0.68) / 0.32);

    const pointerX = state.pointer.x * 0.28;
    const pointerY = state.pointer.y * 0.22;
    const step = Math.min(1, delta * 5);

    // 1. Top-Left: Liquid Chrome TorusKnot
    if (chromeRef.current) {
      const targetX = THREE.MathUtils.lerp(-spreadX - 4.2, -spreadX, enter) + pointerX;
      const targetY =
        THREE.MathUtils.lerp(spreadY + 1.8, spreadY - 0.15, enter) +
        exitDrift * 0.7 +
        Math.sin(t * 1.1) * 0.12 +
        pointerY;
      chromeRef.current.position.x = THREE.MathUtils.lerp(chromeRef.current.position.x, targetX, step);
      chromeRef.current.position.y = THREE.MathUtils.lerp(chromeRef.current.position.y, targetY, step);
      chromeRef.current.scale.setScalar(THREE.MathUtils.lerp(0.45, 0.92, enter));
      chromeRef.current.rotation.x = t * 0.35;
      chromeRef.current.rotation.y = t * 0.45;
    }

    // 2. Top-Right: Glossy Cobalt-Cyan Cube Cluster
    if (cubesRef.current) {
      const targetX = THREE.MathUtils.lerp(spreadX + 4.2, spreadX, enter) + pointerX * 1.15;
      const targetY =
        THREE.MathUtils.lerp(spreadY + 1.8, spreadY - 0.1, enter) +
        exitDrift * 0.6 +
        Math.cos(t * 1.0) * 0.12 +
        pointerY;
      cubesRef.current.position.x = THREE.MathUtils.lerp(cubesRef.current.position.x, targetX, step);
      cubesRef.current.position.y = THREE.MathUtils.lerp(cubesRef.current.position.y, targetY, step);
      cubesRef.current.scale.setScalar(THREE.MathUtils.lerp(0.45, 0.9, enter));
      cubesRef.current.rotation.x = 0.45 + Math.sin(t * 0.5) * 0.22;
      cubesRef.current.rotation.y = t * 0.42;
    }

    // 3. Bottom-Left: Velvet Crimson-Magenta 3D Heart
    if (heartRef.current) {
      const targetX = THREE.MathUtils.lerp(-spreadX - 4.4, -spreadX + 0.1, enter) + pointerX * 0.9;
      const targetY =
        THREE.MathUtils.lerp(-spreadY - 2.0, -spreadY + 0.15, enter) +
        exitDrift * 0.5 +
        Math.sin(t * 1.3 + 1.4) * 0.12 +
        pointerY;
      heartRef.current.position.x = THREE.MathUtils.lerp(heartRef.current.position.x, targetX, step);
      heartRef.current.position.y = THREE.MathUtils.lerp(heartRef.current.position.y, targetY, step);
      heartRef.current.scale.setScalar(THREE.MathUtils.lerp(0.4, 0.88, enter));
      heartRef.current.rotation.y = Math.sin(t * 0.85) * 0.42 + 0.25;
      heartRef.current.rotation.z = Math.cos(t * 0.7) * 0.12 + 0.12;
    }

    // 4. Bottom-Right: Cyber-Blossom / Iridescent 3D Flower
    if (flowerRef.current) {
      const targetX = THREE.MathUtils.lerp(spreadX + 4.4, spreadX - 0.05, enter) + pointerX;
      const targetY =
        THREE.MathUtils.lerp(-spreadY - 2.0, -spreadY + 0.1, enter) +
        exitDrift * 0.65 +
        Math.cos(t * 1.2 + 0.6) * 0.12 +
        pointerY;
      flowerRef.current.position.x = THREE.MathUtils.lerp(flowerRef.current.position.x, targetX, step);
      flowerRef.current.position.y = THREE.MathUtils.lerp(flowerRef.current.position.y, targetY, step);
      flowerRef.current.scale.setScalar(THREE.MathUtils.lerp(0.42, 0.95, enter));
      flowerRef.current.rotation.z = t * 0.28;
      flowerRef.current.rotation.x = -0.25 + Math.sin(t * 0.6) * 0.15;
      flowerRef.current.rotation.y = Math.cos(t * 0.5) * 0.25;
    }
  });

  return (
    <>
      {/* 1. Chrome Liquid TorusKnot */}
      <mesh ref={chromeRef} position={[-8, 4, 0]}>
        <torusKnotGeometry args={[0.62, 0.23, 128, 24, 2, 3]} />
        <meshPhysicalMaterial
          color="#EEF2FF"
          metalness={1}
          roughness={0.08}
          clearcoat={1}
          clearcoatRoughness={0.06}
          envMapIntensity={1.65}
        />
      </mesh>

      {/* 2. Glossy Cobalt-Cyan Cube Cluster */}
      <group ref={cubesRef} position={[8, 4, 0]}>
        {[
          [-0.36, 0.36, 0.16],
          [0.36, 0.36, -0.16],
          [-0.36, -0.36, -0.16],
          [0.36, -0.36, 0.16],
          [0, 0, 0.38],
        ].map((pos, idx) => (
          <mesh key={idx} position={pos as [number, number, number]}>
            <boxGeometry args={[0.64, 0.64, 0.64]} />
            <meshPhysicalMaterial
              color={idx % 2 === 0 ? '#275EFE' : '#00D8FF'}
              metalness={0.35}
              roughness={0.15}
              clearcoat={1}
              clearcoatRoughness={0.1}
              emissive={idx % 2 === 0 ? '#112288' : '#003C66'}
              emissiveIntensity={0.45}
            />
          </mesh>
        ))}
      </group>

      {/* 3. Velvet Crimson-Magenta 3D Heart */}
      <mesh ref={heartRef} geometry={heartGeometry} position={[-8, -4, 0]}>
        <meshPhysicalMaterial
          color="#E11D48"
          metalness={0.18}
          roughness={0.38}
          clearcoat={0.5}
          clearcoatRoughness={0.35}
          emissive="#6B0528"
          emissiveIntensity={0.4}
        />
      </mesh>

      {/* 4. Cyber-Blossom / Lavender-Violet 3D Flower with Amber Core */}
      <group ref={flowerRef} position={[8, -4, 0]}>
        {petalAngles.map((angle, idx) => (
          <mesh
            key={idx}
            position={[Math.cos(angle) * 0.56, Math.sin(angle) * 0.56, 0]}
            scale={[0.48, 0.48, 0.32]}
          >
            <sphereGeometry args={[0.85, 24, 24]} />
            <meshPhysicalMaterial
              color="#A855F7"
              metalness={0.22}
              roughness={0.32}
              clearcoat={0.75}
              emissive="#4C1D95"
              emissiveIntensity={0.35}
            />
          </mesh>
        ))}
        {/* Amber-Gold Center */}
        <mesh position={[0, 0, 0.18]}>
          <sphereGeometry args={[0.36, 24, 24]} />
          <meshPhysicalMaterial
            color="#FACC15"
            metalness={0.4}
            roughness={0.2}
            emissive="#EA580C"
            emissiveIntensity={0.35}
          />
        </mesh>
      </group>
    </>
  );
}

export function AboutSculpturesCanvas({ scrollProgress }: AboutSculpturesProps) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 7.5], fov: 46 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.75} />
        <directionalLight position={[4, 6, 5]} intensity={2.2} color="#FFFFFF" />
        <pointLight position={[-6, 4, 4]} intensity={24} color="#00F0FF" />
        <pointLight position={[6, -3, 4]} intensity={24} color="#FF2EF5" />
        <pointLight position={[0, 5, 2]} intensity={14} color="#7A3BFF" />
        <Environment resolution={128}>
          <group rotation={[-Math.PI / 4, 0, 0]}>
            <Lightformer
              form="rect"
              intensity={3.2}
              color="#FFFFFF"
              scale={[8, 3, 1]}
              position={[0, 4, 3]}
            />
            <Lightformer
              form="rect"
              intensity={2.4}
              color="#00F0FF"
              scale={[6, 4, 1]}
              position={[-5, 1, 2]}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="rect"
              intensity={2.4}
              color="#FF2EF5"
              scale={[6, 4, 1]}
              position={[5, -1, 2]}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="ring"
              intensity={1.6}
              color="#E2E8F0"
              scale={5}
              position={[0, -4, 3]}
              target={[0, 0, 0]}
            />
          </group>
        </Environment>
        <CyberSculpturesRig scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  );
}
