"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Flower2, Gift } from "lucide-react";
import ProductCard from "@/components/product/ProductCard";
import { getProductsByCategory } from "@/lib/catalog";

export default function FlowersAndCombosSection() {
  const flowers = getProductsByCategory("flowers");
  const combos = getProductsByCategory("combos");

  return (
    <>
      {/* Fresh Flowers */}
      <section id="flowers" className="py-20 sm:py-28 bg-vanilla">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-gold font-semibold flex items-center gap-2">
                <Flower2 className="w-3.5 h-3.5" /> Hand-Tied Blooms
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-chocolate mt-2">
                Fresh Flowers
              </h2>
            </div>
            <a
              href="#combos"
              className="inline-flex items-center gap-2 text-sm font-semibold text-chocolate hover:text-gold transition-colors"
            >
              Pair with Gift Combos <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {flowers.map((flower) => (
              <ProductCard key={flower.id} product={flower} />
            ))}
          </div>
        </div>
      </section>

      {/* Gift Combos */}
      <section id="combos" className="py-20 sm:py-28 bg-peach/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-gold font-semibold flex items-center gap-2">
                <Gift className="w-3.5 h-3.5" /> Thoughtful Pairings
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-chocolate mt-2">
                Gift Combos
              </h2>
            </div>
            <a
              href="#custom-cake"
              className="inline-flex items-center gap-2 text-sm font-semibold text-chocolate hover:text-gold transition-colors"
            >
              Request a Custom Hamper <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {combos.map((combo) => (
              <ProductCard key={combo.id} product={combo} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
