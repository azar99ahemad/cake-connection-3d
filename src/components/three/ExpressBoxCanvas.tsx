"use client";

import React from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export default function ExpressBoxCanvas() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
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
      style={{ perspective: 1000 }}
      className="w-full h-full flex items-center justify-center"
    >
      <motion.div
        style={{ rotateX, rotateY }}
        className="relative w-full h-full min-h-[300px] rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(44,24,16,0.14)] border border-chocolate/10"
      >
        <Image
          src="https://www.cakeconnection.in/images/banners/banner_express_3d.jpg"
          alt="60–90 Minute Express Cake Delivery in Vadodara"
          fill
          sizes="(max-width: 1024px) 100vw, 480px"
          className="object-cover"
        />
      </motion.div>
    </div>
  );
}
