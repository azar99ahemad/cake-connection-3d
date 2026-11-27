"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { OCCASIONS } from "@/data/business";

export default function OccasionSection() {
  return (
    <section id="occasions" className="py-20 sm:py-28 bg-vanilla">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-gold font-semibold">
              Curated Celebrations
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-chocolate mt-2">
              Shop by Occasion
            </h2>
          </div>
          <p className="text-sm sm:text-base text-cocoa/75 max-w-md">
            From milestone birthdays to intimate midnight surprises, every cake is crafted to match the moment.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {OCCASIONS.map((occ, idx) => (
            <motion.div
              key={occ.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.07 }}
              whileHover={{ y: -8, rotateX: 3, rotateY: -3 }}
              style={{ transformPerspective: 900 }}
            >
              <a
                href={
                  occ.id === "combos"
                    ? "#combos"
                    : occ.id === "custom-photo"
                    ? "#custom-cake"
                    : "#bestsellers"
                }
                className="group relative block h-[340px] sm:h-[380px] rounded-3xl overflow-hidden shadow-[0_12px_32px_rgba(44,24,16,0.08)] hover:shadow-[0_24px_54px_rgba(44,24,16,0.16)] transition-shadow duration-500"
                style={{ backgroundColor: occ.accent }}
              >
                <Image
                  src={occ.image}
                  alt={occ.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-chocolate/85 via-chocolate/25 to-transparent" />

                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-vanilla/90 backdrop-blur-md flex items-center justify-center text-chocolate opacity-85 group-hover:opacity-100 group-hover:scale-110 transition-all">
                  <ArrowUpRight className="w-4 h-4" />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5 text-vanilla">
                  <h3 className="font-editorial text-2xl font-semibold leading-tight">
                    {occ.title}
                  </h3>
                  <p className="text-xs text-vanilla/80 mt-1 line-clamp-2">
                    {occ.subtitle}
                  </p>
                </div>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
