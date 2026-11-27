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
    bottomTier: "#33170d",
    drip: "#1a0904",
    midTier: "#f2bfc8",
    topCream: "#fff7ee",
    piping: "#fff3e6",
    macaronA: "#f0a3b2",
    macaronB: "#f3d2aa",
  },
  "rose-chantilly": {
    bottomTier: "#f3c7cf",
    drip: "#fff6ee",
    midTier: "#fff8f0",
    topCream: "#fbe2e6",
    piping: "#ffffff",
    macaronA: "#e68b9d",
    macaronB: "#d9b99b",
  },
  "royal-truffle": {
    bottomTier: "#220f08",
    drip: "#100603",
    midTier: "#452113",
    topCream: "#e8c488",
    piping: "#dbb068",
    macaronA: "#c89b54",
    macaronB: "#3a1b10",
  },
};

function usePatisserieTextures() {
  return useMemo(() => {
    if (typeof document === "undefined") {
      return { frostingBump: null, marbleMap: null, berryMap: null };
    }

    // 1. Subtle palette-knife buttercream / ganache bump map
    const frostCanvas = document.createElement("canvas");
    frostCanvas.width = 256;
    frostCanvas.height = 256;
    const fCtx = frostCanvas.getContext("2d");
    if (fCtx) {
      fCtx.fillStyle = "#808080";
      fCtx.fillRect(0, 0, 256, 256);
      for (let y = 0; y < 256; y += 3) {
        const shade = 118 + Math.floor(Math.sin(y * 0.25) * 14 + (Math.random() - 0.5) * 16);
        fCtx.fillStyle = `rgb(${shade},${shade},${shade})`;
        fCtx.fillRect(0, y, 256, 2);
      }
      for (let i = 0; i < 400; i++) {
        const x = Math.random() * 256;
        const y = Math.random() * 256;
        const v = 115 + Math.floor(Math.random() * 30);
        fCtx.fillStyle = `rgba(${v},${v},${v},0.35)`;
        fCtx.fillRect(x, y, 8 + Math.random() * 18, 1.5);
      }
    }
    const frostingBump = new THREE.CanvasTexture(frostCanvas);
    frostingBump.wrapS = frostingBump.wrapT = THREE.RepeatWrapping;
    frostingBump.repeat.set(3, 2);

    // 2. Carrara marble stand texture
    const marbleCanvas = document.createElement("canvas");
    marbleCanvas.width = 256;
    marbleCanvas.height = 256;
    const mCtx = marbleCanvas.getContext("2d");
    if (mCtx) {
      mCtx.fillStyle = "#fcf8f2";
      mCtx.fillRect(0, 0, 256, 256);
      mCtx.strokeStyle = "rgba(180, 165, 150, 0.22)";
      mCtx.lineWidth = 1.5;
      for (let i = 0; i < 14; i++) {
        mCtx.beginPath();
        let x = Math.random() * 256;
        let y = 0;
        mCtx.moveTo(x, y);
        while (y < 256) {
          y += 16;
          x += (Math.random() - 0.5) * 28;
          mCtx.lineTo(x, y);
        }
        mCtx.stroke();
      }
    }
    const marbleMap = new THREE.CanvasTexture(marbleCanvas);

    // 3. Strawberry skin + golden seeds texture
    const berryCanvas = document.createElement("canvas");
    berryCanvas.width = 128;
    berryCanvas.height = 128;
    const bCtx = berryCanvas.getContext("2d");
    if (bCtx) {
      const grad = bCtx.createLinearGradient(0, 0, 0, 128);
      grad.addColorStop(0, "#d9223c");
      grad.addColorStop(0.6, "#b8142b");
      grad.addColorStop(1, "#8f0d1f");
      bCtx.fillStyle = grad;
      bCtx.fillRect(0, 0, 128, 128);
      bCtx.fillStyle = "#f7d58b";
      for (let y = 8; y < 120; y += 10) {
        const offset = (y / 10) % 2 === 0 ? 0 : 6;
        for (let x = 6 + offset; x < 122; x += 12) {
          bCtx.beginPath();
          bCtx.ellipse(x, y, 1.3, 2, 0, 0, Math.PI * 2);
          bCtx.fill();
        }
      }
    }
    const berryMap = new THREE.CanvasTexture(berryCanvas);

    return { frostingBump, marbleMap, berryMap };
  }, []);
}

function Strawberry({
  position,
  rotation = [0, 0, 0],
  scale = 1,
  berryMap,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  berryMap?: THREE.Texture | null;
}) {
  const leafAngles = [0, 1.25, 2.5, 3.75, 5.0];
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh castShadow>
        <coneGeometry args={[0.13, 0.25, 22]} />
        <meshPhysicalMaterial
          map={berryMap || undefined}
          color={berryMap ? "#ffffff" : "#c91f38"}
          roughness={0.22}
          clearcoat={0.9}
          clearcoatRoughness={0.12}
        />
      </mesh>
      <mesh position={[0, 0.125, 0]} castShadow>
        <sphereGeometry args={[0.128, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshPhysicalMaterial
          map={berryMap || undefined}
          color={berryMap ? "#ffffff" : "#c91f38"}
          roughness={0.22}
          clearcoat={0.9}
        />
      </mesh>
      {/* 5-leaf green calyx */}
      {leafAngles.map((a, idx) => (
        <mesh
          key={idx}
          position={[Math.cos(a) * 0.055, 0.18, Math.sin(a) * 0.055]}
          rotation={[0.35 * Math.sin(a), -a, -0.35 * Math.cos(a)]}
        >
          <coneGeometry args={[0.032, 0.09, 5]} />
          <meshStandardMaterial color="#2f7036" roughness={0.5} />
        </mesh>
      ))}
    </group>
  );
}

function Blueberry({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  return (
    <group position={position} scale={scale}>
      <mesh castShadow>
        <sphereGeometry args={[0.062, 16, 16]} />
        <meshPhysicalMaterial
          color="#262e54"
          roughness={0.48}
          clearcoat={0.25}
          sheen={0.6}
          sheenColor="#8a96c7"
        />
      </mesh>
      <mesh position={[0, 0.055, 0]}>
        <torusGeometry args={[0.018, 0.006, 6, 12]} />
        <meshStandardMaterial color="#1a1f3a" roughness={0.6} />
      </mesh>
    </group>
  );
}

function MintLeaf({
  position,
  rotation = [0, 0, 0],
  scale = 1,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
}) {
  return (
    <mesh position={position} rotation={rotation} scale={[scale, scale * 0.25, scale * 1.6]} castShadow>
      <sphereGeometry args={[0.08, 12, 10]} />
      <meshPhysicalMaterial color="#2e6f3a" roughness={0.42} clearcoat={0.25} />
    </mesh>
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
        <sphereGeometry args={[0.092, 20, 20]} />
        <meshPhysicalMaterial
          color="#6e0717"
          roughness={0.08}
          clearcoat={1}
          clearcoatRoughness={0.04}
        />
      </mesh>
      <mesh position={[0.02, 0.14, 0]} rotation={[0, 0, -0.25]}>
        <cylinderGeometry args={[0.006, 0.008, 0.18, 8]} />
        <meshStandardMaterial color="#3c6e2c" roughness={0.6} />
      </mesh>
    </group>
  );
}

function WhippedSwirl({
  position,
  color,
  scale = 1,
}: {
  position: [number, number, number];
  color: string;
  scale?: number;
}) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[0.055, 0.028, 10, 18]} />
        <meshStandardMaterial color={color} roughness={0.42} />
      </mesh>
      <mesh position={[0, 0.032, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[0.034, 0.022, 10, 16]} />
        <meshStandardMaterial color={color} roughness={0.42} />
      </mesh>
      <mesh position={[0, 0.065, 0]} castShadow>
        <coneGeometry args={[0.024, 0.05, 10]} />
        <meshStandardMaterial color={color} roughness={0.42} />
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
      <mesh position={[0, 0.052, 0]} castShadow>
        <sphereGeometry args={[0.175, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.48]} />
        <meshPhysicalMaterial color={color} roughness={0.34} clearcoat={0.28} />
      </mesh>
      {/* Ruffled almond foot */}
      <mesh position={[0, 0.03, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.165, 0.016, 8, 24]} />
        <meshStandardMaterial color={color} roughness={0.7} />
      </mesh>
      {/* Buttercream filling */}
      <mesh position={[0, 0.01, 0]}>
        <cylinderGeometry args={[0.168, 0.168, 0.036, 24]} />
        <meshStandardMaterial color="#fff8ef" roughness={0.48} />
      </mesh>
      <mesh position={[0, -0.01, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.165, 0.016, 8, 24]} />
        <meshStandardMaterial color={color} roughness={0.7} />
      </mesh>
      <mesh position={[0, -0.032, 0]} rotation={[Math.PI, 0, 0]} castShadow>
        <sphereGeometry args={[0.175, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.48]} />
        <meshPhysicalMaterial color={color} roughness={0.34} clearcoat={0.28} />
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
        <meshPhysicalMaterial color="#1d0b05" roughness={0.1} clearcoat={1} />
      </mesh>
      <WhippedSwirl position={[0.05, 0.12, 0]} color="#fff9f2" scale={0.65} />
      <Cherry position={[-0.05, 0.16, 0]} scale={0.55} />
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
      <cylinderGeometry args={[0.075, 0.105, 0.34, 18, 1, true, 0, Math.PI * 1.18]} />
      <meshPhysicalMaterial
        color="#241008"
        roughness={0.2}
        clearcoat={0.65}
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
      <mesh castShadow position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.026, 0.03, 0.4, 16]} />
        <meshPhysicalMaterial
          color="#f7e5cb"
          roughness={0.26}
          metalness={0.45}
          clearcoat={0.6}
        />
      </mesh>
      <mesh position={[0, 0.42, 0]}>
        <cylinderGeometry args={[0.004, 0.004, 0.05, 6]} />
        <meshStandardMaterial color="#222" />
      </mesh>
      {lit && (
        <mesh ref={flameRef} position={[0, 0.49, 0]}>
          <coneGeometry args={[0.03, 0.1, 12]} />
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
  const { frostingBump, marbleMap, berryMap } = usePatisserieTextures();

  const dripAngles = useMemo(
    () => Array.from({ length: 20 }, (_, i) => (i / 20) * Math.PI * 2),
    []
  );
  const baseSwirls = useMemo(
    () => Array.from({ length: 20 }, (_, i) => (i / 20) * Math.PI * 2),
    []
  );
  const midPearls = useMemo(
    () => Array.from({ length: 22 }, (_, i) => (i / 22) * Math.PI * 2),
    []
  );
  const topSwirls = useMemo(
    () => Array.from({ length: 10 }, (_, i) => (i / 10) * Math.PI * 2),
    []
  );

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    if (!reducedMotion) {
      groupRef.current.rotation.y += delta * 0.16;
      const targetX = pointer.y * 0.13;
      const targetZ = -pointer.x * 0.09;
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
  });

  const anyLit = litCandles.some(Boolean);

  return (
    <group
      ref={groupRef}
      position={[offsetX, -0.25, 0]}
      scale={1 + bounce * 0.06}
      onClick={() => setBounce(1)}
    >
      {/* Carrara Marble & Brushed Gold Pedestal */}
      <mesh position={[0, -0.94, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[1.68, 1.75, 0.11, 56]} />
        <meshPhysicalMaterial
          map={marbleMap || undefined}
          color="#fffaf3"
          roughness={0.14}
          clearcoat={0.95}
          metalness={0.03}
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

      {/* Bottom Tier with Palette-Knife Frosting Texture */}
      <mesh position={[0, -0.44, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.34, 1.38, 0.88, 56]} />
        <meshPhysicalMaterial
          color={palette.bottomTier}
          bumpMap={frostingBump || undefined}
          bumpScale={0.015}
          roughness={0.34}
          clearcoat={0.35}
          clearcoatRoughness={0.28}
        />
      </mesh>

      {/* Gold Leaf Foil Accents */}
      {[0.4, 2.2, 4.1].map((angle, i) => (
        <mesh
          key={`gold-leaf-${i}`}
          position={[Math.cos(angle) * 1.365, -0.45, Math.sin(angle) * 1.365]}
          rotation={[0, -angle, 0.25]}
        >
          <boxGeometry args={[0.016, 0.22, 0.14]} />
          <meshStandardMaterial color="#e0b462" metalness={0.94} roughness={0.14} />
        </mesh>
      ))}

      {/* Glossy Mirror-Glaze Drip Collar + Teardrop Beads */}
      <mesh position={[0, 0.0, 0]} castShadow>
        <cylinderGeometry args={[1.35, 1.35, 0.08, 56]} />
        <meshPhysicalMaterial
          color={palette.drip}
          roughness={0.06}
          clearcoat={1}
          clearcoatRoughness={0.05}
        />
      </mesh>
      {dripAngles.map((angle, idx) => {
        const r = 1.345;
        const h = 0.16 + ((idx * 7) % 5) * 0.08;
        const x = Math.cos(angle) * r;
        const z = Math.sin(angle) * r;
        return (
          <group key={`drip-${idx}`}>
            <mesh position={[x, -0.02 - h / 2, z]}>
              <cylinderGeometry args={[0.032, 0.038, h, 10]} />
              <meshPhysicalMaterial
                color={palette.drip}
                roughness={0.06}
                clearcoat={1}
              />
            </mesh>
            <mesh position={[x, -0.02 - h, z]}>
              <sphereGeometry args={[0.044, 12, 12]} />
              <meshPhysicalMaterial
                color={palette.drip}
                roughness={0.06}
                clearcoat={1}
              />
            </mesh>
          </group>
        );
      })}

      {/* Sculpted Whipped Cream Swirls around Base */}
      {baseSwirls.map((angle, idx) => (
        <WhippedSwirl
          key={`base-swirl-${idx}`}
          position={[Math.cos(angle) * 1.43, -0.84, Math.sin(angle) * 1.43]}
          color={palette.piping}
          scale={1.05}
        />
      ))}

      {/* Middle Tier */}
      <mesh position={[0, 0.39, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.96, 1.0, 0.72, 56]} />
        <meshPhysicalMaterial
          color={palette.midTier}
          bumpMap={frostingBump || undefined}
          bumpScale={0.012}
          roughness={0.4}
          clearcoat={0.22}
        />
      </mesh>

      {/* Gold Seam Band */}
      <mesh position={[0, 0.06, 0]}>
        <cylinderGeometry args={[1.01, 1.01, 0.048, 56]} />
        <meshStandardMaterial color="#d8ad62" metalness={0.9} roughness={0.18} />
      </mesh>

      {/* Piped Mid-Tier Pearls */}
      {midPearls.map((angle, idx) => (
        <mesh
          key={`mid-pearl-${idx}`}
          position={[Math.cos(angle) * 0.96, 0.76, Math.sin(angle) * 0.96]}
          castShadow
        >
          <sphereGeometry args={[0.06, 12, 12]} />
          <meshStandardMaterial color={palette.piping} roughness={0.46} />
        </mesh>
      ))}

      {/* Top Tier: Delicate Chantilly Crown */}
      <mesh position={[0, 0.92, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.62, 0.65, 0.38, 48]} />
        <meshPhysicalMaterial
          color={palette.topCream}
          bumpMap={frostingBump || undefined}
          bumpScale={0.01}
          roughness={0.42}
          clearcoat={0.2}
        />
      </mesh>

      {/* Sculpted Whipped Crown Swirls */}
      {topSwirls.map((angle, idx) => (
        <WhippedSwirl
          key={`top-swirl-${idx}`}
          position={[Math.cos(angle) * 0.53, 1.11, Math.sin(angle) * 0.53]}
          color={palette.piping}
          scale={0.85}
        />
      ))}

      {/* Artisanal Top Garnishes: Macarons, Strawberries, Blueberries, Cherries, Mint & Chocolate Curls */}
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
      <Strawberry
        position={[0.25, 1.2, 0.22]}
        rotation={[0.25, 0.5, -0.2]}
        scale={0.92}
        berryMap={berryMap}
      />
      <Strawberry
        position={[-0.28, 1.19, 0.16]}
        rotation={[-0.2, 1.1, 0.25]}
        scale={0.86}
        berryMap={berryMap}
      />
      <Blueberry position={[0.12, 1.16, 0.35]} scale={1.1} />
      <Blueberry position={[-0.14, 1.16, 0.34]} scale={0.95} />
      <Blueberry position={[0.32, 1.16, -0.02]} scale={1.0} />
      <MintLeaf position={[0.34, 1.16, 0.14]} rotation={[0.3, 0.6, 0.2]} scale={1.0} />
      <MintLeaf position={[-0.36, 1.16, 0.05]} rotation={[-0.2, -0.5, -0.3]} scale={0.9} />
      <Cherry position={[0.04, 1.18, -0.32]} scale={0.95} />
      <Cherry position={[0.35, 1.17, -0.14]} scale={0.85} />
      <ChocolateCurl position={[-0.22, 1.24, -0.22]} rotation={[0.2, 0.6, -0.25]} />
      <ChocolateCurl position={[0.18, 1.23, 0.02]} rotation={[-0.15, -0.4, 0.2]} scale={0.85} />

      {/* Three Interactive Candles */}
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
        <pointLight position={[0, 1.85, 0]} intensity={1.2} distance={4.5} color="#ffbe6b" />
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
  const { berryMap } = usePatisserieTextures();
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
            scale={1.2}
          />
        </Float>
      </InteractivePastryWrapper>

      <InteractivePastryWrapper depth={0.4}>
        <Float speed={1.7} rotationIntensity={0.7} floatIntensity={0.95}>
          <Strawberry
            position={[2.25, 0.7, 0.35]}
            rotation={[-0.3, 0.8, -0.4]}
            scale={1.05}
            berryMap={berryMap}
          />
        </Float>
      </InteractivePastryWrapper>

      <InteractivePastryWrapper depth={0.3}>
        <Float speed={1.35} rotationIntensity={0.55} floatIntensity={0.75}>
          <PetitGateauPastry
            position={[2.0, -0.55, -0.4]}
            rotation={[0.2, -0.5, 0.15]}
            scale={1.0}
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
                scale={1.1}
              />
            </Float>
          </InteractivePastryWrapper>
          <InteractivePastryWrapper depth={0.32}>
            <Float speed={1.45} rotationIntensity={0.6} floatIntensity={0.8}>
              <Cherry position={[-1.55, 1.45, 0.55]} scale={1.05} />
            </Float>
          </InteractivePastryWrapper>
          <InteractivePastryWrapper depth={0.36}>
            <Float speed={1.8} rotationIntensity={0.75} floatIntensity={1.0}>
              <ChocolateCurl position={[1.7, 1.4, -0.55]} rotation={[-0.3, -0.6, 0.4]} scale={1.05} />
            </Float>
          </InteractivePastryWrapper>
        </>
      )}

      <Sparkles
        count={isMobile ? 20 : 42}
        scale={[5.4, 3.8, 4]}
        size={2.0}
        speed={0.35}
        opacity={0.5}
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
        <ambientLight intensity={0.72} color="#fff6ec" />
        <directionalLight
          position={[4.5, 7, 4.5]}
          intensity={1.75}
          color="#fffaf0"
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <spotLight
          position={[-4, 4.5, -2]}
          angle={0.45}
          penumbra={0.85}
          intensity={1.25}
          color="#f7d2d9"
        />
        <pointLight position={[0, -1.2, 2.5]} intensity={0.45} color="#fce4d6" />

        <Environment preset="studio" environmentIntensity={0.58} />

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
