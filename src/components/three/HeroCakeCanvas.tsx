"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const SHOWCASE_CAKES = [
  {
    id: "signature",
    label: "Signature Celebration",
    price: "₹599",
    image: "https://www.cakeconnection.in/images/hero-cake.png",
    tag: "100% Eggless · Fresh Cream",
  },
  {
    id: "truffle",
    label: "Rich Dutch Truffle",
    price: "₹649",
    image: "https://www.cakeconnection.in/images/cakes/rich-dutch-choco-truffle-cake.jpg",
    tag: "Belgian Dark Ganache",
  },
  {
    id: "red-velvet",
    label: "Royal Red Velvet",
    price: "₹699",
    image: "https://www.cakeconnection.in/images/red-velvet-cake.png",
    tag: "Cream Cheese Frosting",
  },
  {
    id: "black-forest",
    label: "Classic Black Forest",
    price: "₹549",
    image: "https://www.cakeconnection.in/images/black-forest-cake.png",
    tag: "Dark Chocolate & Cherries",
  },
];

export default function HeroShowcase3D() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = SHOWCASE_CAKES[activeIdx];

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-12, 12]), {
    stiffness: 180,
    damping: 22,
  });
  const innerX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-14, 14]), {
    stiffness: 180,
    damping: 22,
  });
  const innerY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-14, 14]), {
    stiffness: 180,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1200 }}
      className="relative w-full flex flex-col items-center justify-center py-4 select-none"
    >
      {/* 3D Interactive Editorial Frame */}
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative w-full max-w-[460px] aspect-[4/4.4] rounded-[2.25rem] bg-vanilla border border-chocolate/10 shadow-[0_32px_70px_rgba(44,24,16,0.14)] p-3"
      >
        <div className="relative w-full h-full rounded-[1.75rem] overflow-hidden bg-cream">
          <motion.div
            style={{ x: innerX, y: innerY, scale: 1.06 }}
            className="relative w-full h-full"
          >
            <Image
              key={current.id}
              src={current.image}
              alt={current.label}
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 460px"
              className="object-cover transition-opacity duration-500"
            />
          </motion.div>

          {/* Subtle bottom gradient for legibility */}
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-chocolate/80 via-chocolate/30 to-transparent pointer-events-none" />

          {/* Floating 3D Caption Layer */}
          <div
            style={{ transform: "translateZ(36px)" }}
            className="absolute inset-x-5 bottom-5 flex items-end justify-between text-vanilla pointer-events-none"
          >
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-vanilla/80">
                {current.tag}
              </p>
              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold leading-tight mt-0.5">
                {current.label}
              </h3>
            </div>
            <span className="text-base font-semibold bg-vanilla/95 text-chocolate px-3.5 py-1.5 rounded-full shadow-md">
              From {current.price}
            </span>
          </div>
        </div>
      </motion.div>

      {/* Clean Editorial Selector */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
        {SHOWCASE_CAKES.map((cake, idx) => (
          <button
            key={cake.id}
            type="button"
            onClick={() => setActiveIdx(idx)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all border ${
              idx === activeIdx
                ? "bg-chocolate text-vanilla border-chocolate shadow-sm"
                : "bg-vanilla text-cocoa border-chocolate/12 hover:border-chocolate/35"
            }`}
          >
            {cake.label}
          </button>
        ))}
      </div>
    </div>
  );
}
