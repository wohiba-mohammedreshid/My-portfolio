import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

type SceneObjectsProps = {
  animate: boolean;
  compact: boolean;
};

function SceneObjects({ animate, compact }: SceneObjectsProps) {
  const groupRef = useRef<THREE.Group | null>(null);
  const coreRef = useRef<THREE.Mesh | null>(null);
  const elapsedRef = useRef(0);
  const particleCount = compact ? 20 : 64;
  const particlePositions = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);

    for (let index = 0; index < particleCount; index += 1) {
      const phi = Math.acos(1 - (2 * (index + 0.5)) / particleCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * index;
      const radius = 2.15 + (index % 5) * 0.06;

      positions[index * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[index * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[index * 3 + 2] = radius * Math.cos(phi);
    }

    return positions;
  }, [particleCount]);

  useFrame((state, delta) => {
    if (!animate || !groupRef.current) {
      return;
    }

    elapsedRef.current += delta;
    const pointerStrength = state.size.width < 600 ? 0.14 : 0.35;
    groupRef.current.rotation.y = THREE.MathUtils.damp(
      groupRef.current.rotation.y,
      state.pointer.x * pointerStrength,
      2,
      delta,
    );
    groupRef.current.rotation.x = THREE.MathUtils.damp(
      groupRef.current.rotation.x,
      state.pointer.y * pointerStrength * 0.72,
      2,
      delta,
    );
    groupRef.current.rotation.z = Math.sin(elapsedRef.current * 0.3) * 0.045;
    groupRef.current.position.y = Math.sin(elapsedRef.current * 0.8) * 0.055;
    if (coreRef.current) {
      const pulse = 1 + Math.sin(elapsedRef.current * 1.3) * 0.025;
      coreRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <group ref={groupRef}>
      <mesh ref={coreRef}>
        <sphereGeometry args={[1.15, compact ? 32 : 48, compact ? 32 : 48]} />
        <meshPhysicalMaterial
          color="#8b5cf6"
          emissive="#3b0764"
          emissiveIntensity={0.55}
          metalness={0.7}
          roughness={0.2}
          clearcoat={0.8}
          clearcoatRoughness={0.18}
        />
      </mesh>

      <mesh>
        <icosahedronGeometry args={[1.34, 1]} />
        <meshBasicMaterial
          color="#c4b5fd"
          wireframe
          transparent
          opacity={0.14}
        />
      </mesh>

      <mesh position={[1.55, 0.85, 0.15]} rotation={[0.45, 0.2, 0.8]}>
        <octahedronGeometry args={[0.42, 0]} />
        <meshStandardMaterial
          color="#67e8f9"
          emissive="#0891b2"
          emissiveIntensity={0.65}
          metalness={0.55}
          roughness={0.2}
        />
      </mesh>

      <mesh position={[-1.45, -0.95, 0.2]} rotation={[0.4, 0.7, 0.2]}>
        <dodecahedronGeometry args={[0.34, 0]} />
        <meshStandardMaterial
          color="#c4b5fd"
          emissive="#6d28d9"
          emissiveIntensity={0.55}
          metalness={0.6}
          roughness={0.25}
        />
      </mesh>

      <mesh rotation={[0.9, 0.1, 0.35]}>
        <torusGeometry args={[1.9, 0.009, 8, 120]} />
        <meshBasicMaterial color="#a78bfa" transparent opacity={0.7} />
      </mesh>
      <mesh rotation={[1.3, 0.8, -0.4]}>
        <torusGeometry args={[2.15, 0.006, 8, 120]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.48} />
      </mesh>

      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#c4b5fd"
          size={compact ? 0.035 : 0.028}
          transparent
          opacity={0.78}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  );
}

function Scene3D() {
  const [compact, setCompact] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [enable3D, setEnable3D] = useState(
    () =>
      window.matchMedia("(min-width: 768px)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const dpr = compact ? 1 : ([1, 1.25] as [number, number]);

  useEffect(() => {
    const compactQuery = window.matchMedia("(max-width: 720px)");
    const desktopQuery = window.matchMedia("(min-width: 768px)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreferences = () => {
      setCompact(compactQuery.matches);
      setReducedMotion(motionQuery.matches);
      setEnable3D(desktopQuery.matches && !motionQuery.matches);
    };

    updatePreferences();
    compactQuery.addEventListener("change", updatePreferences);
    desktopQuery.addEventListener("change", updatePreferences);
    motionQuery.addEventListener("change", updatePreferences);

    return () => {
      compactQuery.removeEventListener("change", updatePreferences);
      desktopQuery.removeEventListener("change", updatePreferences);
      motionQuery.removeEventListener("change", updatePreferences);
    };
  }, []);

  if (!enable3D) return null;

  return (
    <Canvas
      aria-hidden="true"
      camera={{ position: [0, 0, 6.4], fov: 36 }}
      dpr={dpr}
      frameloop={reducedMotion ? "demand" : "always"}
      gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
      className="scene-canvas"
      fallback={<div className="scene-static-fallback" aria-hidden="true" />}
      eventSource={document.body}
      eventPrefix="client"
    >
      <ambientLight intensity={0.8} />
      <pointLight color="#a855f7" intensity={30} position={[3, 2, 4]} />
      <pointLight color="#22d3ee" intensity={18} position={[-3, -2, 2]} />
      <SceneObjects animate={!reducedMotion} compact={compact} />
    </Canvas>
  );
}

export default Scene3D;
