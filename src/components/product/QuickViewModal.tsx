"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, Star, ShoppingBag, ArrowRight, Sparkles } from "lucide-react";
import { useStore } from "@/store/useStore";
import { formatPrice, getImageUrl } from "@/data/business";

export default function QuickViewModal() {
  const product = useStore((s) => s.quickViewProduct);
  const setQuickViewProduct = useStore((s) => s.setQuickViewProduct);
  const addToCart = useStore((s) => s.addToCart);

  const [variantIdx, setVariantIdx] = useState(0);
  const [cakeMessage, setCakeMessage] = useState("");

  if (!product) return null;
  const variant = product.variants[variantIdx] ?? product.variants[0];

  const handleAdd = () => {
    if (!variant) return;
    addToCart({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: getImageUrl(product.images[0]?.url),
      weight: variant.weight,
      variantId: variant.id,
      price: variant.price,
      compareAtPrice: variant.compareAtPrice,
      cakeMessage: cakeMessage.trim() || undefined,
      eggless: true,
    });
    setQuickViewProduct(null);
    setCakeMessage("");
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-chocolate/50 backdrop-blur-md flex items-center justify-center p-4"
        onClick={() => setQuickViewProduct(null)}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-3xl bg-vanilla rounded-3xl overflow-hidden shadow-2xl border border-chocolate/10 grid md:grid-cols-2"
        >
          <div className="relative aspect-square bg-cream">
            <Image
              src={getImageUrl(product.images[0]?.url)}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 400px"
            />
          </div>

          <div className="p-6 sm:p-8 flex flex-col justify-between relative">
            <button
              onClick={() => setQuickViewProduct(null)}
              aria-label="Close quick view"
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-chocolate/5 text-chocolate"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <div className="flex items-center gap-2 text-xs text-cocoa/75 mb-2">
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 font-semibold">
                  100% Eggless
                </span>
                <span className="flex items-center gap-1 font-semibold text-chocolate">
                  <Star className="w-3.5 h-3.5 text-gold fill-gold" />
                  {product.rating} ({product.reviewCount} reviews)
                </span>
              </div>

              <h3 className="font-editorial text-3xl font-semibold text-chocolate leading-tight">
                {product.name}
              </h3>

              <p className="text-sm text-cocoa/80 mt-2.5 leading-relaxed">
                {product.description}
              </p>

              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-cocoa/70 mb-2">
                  Select Weight / Variant
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((v, idx) => (
                    <button
                      key={v.id}
                      onClick={() => setVariantIdx(idx)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                        idx === variantIdx
                          ? "bg-chocolate text-vanilla border-chocolate"
                          : "bg-cream text-chocolate border-chocolate/15 hover:border-chocolate/40"
                      }`}
                    >
                      {v.weight} · {formatPrice(v.price)}
                    </button>
                  ))}
                </div>
              </div>

              {product.category === "cakes" && (
                <div className="mt-4">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-cocoa/70 mb-1.5">
                    Message on Cake (Optional)
                  </label>
                  <input
                    type="text"
                    maxLength={40}
                    value={cakeMessage}
                    onChange={(e) => setCakeMessage(e.target.value)}
                    placeholder="e.g., Happy Birthday Aarav!"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-cream/70 border border-chocolate/15 text-sm text-chocolate placeholder:text-cocoa/45 focus:outline-none focus:border-gold"
                  />
                </div>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-chocolate/10 space-y-3">
              <div className="flex items-baseline justify-between">
                <div>
                  <span className="text-2xl font-bold text-chocolate">
                    {formatPrice(variant?.price ?? 599)}
                  </span>
                  {variant?.compareAtPrice && (
                    <span className="ml-2 text-sm text-cocoa/50 line-through">
                      {formatPrice(variant.compareAtPrice)}
                    </span>
                  )}
                </div>
                <span className="text-xs text-cocoa/70 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-gold" /> Same-day Vadodara
                </span>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleAdd}
                  className="flex-1 py-3.5 px-6 rounded-full bg-chocolate text-vanilla text-sm font-semibold flex items-center justify-center gap-2 hover:bg-cocoa transition-colors shadow-md"
                >
                  <ShoppingBag className="w-4 h-4" /> Add to Bag
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
