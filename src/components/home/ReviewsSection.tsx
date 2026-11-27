"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, ExternalLink, Sparkles } from "lucide-react";
import { BUSINESS_INFO, getImageUrl } from "@/data/business";
import { getBestsellingCakes } from "@/lib/catalog";

import { useStore } from "@/store/useStore";

export default function ReviewsSection() {
  const featured = getBestsellingCakes().slice(0, 4);
  const setQuickViewProduct = useStore((s) => s.setQuickViewProduct);

  return (
    <section id="reviews" className="py-20 sm:py-28 bg-cream/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-gold font-semibold flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" /> Loved Across Vadodara
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-chocolate mt-2">
              Celebrations &amp; Verified Ratings
            </h2>
            <p className="text-sm sm:text-base text-cocoa/75 mt-2 max-w-xl">
              Explore real ratings on our signature cakes or read authentic customer stories directly on our Google Business Profile.
            </p>
          </div>

          <a
            href={BUSINESS_INFO.googleReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-chocolate text-vanilla text-sm font-semibold hover:bg-cocoa transition-colors shadow-md self-start md:self-auto"
          >
            Read &amp; Write Google Reviews
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {/* Horizontal Editorial Showcase of Real Catalog Rated Cakes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((cake) => (
            <button
              type="button"
              key={cake.id}
              onClick={() => setQuickViewProduct(cake)}
              className="text-left group bg-vanilla rounded-3xl p-5 border border-chocolate/8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-cream mb-4">
                  <Image
                    src={getImageUrl(cake.images[0]?.url)}
                    alt={cake.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex items-center gap-1 mb-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < Math.round(cake.rating)
                          ? "text-gold fill-gold"
                          : "text-chocolate/20"
                      }`}
                    />
                  ))}
                  <span className="ml-1.5 text-xs font-semibold text-chocolate">
                    {cake.rating.toFixed(1)}
                  </span>
                </div>
                <h3 className="font-editorial text-xl font-semibold text-chocolate group-hover:text-gold transition-colors">
                  {cake.name}
                </h3>
                <p className="text-xs text-cocoa/75 mt-1.5 line-clamp-2">
                  {cake.shortDescription}
                </p>
              </div>
              <p className="text-[11px] uppercase tracking-wider text-cocoa/55 mt-4 pt-3 border-t border-chocolate/8">
                {cake.reviewCount} verified product ratings
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
