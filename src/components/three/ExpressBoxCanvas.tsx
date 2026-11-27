"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import Image from "next/image";

function DeliveryBoxMesh({ reducedMotion }: { reducedMotion: boolean }) {
  const boxRef = useRef<THREE.Group>(null);
  const lidRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();
  const [hovered, setHovered] = useState(false);

  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const t = clock.getElapsedTime();
    if (boxRef.current) {
      const targetRotY = Math.sin(t * 0.45) * 0.2 + 0.35 + pointer.x * 0.45;
      const targetRotX = -pointer.y * 0.18;
      boxRef.current.rotation.y = THREE.MathUtils.lerp(
        boxRef.current.rotation.y,
        targetRotY,
        0.07
      );
      boxRef.current.rotation.x = THREE.MathUtils.lerp(
        boxRef.current.rotation.x,
        targetRotX,
        0.07
      );
      boxRef.current.position.y = Math.sin(t * 1.1) * 0.06;
    }
    if (lidRef.current) {
      const targetLidY = (hovered ? 1.12 : 0.74) + Math.sin(t * 1.3) * 0.06;
      const targetLidZ = (hovered ? 0.16 : 0.06) + Math.sin(t * 1.0) * 0.03;
      lidRef.current.position.y = THREE.MathUtils.lerp(
        lidRef.current.position.y,
        targetLidY,
        0.09
      );
      lidRef.current.rotation.z = THREE.MathUtils.lerp(
        lidRef.current.rotation.z,
        targetLidZ,
        0.09
      );
    }
  });

  return (
    <group
      ref={boxRef}
      position={[0, -0.15, 0]}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* Luxury Cream Gift Box Base */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.0, 1.05, 2.0]} />
        <meshPhysicalMaterial
          color="#fff7ec"
          roughness={0.32}
          clearcoat={0.25}
        />
      </mesh>

      {/* Gold Satin Ribbon Cross on Box */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.03, 1.06, 0.22]} />
        <meshStandardMaterial color="#c89b54" metalness={0.75} roughness={0.28} />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.22, 1.06, 2.03]} />
        <meshStandardMaterial color="#c89b54" metalness={0.75} roughness={0.28} />
      </mesh>

      {/* Signature Cake peeking inside */}
      <mesh position={[0, 0.48, 0]} castShadow>
        <cylinderGeometry args={[0.72, 0.74, 0.45, 36]} />
        <meshPhysicalMaterial color="#3b1e12" roughness={0.28} clearcoat={0.55} />
      </mesh>
      <mesh position={[0, 0.72, 0]}>
        <cylinderGeometry args={[0.73, 0.73, 0.08, 36]} />
        <meshPhysicalMaterial color="#f5d0d6" roughness={0.35} />
      </mesh>
      {/* Piped cream pearls + berry crown on express cake */}
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2;
        return (
          <mesh
            key={`exp-pearl-${i}`}
            position={[Math.cos(a) * 0.62, 0.77, Math.sin(a) * 0.62]}
          >
            <sphereGeometry args={[0.06, 12, 12]} />
            <meshStandardMaterial color="#fff9f2" roughness={0.45} />
          </mesh>
        );
      })}
      <mesh position={[0, 0.85, 0]}>
        <coneGeometry args={[0.11, 0.2, 16]} />
        <meshPhysicalMaterial color="#c91f38" roughness={0.22} clearcoat={0.85} />
      </mesh>

      {/* Floating Lid */}
      <group ref={lidRef} position={[0, 0.78, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[2.12, 0.24, 2.12]} />
          <meshPhysicalMaterial color="#f5d0d6" roughness={0.3} clearcoat={0.35} />
        </mesh>
        <mesh position={[0, 0.01, 0]}>
          <boxGeometry args={[2.15, 0.25, 0.24]} />
          <meshStandardMaterial color="#c89b54" metalness={0.8} roughness={0.22} />
        </mesh>
        <mesh position={[0, 0.01, 0]}>
          <boxGeometry args={[0.24, 0.25, 2.15]} />
          <meshStandardMaterial color="#c89b54" metalness={0.8} roughness={0.22} />
        </mesh>
        {/* Ribbon Bow */}
        <mesh position={[-0.22, 0.22, 0]} rotation={[0, 0, 0.35]}>
          <torusGeometry args={[0.2, 0.06, 12, 24]} />
          <meshStandardMaterial color="#c89b54" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[0.22, 0.22, 0]} rotation={[0, 0, -0.35]}>
          <torusGeometry args={[0.2, 0.06, 12, 24]} />
          <meshStandardMaterial color="#c89b54" metalness={0.8} roughness={0.2} />
        </mesh>
      </group>
    </group>
  );
}

export default function ExpressBoxCanvas() {
  const [webgl, setWebgl] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    try {
      const c = document.createElement("canvas");
      if (!c.getContext("webgl") && !c.getContext("experimental-webgl")) {
        setWebgl(false);
      }
    } catch {
      setWebgl(false);
    }
    setReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  if (!webgl) {
    return (
      <div className="relative w-full h-full flex items-center justify-center">
        <Image
          src="https://www.cakeconnection.in/images/banners/banner_express_3d.jpg"
          alt="Express 60-90 Minute Cake Delivery"
          width={480}
          height={360}
          className="rounded-3xl object-cover shadow-2xl"
        />
      </div>
    );
  }

  return (
    <Suspense
      fallback={
        <div className="w-full h-full flex items-center justify-center">
          <div className="w-48 h-48 rounded-3xl bg-peach/40 animate-pulse" />
        </div>
      }
    >
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{ position: [0, 1.25, 4.6], fov: 38 }}
        gl={{ antialias: true, alpha: true }}
        className="w-full h-full"
      >
        <ambientLight intensity={0.75} color="#fff7ef" />
        <directionalLight position={[4, 6, 4]} intensity={1.6} castShadow />
        <Environment preset="studio" environmentIntensity={0.5} />

        <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.3}>
          <DeliveryBoxMesh reducedMotion={reducedMotion} />
        </Float>

        <Sparkles
          count={26}
          scale={[4.2, 3, 4.2]}
          size={2}
          speed={0.4}
          opacity={0.55}
          color="#c89b54"
        />

        <ContactShadows
          position={[0, -1.1, 0]}
          opacity={0.35}
          scale={6}
          blur={2.2}
          color="#2c1810"
        />
      </Canvas>
    </Suspense>
  );
}
