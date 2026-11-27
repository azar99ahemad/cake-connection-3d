"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
  OrbitControls,
  Sparkles,
} from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

export type CakeTheme = "choco-berry" | "rose-chantilly" | "royal-truffle";

const CAKE_PALETTES: Record<
  CakeTheme,
  {
    bottomTier: string;
    drip: string;
    midTier: string;
    topCream: string;
    piping: string;
    macaronA: string;
    macaronB: string;
  }
> = {
  "choco-berry": {
    bottomTier: "#361a10",
    drip: "#1e0b05",
    midTier: "#f3c1ca",
    topCream: "#fff7ee",
    piping: "#fff3e6",
    macaronA: "#f2a7b5",
    macaronB: "#f6d7b0",
  },
  "rose-chantilly": {
    bottomTier: "#f4cbd2",
    drip: "#fff6ee",
    midTier: "#fff8f0",
    topCream: "#fbe2e6",
    piping: "#ffffff",
    macaronA: "#e88fa0",
    macaronB: "#d9b99b",
  },
  "royal-truffle": {
    bottomTier: "#24110a",
    drip: "#120704",
    midTier: "#4a2517",
    topCream: "#e8c488",
    piping: "#d9a95c",
    macaronA: "#c89b54",
    macaronB: "#3d1e12",
  },
};

function Strawberry({
  position,
  rotation = [0, 0, 0],
  scale = 1,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
}) {
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh castShadow>
        <coneGeometry args={[0.135, 0.27, 20]} />
        <meshPhysicalMaterial
          color="#c91f38"
          roughness={0.22}
          clearcoat={0.85}
          clearcoatRoughness={0.14}
        />
      </mesh>
      <mesh position={[0, 0.135, 0]} castShadow>
        <sphereGeometry args={[0.132, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshPhysicalMaterial
          color="#c91f38"
          roughness={0.22}
          clearcoat={0.85}
        />
      </mesh>
      <mesh position={[0, 0.19, 0]} rotation={[0.15, 0, 0]}>
        <coneGeometry args={[0.11, 0.06, 6]} />
        <meshStandardMaterial color="#2d6e34" roughness={0.55} />
      </mesh>
    </group>
  );
}

function Cherry({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  return (
    <group position={position} scale={scale}>
      <mesh castShadow>
        <sphereGeometry args={[0.095, 20, 20]} />
        <meshPhysicalMaterial
          color="#78091b"
          roughness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.05}
        />
      </mesh>
      <mesh position={[0.02, 0.14, 0]} rotation={[0, 0, -0.25]}>
        <cylinderGeometry args={[0.007, 0.009, 0.18, 8]} />
        <meshStandardMaterial color="#3c6e2c" roughness={0.65} />
      </mesh>
    </group>
  );
}

function FrenchMacaron({
  position,
  rotation = [0, 0, 0],
  color = "#f2a7b5",
  scale = 1,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  color?: string;
  scale?: number;
}) {
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh position={[0, 0.055, 0]} castShadow>
        <cylinderGeometry args={[0.17, 0.19, 0.065, 24]} />
        <meshPhysicalMaterial color={color} roughness={0.38} clearcoat={0.25} />
      </mesh>
      <mesh position={[0, 0.01, 0]}>
        <cylinderGeometry args={[0.175, 0.175, 0.04, 24]} />
        <meshStandardMaterial color="#fff7ec" roughness={0.5} />
      </mesh>
      <mesh position={[0, -0.035, 0]} castShadow>
        <cylinderGeometry args={[0.19, 0.165, 0.06, 24]} />
        <meshPhysicalMaterial color={color} roughness={0.38} clearcoat={0.25} />
      </mesh>
    </group>
  );
}

function PetitGateauPastry({
  position,
  rotation = [0, 0, 0],
  scale = 1,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
}) {
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh position={[0, -0.09, 0]} castShadow>
        <boxGeometry args={[0.32, 0.08, 0.24]} />
        <meshStandardMaterial color="#2f160c" roughness={0.65} />
      </mesh>
      <mesh position={[0, 0, 0]} castShadow>
        <boxGeometry args={[0.32, 0.09, 0.24]} />
        <meshPhysicalMaterial color="#f3bcc7" roughness={0.4} clearcoat={0.2} />
      </mesh>
      <mesh position={[0, 0.08, 0]} castShadow>
        <boxGeometry args={[0.33, 0.06, 0.25]} />
        <meshPhysicalMaterial color="#1d0b05" roughness={0.12} clearcoat={1} />
      </mesh>
      <mesh position={[0.04, 0.14, 0]}>
        <sphereGeometry args={[0.055, 14, 14]} />
        <meshStandardMaterial color="#fff9f2" roughness={0.45} />
      </mesh>
      <Cherry position={[-0.04, 0.17, 0]} scale={0.55} />
    </group>
  );
}

function ChocolateCurl({
  position,
  rotation = [0, 0, 0],
  scale = 1,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
}) {
  return (
    <mesh position={position} rotation={rotation} scale={scale} castShadow>
      <cylinderGeometry args={[0.08, 0.11, 0.34, 16, 1, true, 0, Math.PI * 1.15]} />
      <meshPhysicalMaterial
        color="#271209"
        roughness={0.22}
        clearcoat={0.6}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

function InteractiveCandle({
  position,
  lit,
  onToggle,
}: {
  position: [number, number, number];
  lit: boolean;
  onToggle: () => void;
}) {
  const flameRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    document.body.style.cursor = hovered ? "pointer" : "auto";
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [hovered]);

  useFrame(({ clock }) => {
    if (flameRef.current && lit) {
      const t = clock.getElapsedTime();
      flameRef.current.scale.y = 1 + Math.sin(t * 9 + position[0] * 4) * 0.14;
      flameRef.current.scale.x = 1 + Math.cos(t * 7 + position[2] * 3) * 0.08;
    }
  });

  return (
    <group
      position={position}
      scale={hovered ? 1.14 : 1}
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      <mesh castShadow position={[0, 0.21, 0]}>
        <cylinderGeometry args={[0.028, 0.032, 0.42, 16]} />
        <meshPhysicalMaterial
          color="#f7e5cb"
          roughness={0.26}
          metalness={0.45}
          clearcoat={0.6}
        />
      </mesh>
      <mesh position={[0, 0.44, 0]}>
        <cylinderGeometry args={[0.004, 0.004, 0.05, 6]} />
        <meshStandardMaterial color="#222" />
      </mesh>
      {lit && (
        <mesh ref={flameRef} position={[0, 0.51, 0]}>
          <coneGeometry args={[0.032, 0.11, 12]} />
          <meshStandardMaterial
            color="#ffc266"
            emissive="#ff8800"
            emissiveIntensity={3.2}
            roughness={0.1}
          />
        </mesh>
      )}
    </group>
  );
}

function InteractivePastryWrapper({
  children,
  depth = 0.25,
}: {
  children: React.ReactNode;
  depth?: number;
}) {
  const ref = useRef<THREE.Group>(null);
  const { pointer } = useThree();
  const [hovered, setHovered] = useState(false);

  useFrame((_, delta) => {
    if (!ref.current) return;
    const targetScale = hovered ? 1.24 : 1;
    ref.current.scale.setScalar(
      THREE.MathUtils.lerp(ref.current.scale.x, targetScale, 0.12)
    );
    ref.current.position.x = THREE.MathUtils.lerp(
      ref.current.position.x,
      pointer.x * depth,
      0.06
    );
    ref.current.position.y = THREE.MathUtils.lerp(
      ref.current.position.y,
      pointer.y * depth,
      0.06
    );
    if (hovered) {
      ref.current.rotation.y += delta * 2.2;
    }
  });

  return (
    <group
      ref={ref}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      {children}
    </group>
  );
}

function LuxuryCake({
  reducedMotion,
  theme,
  litCandles,
  onToggleCandle,
  offsetX = 0,
}: {
  reducedMotion: boolean;
  theme: CakeTheme;
  litCandles: boolean[];
  onToggleCandle: (idx: number) => void;
  offsetX?: number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();
  const [bounce, setBounce] = useState(0);
  const palette = CAKE_PALETTES[theme];

  const dripAngles = useMemo(
    () => Array.from({ length: 18 }, (_, i) => (i / 18) * Math.PI * 2),
    []
  );
  const baseRosettes = useMemo(
    () => Array.from({ length: 22 }, (_, i) => (i / 22) * Math.PI * 2),
    []
  );
  const midPearls = useMemo(
    () => Array.from({ length: 18 }, (_, i) => (i / 18) * Math.PI * 2),
    []
  );
  const topSwirls = useMemo(
    () => Array.from({ length: 12 }, (_, i) => (i / 12) * Math.PI * 2),
    []
  );

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    if (!reducedMotion) {
      groupRef.current.rotation.y += delta * 0.18;
      const targetX = pointer.y * 0.14;
      const targetZ = -pointer.x * 0.1;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetX,
        0.05
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        targetZ,
        0.05
      );
    }
    if (bounce > 0.001) {
      setBounce((b) => b * 0.88);
    }
    const s = 1 + bounce * 0.06;
    groupRef.current.scale.set(s, s, s);
  });

  const anyLit = litCandles.some(Boolean);

  return (
    <group
      ref={groupRef}
      position={[offsetX, -0.25, 0]}
      scale={1 + bounce * 0.06}
      onClick={() => setBounce(1)}
    >
      {/* Porcelain & Brushed Gold Pedestal */}
      <mesh position={[0, -0.94, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[1.68, 1.75, 0.11, 56]} />
        <meshPhysicalMaterial
          color="#fffaf3"
          roughness={0.12}
          clearcoat={0.95}
          metalness={0.04}
        />
      </mesh>
      <mesh position={[0, -0.99, 0]}>
        <cylinderGeometry args={[1.71, 1.71, 0.03, 56]} />
        <meshStandardMaterial color="#cfa058" metalness={0.88} roughness={0.18} />
      </mesh>
      <mesh position={[0, -1.27, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.54, 0.56, 36]} />
        <meshStandardMaterial color="#cfa058" metalness={0.84} roughness={0.22} />
      </mesh>

      {/* Bottom Tier */}
      <mesh position={[0, -0.44, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.34, 1.38, 0.88, 56]} />
        <meshPhysicalMaterial
          color={palette.bottomTier}
          roughness={0.3}
          clearcoat={0.4}
          clearcoatRoughness={0.25}
        />
      </mesh>

      {/* Gold Leaf Accents */}
      {[0.4, 2.2, 4.1].map((angle, i) => (
        <mesh
          key={`gold-leaf-${i}`}
          position={[Math.cos(angle) * 1.36, -0.45, Math.sin(angle) * 1.36]}
          rotation={[0, -angle, 0.25]}
        >
          <boxGeometry args={[0.02, 0.24, 0.16]} />
          <meshStandardMaterial color="#e0b462" metalness={0.92} roughness={0.15} />
        </mesh>
      ))}

      {/* Glossy Drip Collar */}
      <mesh position={[0, 0.0, 0]} castShadow>
        <cylinderGeometry args={[1.35, 1.35, 0.08, 56]} />
        <meshPhysicalMaterial
          color={palette.drip}
          roughness={0.08}
          clearcoat={1}
          clearcoatRoughness={0.06}
        />
      </mesh>
      {dripAngles.map((angle, idx) => {
        const r = 1.345;
        const h = 0.18 + ((idx * 7) % 4) * 0.09;
        return (
          <mesh
            key={`drip-${idx}`}
            position={[Math.cos(angle) * r, -0.02 - h / 2, Math.sin(angle) * r]}
          >
            <capsuleGeometry args={[0.038, h, 6, 10]} />
            <meshPhysicalMaterial
              color={palette.drip}
              roughness={0.08}
              clearcoat={1}
              clearcoatRoughness={0.06}
            />
          </mesh>
        );
      })}

      {/* Piped Base Rosettes */}
      {baseRosettes.map((angle, idx) => (
        <mesh
          key={`base-ros-${idx}`}
          position={[Math.cos(angle) * 1.42, -0.82, Math.sin(angle) * 1.42]}
          castShadow
        >
          <sphereGeometry args={[0.085, 14, 14]} />
          <meshStandardMaterial color={palette.piping} roughness={0.5} />
        </mesh>
      ))}

      {/* Middle Tier */}
      <mesh position={[0, 0.39, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.96, 1.0, 0.72, 56]} />
        <meshPhysicalMaterial
          color={palette.midTier}
          roughness={0.38}
          clearcoat={0.28}
        />
      </mesh>

      {/* Gold Seam Band */}
      <mesh position={[0, 0.06, 0]}>
        <cylinderGeometry args={[1.01, 1.01, 0.055, 56]} />
        <meshStandardMaterial color="#d8ad62" metalness={0.9} roughness={0.18} />
      </mesh>

      {/* Piped Mid-Tier Pearls */}
      {midPearls.map((angle, idx) => (
        <mesh
          key={`mid-pearl-${idx}`}
          position={[Math.cos(angle) * 0.96, 0.76, Math.sin(angle) * 0.96]}
          castShadow
        >
          <sphereGeometry args={[0.068, 12, 12]} />
          <meshStandardMaterial color={palette.piping} roughness={0.48} />
        </mesh>
      ))}

      {/* Top Tier */}
      <mesh position={[0, 0.92, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.62, 0.65, 0.38, 48]} />
        <meshPhysicalMaterial
          color={palette.topCream}
          roughness={0.42}
          clearcoat={0.22}
        />
      </mesh>

      {/* Top Swirls */}
      {topSwirls.map((angle, idx) => (
        <mesh
          key={`top-swirl-${idx}`}
          position={[Math.cos(angle) * 0.54, 1.13, Math.sin(angle) * 0.54]}
          castShadow
        >
          <coneGeometry args={[0.075, 0.14, 12]} />
          <meshStandardMaterial color={palette.piping} roughness={0.45} />
        </mesh>
      ))}

      {/* Artisanal Top Garnishes */}
      <FrenchMacaron
        position={[0.74, 0.85, 0.3]}
        rotation={[0.25, 0.4, -0.3]}
        color={palette.macaronA}
        scale={0.95}
      />
      <FrenchMacaron
        position={[-0.72, 0.85, -0.32]}
        rotation={[-0.2, 0.8, 0.25]}
        color={palette.macaronB}
        scale={0.9}
      />
      <Strawberry position={[0.25, 1.2, 0.22]} rotation={[0.25, 0.5, -0.2]} scale={0.9} />
      <Strawberry position={[-0.28, 1.19, 0.16]} rotation={[-0.2, 1.1, 0.25]} scale={0.85} />
      <Cherry position={[0.04, 1.18, -0.32]} scale={0.95} />
      <Cherry position={[0.35, 1.17, -0.14]} scale={0.85} />
      <ChocolateCurl position={[-0.22, 1.24, -0.22]} rotation={[0.2, 0.6, -0.25]} />
      <ChocolateCurl position={[0.18, 1.23, 0.02]} rotation={[-0.15, -0.4, 0.2]} scale={0.85} />

      {/* Three Interactive Candles (Click to blow out / relight) */}
      <InteractiveCandle
        position={[0, 1.1, 0]}
        lit={litCandles[0]}
        onToggle={() => onToggleCandle(0)}
      />
      <InteractiveCandle
        position={[-0.16, 1.1, -0.07]}
        lit={litCandles[1]}
        onToggle={() => onToggleCandle(1)}
      />
      <InteractiveCandle
        position={[0.16, 1.1, -0.05]}
        lit={litCandles[2]}
        onToggle={() => onToggleCandle(2)}
      />

      {anyLit && (
        <pointLight position={[0, 1.85, 0]} intensity={1.15} distance={4.5} color="#ffbe6b" />
      )}
    </group>
  );
}

function FloatingPastries({
  reducedMotion,
  isMobile,
  theme,
  offsetX = 0,
}: {
  reducedMotion: boolean;
  isMobile: boolean;
  theme: CakeTheme;
  offsetX?: number;
}) {
  if (reducedMotion) return null;
  const palette = CAKE_PALETTES[theme];

  return (
    <group position={[offsetX, 0, 0]}>
      <InteractivePastryWrapper depth={0.35}>
        <Float speed={1.5} rotationIntensity={0.65} floatIntensity={0.85}>
          <FrenchMacaron
            position={[-2.15, 0.95, -0.35]}
            rotation={[0.4, 0.3, 0.4]}
            color={palette.macaronA}
            scale={1.25}
          />
        </Float>
      </InteractivePastryWrapper>

      <InteractivePastryWrapper depth={0.4}>
        <Float speed={1.7} rotationIntensity={0.7} floatIntensity={0.95}>
          <Strawberry position={[2.25, 0.7, 0.35]} rotation={[-0.3, 0.8, -0.4]} scale={1.1} />
        </Float>
      </InteractivePastryWrapper>

      <InteractivePastryWrapper depth={0.3}>
        <Float speed={1.35} rotationIntensity={0.55} floatIntensity={0.75}>
          <PetitGateauPastry
            position={[2.0, -0.55, -0.4]}
            rotation={[0.2, -0.5, 0.15]}
            scale={1.05}
          />
        </Float>
      </InteractivePastryWrapper>

      {!isMobile && (
        <>
          <InteractivePastryWrapper depth={0.42}>
            <Float speed={1.6} rotationIntensity={0.8} floatIntensity={0.9}>
              <FrenchMacaron
                position={[-1.95, -0.5, 0.55]}
                rotation={[-0.3, 0.9, 0.3]}
                color={palette.macaronB}
                scale={1.15}
              />
            </Float>
          </InteractivePastryWrapper>
          <InteractivePastryWrapper depth={0.32}>
            <Float speed={1.45} rotationIntensity={0.6} floatIntensity={0.8}>
              <Cherry position={[-1.55, 1.45, 0.55]} scale={1.1} />
            </Float>
          </InteractivePastryWrapper>
          <InteractivePastryWrapper depth={0.36}>
            <Float speed={1.8} rotationIntensity={0.75} floatIntensity={1.0}>
              <ChocolateCurl position={[1.7, 1.4, -0.55]} rotation={[-0.3, -0.6, 0.4]} scale={1.1} />
            </Float>
          </InteractivePastryWrapper>
        </>
      )}

      <Sparkles
        count={isMobile ? 22 : 48}
        scale={[5.6, 4.0, 4]}
        size={2.2}
        speed={0.35}
        opacity={0.55}
        color="#d4a95e"
      />
    </group>
  );
}

function CameraViewOffset({ isMobile }: { isMobile: boolean }) {
  const { camera, size } = useThree();

  useEffect(() => {
    if (isMobile) {
      camera.clearViewOffset();
    } else {
      camera.setViewOffset(
        size.width,
        size.height,
        -size.width * 0.23,
        0,
        size.width,
        size.height
      );
    }
    camera.updateProjectionMatrix();
    return () => {
      camera.clearViewOffset();
      camera.updateProjectionMatrix();
    };
  }, [camera, size.width, size.height, isMobile]);

  return null;
}

function ScrollCameraRig({ triggerId }: { triggerId: string }) {
  const { camera } = useThree();

  useEffect(() => {
    const el = document.getElementById(triggerId);
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.to(camera.position, {
        z: 8.2,
        y: 2.1,
        x: 0.4,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: 1.2,
        },
      });
    });

    return () => ctx.revert();
  }, [camera, triggerId]);

  return null;
}

export default function HeroCakeCanvas({
  triggerId = "hero-section",
  theme = "choco-berry",
}: {
  triggerId?: string;
  theme?: CakeTheme;
}) {
  const [webglSupported, setWebglSupported] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [litCandles, setLitCandles] = useState([true, true, true]);

  const handleToggleCandle = (idx: number) => {
    setLitCandles((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      if (!gl) setWebglSupported(false);
    } catch {
      setWebglSupported(false);
    }
    setReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
    setIsMobile(window.innerWidth < 768);
  }, []);

  if (!webglSupported) {
    return (
      <div className="relative w-full h-full flex items-center justify-center">
        <Image
          src="https://www.cakeconnection.in/images/hero-cake.png"
          alt="Cake Connection Signature Celebration Cake"
          width={520}
          height={520}
          className="object-contain drop-shadow-2xl"
          priority
        />
      </div>
    );
  }

  return (
    <Suspense
      fallback={
        <div className="w-full h-full flex items-center justify-center">
          <div className="w-56 h-56 rounded-full bg-pastel-pink/30 animate-pulse blur-xl" />
        </div>
      }
    >
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{ position: [0, 1.15, 7.2], fov: 38 }}
        gl={{ antialias: true, powerPreference: "high-performance", alpha: true }}
        className="w-full h-full cursor-grab active:cursor-grabbing"
      >
        <CameraViewOffset isMobile={isMobile} />
        <ambientLight intensity={0.68} color="#fff6ec" />
        <directionalLight
          position={[4, 6.5, 4]}
          intensity={1.7}
          color="#fffaf0"
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <spotLight
          position={[-4, 4, -2]}
          angle={0.45}
          penumbra={0.8}
          intensity={1.15}
          color="#f5d0d6"
        />

        <Environment preset="studio" environmentIntensity={0.55} />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping
          dampingFactor={0.06}
          rotateSpeed={0.75}
          target={[0, -0.1, 0]}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 2.05}
        />

        <group scale={0.8}>
          <LuxuryCake
            reducedMotion={reducedMotion}
            theme={theme}
            litCandles={litCandles}
            onToggleCandle={handleToggleCandle}
            offsetX={0}
          />
          <FloatingPastries
            reducedMotion={reducedMotion}
            isMobile={isMobile}
            theme={theme}
            offsetX={0}
          />
        </group>
        <ScrollCameraRig triggerId={triggerId} />

        <ContactShadows
          position={[0, -1.52, 0]}
          opacity={0.35}
          scale={8.5}
          blur={2.4}
          far={4}
          color="#2c1810"
        />
      </Canvas>
    </Suspense>
  );
}
