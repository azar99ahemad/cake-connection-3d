"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductCard from "@/components/product/ProductCard";
import { getBestsellingCakes } from "@/lib/catalog";

export default function BestsellingCakes() {
  const bestsellers = getBestsellingCakes();

  return (
    <section id="bestsellers" className="py-20 sm:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-gold font-semibold">
              Signature Boutique Picks
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-chocolate mt-2">
              Bestselling Cakes
            </h2>
          </div>

          <a
            href="#custom-cake"
            className="inline-flex items-center gap-2 text-sm font-semibold text-chocolate hover:text-gold transition-colors"
          >
            Customize your own cake <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestsellers.map((cake) => (
            <ProductCard key={cake.id} product={cake} />
          ))}
        </div>
      </div>
    </section>
  );
}
