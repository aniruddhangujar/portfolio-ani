import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

interface JourneySculpturesProps {
  scrollProgress: React.MutableRefObject<number>;
  reducedMotion?: boolean;
}

/**
 * 1. Bespoke Liquid-Chrome Twisted Ribbon Sculpture
 * A continuous parametric 3D sculptural loop (distinct from About's TorusKnot)
 * with graceful organic twists that catch cyan/magenta/white studio reflections.
 */
function createTwistedRibbonGeometry() {
  const points: THREE.Vector3[] = [];
  const segments = 160;
  for (let i = 0; i < segments; i++) {
    const t = (i / segments) * Math.PI * 2;
    const r = 0.68 + 0.24 * Math.cos(3 * t);
    const x = r * Math.cos(2 * t);
    const y = r * Math.sin(2 * t);
    const z = 0.34 * Math.sin(3 * t);
    points.push(new THREE.Vector3(x, y, z));
  }
  const curve = new THREE.CatmullRomCurve3(points, true, 'centripetal');
  return new THREE.TubeGeometry(curve, 180, 0.145, 24, true);
}

/**
 * 2. Bespoke Translucent Cobalt & Violet Crystalline Spire Geometry
 * Faceted hexagonal prism tapering into an asymmetric gem apex.
 */
function createCrystalShardGeometry(radius: number, height: number) {
  const points: THREE.Vector2[] = [
    new THREE.Vector2(0.001, -height * 0.45),
    new THREE.Vector2(radius * 0.78, -height * 0.28),
    new THREE.Vector2(radius, height * 0.18),
    new THREE.Vector2(radius * 0.52, height * 0.44),
    new THREE.Vector2(0.001, height * 0.58),
  ];
  const geo = new THREE.LatheGeometry(points, 6);
  geo.computeVertexNormals();
  return geo;
}

/**
 * 3. Bespoke Sculpted Metallic Petal Geometry
 * Tapered, gracefully arched botanical petal (replacing the old sphere-bubble petals).
 */
function createSculptedPetalGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(0.24, 0.18, 0.32, 0.58, 0.14, 0.92);
  shape.bezierCurveTo(0.06, 1.05, -0.06, 1.05, -0.14, 0.92);
  shape.bezierCurveTo(-0.32, 0.58, -0.24, 0.18, 0, 0);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.045,
    bevelEnabled: true,
    bevelThickness: 0.032,
    bevelSize: 0.026,
    bevelSegments: 5,
    curveSegments: 20,
  });

  // Gently cup and arch each petal outward along its length
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    // Clamp y >= 0 because ExtrudeGeometry bevels extend slightly below y = 0;
    // Math.pow(negative, 1.65) would produce NaN vertices and break boundingSphere/culling.
    const clampedY = Math.max(0, y);
    const arch = Math.pow(clampedY, 1.65) * 0.24;
    const cup = x * x * 0.35;
    pos.setZ(i, z - arch + cup);
  }
  geo.computeVertexNormals();
  return geo;
}

function JourneySculpturesRig({ scrollProgress, reducedMotion = false }: JourneySculpturesProps) {
  const { viewport } = useThree();
  const chromeRef = useRef<THREE.Group>(null);
  const crystalRef = useRef<THREE.Group>(null);
  const bloomRef = useRef<THREE.Group>(null);

  const isCompact = viewport.width < 6.4;

  // Keep settled sculptures comfortably inside the viewport so they are never half-cropped
  // while framing the 35% editorial / 65% timeline layout cleanly without card overlap
  const safeX = Math.min(4.85, Math.max(2.1, viewport.width * 0.41));
  const safeY = Math.min(2.15, Math.max(1.25, viewport.height * 0.29));

  const ribbonGeo = useMemo(() => createTwistedRibbonGeometry(), []);
  const mainCrystalGeo = useMemo(() => createCrystalShardGeometry(0.36, 1.65), []);
  const sideCrystalGeo = useMemo(() => createCrystalShardGeometry(0.22, 1.1), []);
  const accentCrystalGeo = useMemo(() => createCrystalShardGeometry(0.16, 0.82), []);
  const petalGeo = useMemo(() => createSculptedPetalGeometry(), []);

  useEffect(() => {
    return () => {
      ribbonGeo.dispose();
      mainCrystalGeo.dispose();
      sideCrystalGeo.dispose();
      accentCrystalGeo.dispose();
      petalGeo.dispose();
    };
  }, [ribbonGeo, mainCrystalGeo, sideCrystalGeo, accentCrystalGeo, petalGeo]);

  const outerPetalAngles = useMemo(
    () => Array.from({ length: 6 }, (_, i) => (i * Math.PI * 2) / 6),
    []
  );
  const innerPetalAngles = useMemo(
    () => Array.from({ length: 6 }, (_, i) => (i * Math.PI * 2) / 6 + Math.PI / 6),
    []
  );

  useFrame((state, delta) => {
    const t = reducedMotion ? 0 : state.clock.getElapsedTime();
    const p = reducedMotion ? 0.52 : scrollProgress.current;

    // Smooth cubic ease-out entry curve matching AboutSculpturesCanvas.tsx
    const enterRaw = THREE.MathUtils.clamp(p / 0.45, 0, 1);
    const enter = 1 - Math.pow(1 - enterRaw, 3);
    const exitDrift = Math.max(0, (p - 0.7) / 0.3);

    // Subtle cursor-responsive movement that engages smoothly as sculptures settle
    const settledWeight = enter * enter;
    const pointerX = reducedMotion ? 0 : state.pointer.x * 0.24 * settledWeight;
    const pointerY = reducedMotion ? 0 : state.pointer.y * 0.18 * settledWeight;
    const step = reducedMotion ? 1 : Math.min(1, delta * 5.2);

    // 1. Lower-Left (enters from LEFT): Liquid-Chrome Twisted Ribbon (desktop only)
    if (chromeRef.current) {
      const targetX = THREE.MathUtils.lerp(-safeX - 4.4, -safeX * 0.84, enter) + pointerX * 0.95;
      const targetY =
        THREE.MathUtils.lerp(-safeY * 0.42, -safeY * 0.64, enter) +
        exitDrift * 0.55 +
        Math.sin(t * 0.95) * 0.1 +
        pointerY;
      const targetZ = THREE.MathUtils.lerp(-1.6, -0.15, enter);

      chromeRef.current.position.x = THREE.MathUtils.lerp(chromeRef.current.position.x, targetX, step);
      chromeRef.current.position.y = THREE.MathUtils.lerp(chromeRef.current.position.y, targetY, step);
      chromeRef.current.position.z = THREE.MathUtils.lerp(chromeRef.current.position.z, targetZ, step);
      chromeRef.current.scale.setScalar(THREE.MathUtils.lerp(0.45, 0.88, enter));
      chromeRef.current.rotation.x = 0.35 + t * 0.26 + (1 - enter) * 0.6;
      chromeRef.current.rotation.y = 0.25 + t * 0.36;
      chromeRef.current.rotation.z = Math.sin(t * 0.45) * 0.12;
    }

    // 2. Upper-Right (enters from UPPER-RIGHT): Translucent Cobalt & Violet Crystalline Cluster
    if (crystalRef.current) {
      const targetX =
        THREE.MathUtils.lerp(safeX + 4.2, isCompact ? safeX * 0.84 : safeX * 1.0, enter) +
        pointerX * 1.1;
      const targetY =
        THREE.MathUtils.lerp(safeY + 2.2, isCompact ? safeY * 0.94 : safeY * 0.98, enter) +
        exitDrift * 0.6 +
        Math.cos(t * 0.9) * 0.1 +
        pointerY;
      const targetZ = THREE.MathUtils.lerp(-1.8, -0.25, enter);

      crystalRef.current.position.x = THREE.MathUtils.lerp(crystalRef.current.position.x, targetX, step);
      crystalRef.current.position.y = THREE.MathUtils.lerp(crystalRef.current.position.y, targetY, step);
      crystalRef.current.position.z = THREE.MathUtils.lerp(crystalRef.current.position.z, targetZ, step);
      crystalRef.current.scale.setScalar(
        THREE.MathUtils.lerp(0.42, isCompact ? 0.58 : 0.78, enter)
      );
      crystalRef.current.rotation.x = 0.18 + Math.sin(t * 0.5) * 0.14;
      crystalRef.current.rotation.y = -0.35 + t * 0.32 + (1 - enter) * -0.7;
      crystalRef.current.rotation.z = -0.22 + Math.cos(t * 0.4) * 0.08;
    }

    // 3. Lower-Right (enters from LOWER-RIGHT): Iridescent Sculpted Metallic Floral Form
    if (bloomRef.current) {
      const targetX =
        THREE.MathUtils.lerp(safeX + 4.4, isCompact ? -safeX * 0.82 : safeX * 0.96, enter) +
        pointerX;
      const targetY =
        THREE.MathUtils.lerp(-safeY - 2.2, isCompact ? -safeY * 0.88 : -safeY * 0.88, enter) +
        exitDrift * 0.55 +
        Math.sin(t * 1.05 + 0.8) * 0.1 +
        pointerY;
      const targetZ = THREE.MathUtils.lerp(-1.6, -0.15, enter);

      bloomRef.current.position.x = THREE.MathUtils.lerp(bloomRef.current.position.x, targetX, step);
      bloomRef.current.position.y = THREE.MathUtils.lerp(bloomRef.current.position.y, targetY, step);
      bloomRef.current.position.z = THREE.MathUtils.lerp(bloomRef.current.position.z, targetZ, step);
      bloomRef.current.scale.setScalar(
        THREE.MathUtils.lerp(0.42, isCompact ? 0.58 : 0.82, enter)
      );
      bloomRef.current.rotation.x = -0.32 + Math.sin(t * 0.55) * 0.14;
      bloomRef.current.rotation.y = -0.28 + Math.cos(t * 0.45) * 0.22;
      bloomRef.current.rotation.z = t * 0.22 + (1 - enter) * 0.65;
    }
  });

  return (
    <>
      {/* 1. Liquid-Chrome Twisted Ribbon Sculpture (Desktop — enters from left) */}
      {!isCompact && (
        <group ref={chromeRef} position={[-9, -1.4, -1.6]}>
          <mesh geometry={ribbonGeo}>
            <meshPhysicalMaterial
              color="#F1F5FF"
              metalness={1}
              roughness={0.07}
              clearcoat={1}
              clearcoatRoughness={0.05}
              envMapIntensity={1.75}
            />
          </mesh>
          {/* Subtle floating chrome accent sphere inside the loop */}
          <mesh position={[0, 0, 0]}>
            <icosahedronGeometry args={[0.2, 2]} />
            <meshPhysicalMaterial
              color="#00F0FF"
              metalness={0.85}
              roughness={0.12}
              clearcoat={1}
              emissive="#006688"
              emissiveIntensity={0.45}
              envMapIntensity={1.5}
            />
          </mesh>
        </group>
      )}

      {/* 2. Translucent Cobalt & Violet Crystalline Cluster (enters from upper-right) */}
      <group ref={crystalRef} position={[9, 4.2, -1.8]}>
        {/* Primary cobalt-violet crystal spire */}
        <mesh geometry={mainCrystalGeo} rotation={[0.08, 0.2, -0.14]}>
          <meshPhysicalMaterial
            color="#3B82F6"
            transparent
            opacity={0.86}
            metalness={0.28}
            roughness={0.08}
            clearcoat={1}
            clearcoatRoughness={0.05}
            iridescence={0.85}
            iridescenceIOR={1.42}
            emissive="#1E1B8A"
            emissiveIntensity={0.55}
            envMapIntensity={1.8}
          />
        </mesh>
        {/* Secondary violet crystal shard */}
        <mesh geometry={sideCrystalGeo} position={[-0.36, -0.18, 0.16]} rotation={[0.22, 0.5, 0.36]}>
          <meshPhysicalMaterial
            color="#7A3BFF"
            transparent
            opacity={0.84}
            metalness={0.3}
            roughness={0.09}
            clearcoat={1}
            clearcoatRoughness={0.06}
            iridescence={0.75}
            iridescenceIOR={1.38}
            emissive="#4C1D95"
            emissiveIntensity={0.58}
            envMapIntensity={1.75}
          />
        </mesh>
        {/* Tertiary cyan-tinted crystal shard */}
        <mesh geometry={accentCrystalGeo} position={[0.34, -0.24, 0.18]} rotation={[-0.18, -0.4, -0.44]}>
          <meshPhysicalMaterial
            color="#00D8FF"
            transparent
            opacity={0.85}
            metalness={0.32}
            roughness={0.08}
            clearcoat={1}
            clearcoatRoughness={0.06}
            iridescence={0.7}
            iridescenceIOR={1.36}
            emissive="#004C6D"
            emissiveIntensity={0.52}
            envMapIntensity={1.8}
          />
        </mesh>
      </group>

      {/* 3. Iridescent Sculpted Metallic Floral Form (enters from lower-right) */}
      <group ref={bloomRef} position={[9, -4.2, -1.6]}>
        {/* Outer whorl of 6 arched iridescent petals */}
        {outerPetalAngles.map((angle, idx) => (
          <group key={`outer-${idx}`} rotation={[0, 0, angle]}>
            <mesh geometry={petalGeo} position={[0, 0.08, 0]} rotation={[0.38, 0, 0]} scale={0.86}>
              <meshPhysicalMaterial
                color="#A855F7"
                metalness={0.68}
                roughness={0.18}
                clearcoat={1}
                clearcoatRoughness={0.08}
                iridescence={1}
                iridescenceIOR={1.42}
                iridescenceThicknessRange={[180, 480]}
                emissive="#3B0764"
                emissiveIntensity={0.38}
                envMapIntensity={1.6}
              />
            </mesh>
          </group>
        ))}

        {/* Inner whorl of 6 tighter metallic-magenta petals */}
        {innerPetalAngles.map((angle, idx) => (
          <group key={`inner-${idx}`} rotation={[0, 0, angle]}>
            <mesh geometry={petalGeo} position={[0, 0.06, 0.12]} rotation={[0.62, 0, 0]} scale={0.56}>
              <meshPhysicalMaterial
                color="#EC4899"
                metalness={0.78}
                roughness={0.14}
                clearcoat={1}
                clearcoatRoughness={0.06}
                iridescence={0.9}
                iridescenceIOR={1.38}
                emissive="#701A75"
                emissiveIntensity={0.35}
                envMapIntensity={1.65}
              />
            </mesh>
          </group>
        ))}

        {/* Faceted liquid-chrome core */}
        <mesh position={[0, 0, 0.22]}>
          <icosahedronGeometry args={[0.2, 1]} />
          <meshPhysicalMaterial
            color="#EEF2FF"
            metalness={1}
            roughness={0.08}
            clearcoat={1}
            emissive="#00F0FF"
            emissiveIntensity={0.22}
            envMapIntensity={1.75}
          />
        </mesh>
      </group>
    </>
  );
}

export function JourneySculpturesCanvas({
  scrollProgress,
  reducedMotion = false,
}: JourneySculpturesProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
    >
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
        <JourneySculpturesRig scrollProgress={scrollProgress} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
