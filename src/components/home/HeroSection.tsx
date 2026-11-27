"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, ChevronDown } from "lucide-react";
import type { CakeTheme } from "@/components/three/HeroCakeCanvas";

const HeroCakeCanvas = dynamic(
  () => import("@/components/three/HeroCakeCanvas"),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center">
        <div className="w-64 h-64 rounded-full bg-pastel-pink/30 animate-pulse blur-2xl" />
      </div>
    ),
  }
);

const CAKE_THEMES: { id: CakeTheme; label: string; swatch: string }[] = [
  { id: "choco-berry", label: "Choco Berry", swatch: "#361a10" },
  { id: "rose-chantilly", label: "Rose Chantilly", swatch: "#f4cbd2" },
  { id: "royal-truffle", label: "Royal Gold", swatch: "#c89b54" },
];

export default function HeroSection() {
  const [cakeTheme, setCakeTheme] = useState<CakeTheme>("choco-berry");
  return (
    <section
      id="hero-section"
      className="relative min-h-screen w-full overflow-hidden bg-background pt-12 pb-12 flex items-center"
    >
      {/* Soft ambient studio backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-32 right-[10%] w-[520px] h-[520px] rounded-full bg-pastel-pink/35 blur-[110px]" />
        <div className="absolute bottom-[-10%] left-[5%] w-[460px] h-[460px] rounded-full bg-peach/45 blur-[110px]" />
      </div>

      {/* Full-bleed borderless 3D Canvas across the entire hero */}
      <div className="hidden lg:block absolute inset-0 z-10">
        <HeroCakeCanvas triggerId="hero-section" theme={cakeTheme} />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid lg:grid-cols-12 gap-8 items-center pointer-events-none">
        {/* Left Editorial Copy */}
        <div className="lg:col-span-6 space-y-6 text-center lg:text-left pointer-events-auto">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-cream text-xs font-semibold tracking-wide text-chocolate shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-gold" />
            <span>Freshly Baked. Delivered with Love.</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="font-editorial text-5xl sm:text-6xl lg:text-7xl font-semibold text-chocolate leading-[1.03] tracking-tight"
          >
            Every Celebration Deserves Something{" "}
            <span className="italic text-cocoa">Sweet.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2 }}
            className="text-base sm:text-lg text-cocoa/80 max-w-xl mx-auto lg:mx-0 leading-relaxed"
          >
            Freshly crafted cakes, beautiful flowers, and thoughtful gifts
            delivered with love across Vadodara. 100% pure veg &amp; eggless,
            baked live to order.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2"
          >
            <a
              href="#bestsellers"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-chocolate text-vanilla text-sm font-semibold flex items-center justify-center gap-2.5 hover:bg-cocoa transition-all shadow-[0_14px_34px_rgba(44,24,16,0.22)] hover:-translate-y-0.5"
            >
              Explore Cakes <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#custom-cake"
              className="w-full sm:w-auto px-8 py-4 rounded-full glass-cream text-chocolate text-sm font-semibold hover:bg-vanilla transition-all border border-chocolate/15 hover:-translate-y-0.5"
            >
              Customize Your Cake
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-cocoa/75"
          >
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-600" />
              100% Eggless Live Bakery
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-gold" />
              Same-Day &amp; Midnight Delivery
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose-blush" />
              Est. 2013 · Manjalpur
            </span>
          </motion.div>
        </div>

        {/* Mobile 3D Cake + Controls */}
        <div className="lg:col-span-6 relative h-[380px] sm:h-[460px] lg:h-[620px] w-full pointer-events-none">
          <div className="lg:hidden w-full h-full pointer-events-auto">
            <HeroCakeCanvas triggerId="hero-section" theme={cakeTheme} />
          </div>
          <div className="pointer-events-auto absolute bottom-2 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 w-max max-w-full">
            <p className="pointer-events-none text-[11px] text-cocoa/75 tracking-wide bg-vanilla/75 backdrop-blur-md px-3 py-1 rounded-full">
              Drag to spin 360° · Hover pastries · Click candles to make a wish
            </p>
            <div className="flex flex-wrap items-center justify-center gap-1.5 px-3 py-1.5 rounded-full glass-cream shadow-sm">
              {CAKE_THEMES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setCakeTheme(t.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold transition-all ${
                    cakeTheme === t.id
                      ? "bg-chocolate text-vanilla shadow-sm"
                      : "text-cocoa/80 hover:text-chocolate"
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full border border-chocolate/20"
                    style={{ backgroundColor: t.swatch }}
                  />
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#occasions"
        aria-label="Scroll to occasions"
        className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-1 text-cocoa/60 hover:text-chocolate transition-colors"
      >
        <span className="text-[10px] uppercase tracking-[0.25em]">Discover</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </a>
    </section>
  );
}
