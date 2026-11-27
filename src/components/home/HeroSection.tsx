"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import HeroShowcase3D from "@/components/three/HeroCakeCanvas";

export default function HeroSection() {
  return (
    <section
      id="hero-section"
      className="relative min-h-screen w-full bg-background pt-12 pb-16 flex items-center"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid lg:grid-cols-12 gap-12 items-center">
        {/* Left Editorial Copy */}
        <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xs uppercase tracking-[0.26em] text-gold font-semibold"
          >
            Cake Connection · Vadodara · Est. 2013
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="font-editorial text-5xl sm:text-6xl lg:text-7xl font-semibold text-chocolate leading-[1.03] tracking-tight"
          >
            Every Celebration Deserves Something{" "}
            <span className="italic text-cocoa">Sweet.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16 }}
            className="text-base sm:text-lg text-cocoa/80 max-w-xl mx-auto lg:mx-0 leading-relaxed"
          >
            Freshly crafted 100% eggless cakes, hand-tied flowers, and thoughtful
            gifts delivered with love across Vadodara.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2"
          >
            <a
              href="#bestsellers"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-chocolate text-vanilla text-sm font-semibold flex items-center justify-center gap-2.5 hover:bg-cocoa transition-colors shadow-[0_14px_34px_rgba(44,24,16,0.18)]"
            >
              Explore Cakes <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#custom-cake"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-vanilla text-chocolate text-sm font-semibold hover:bg-cream transition-colors border border-chocolate/15"
            >
              Customize Your Cake
            </a>
          </motion.div>

          {/* Clean Thumbnail Strip of Real Cakes */}
          <div className="pt-6 flex items-center justify-center lg:justify-start gap-4">
            <div className="flex -space-x-2.5">
              {[
                "https://www.cakeconnection.in/images/cakes/exotic-fresh-fruit-cake.jpg",
                "https://www.cakeconnection.in/images/cakes/rich-dutch-choco-truffle-cake.jpg",
                "https://www.cakeconnection.in/images/red-velvet-cake.png",
              ].map((src, i) => (
                <div
                  key={i}
                  className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-vanilla shadow-sm"
                >
                  <Image src={src} alt="Fresh Cake" fill className="object-cover" sizes="40px" />
                </div>
              ))}
            </div>
            <p className="text-xs text-cocoa/75">
              <strong className="text-chocolate">Freshly Baked. Delivered with Love.</strong>
              <br />
              Same-day &amp; midnight delivery till 12:00 AM
            </p>
          </div>
        </div>

        {/* Right Interactive 3D Real-Photography Showcase */}
        <div className="lg:col-span-6">
          <HeroShowcase3D />
        </div>
      </div>
    </section>
  );
}
