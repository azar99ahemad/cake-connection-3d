"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Clock } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-vanilla overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
        {/* Editorial Photo Collage */}
        <div className="lg:col-span-6 grid grid-cols-2 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative h-72 sm:h-96 rounded-3xl overflow-hidden shadow-lg"
          >
            <Image
              src="https://www.cakeconnection.in/images/black-forest-cake.png"
              alt="Handcrafted Black Forest Cake at Cake Connection"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 50vw, 300px"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: -24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="relative h-72 sm:h-96 rounded-3xl overflow-hidden shadow-lg mt-8"
          >
            <Image
              src="https://www.cakeconnection.in/images/red-velvet-cake.png"
              alt="Signature Red Velvet Cake"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 50vw, 300px"
            />
          </motion.div>
        </div>

        {/* Story Copy */}
        <div className="lg:col-span-6 space-y-6">
          <p className="text-xs uppercase tracking-[0.26em] text-gold font-semibold">
            Our Story · Since 2013
          </p>
          <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-chocolate leading-[1.08]">
            Vadodara&apos;s Live Eggless Patisserie
          </h2>
          <p className="text-base text-cocoa/80 leading-relaxed">
            Founded in 2013 under the culinary expertise of Head Chef{" "}
            <strong className="text-chocolate">Mr. Bipul Singh</strong>, Cake Connection began with a simple belief: every celebration deserves a cake baked fresh that very hour, never pulled from cold storage.
          </p>
          <p className="text-base text-cocoa/80 leading-relaxed">
            From our FSSAI-certified live kitchen in Manjalpur, we craft 100% pure veg &amp; eggless cakes, pair them with fresh hand-tied flowers, and keep our doors open until midnight so no birthday or anniversary ever goes uncelebrated.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-cream/60 border border-chocolate/8 flex items-start gap-3">
              <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <div className="text-xs text-cocoa/80">
                <p className="font-semibold text-chocolate">Manjalpur Boutique</p>
                <p className="mt-0.5">Eva Mall Rd, Manjalpur, Vadodara</p>
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-cream/60 border border-chocolate/8 flex items-start gap-3">
              <Clock className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <div className="text-xs text-cocoa/80">
                <p className="font-semibold text-chocolate">Open Till Midnight</p>
                <p className="mt-0.5">{BUSINESS_INFO.hours}</p>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-chocolate hover:text-gold transition-colors"
            >
              Visit our Manjalpur bakery <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
