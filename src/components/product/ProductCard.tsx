"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, Star, Eye, Check } from "lucide-react";
import { Product } from "@/types/product";
import { formatPrice, getImageUrl } from "@/data/business";
import { useStore } from "@/store/useStore";

export default function ProductCard({ product }: { product: Product }) {
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [added, setAdded] = useState(false);

  const wishlist = useStore((s) => s.wishlist);
  const toggleWishlist = useStore((s) => s.toggleWishlist);
  const addToCart = useStore((s) => s.addToCart);
  const setQuickViewProduct = useStore((s) => s.setQuickViewProduct);

  const variant = product.variants[selectedVariantIdx] ?? product.variants[0];
  const isWishlisted = wishlist.includes(product.id);
  const imgUrl = getImageUrl(product.images[0]?.url);

  const discountPct =
    variant?.compareAtPrice && variant.compareAtPrice > variant.price
      ? Math.round(
          ((variant.compareAtPrice - variant.price) / variant.compareAtPrice) * 100
        )
      : 0;

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!variant) return;
    addToCart({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: imgUrl,
      weight: variant.weight,
      variantId: variant.id,
      price: variant.price,
      compareAtPrice: variant.compareAtPrice,
      eggless: true,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <motion.article
      whileHover={{ y: -6, rotateX: 1.5, rotateY: -1.5 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      style={{ transformPerspective: 900 }}
      className="group relative bg-vanilla rounded-3xl border border-chocolate/8 overflow-hidden shadow-[0_10px_30px_rgba(44,24,16,0.05)] hover:shadow-[0_22px_50px_rgba(44,24,16,0.12)] transition-shadow duration-500 flex flex-col"
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-cream">
        <button
          type="button"
          onClick={() => setQuickViewProduct(product)}
          className="block w-full h-full text-left cursor-pointer"
        >
          <Image
            src={imgUrl}
            alt={product.images[0]?.alt || product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
        </button>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 pointer-events-none">
          <span className="px-2.5 py-1 rounded-full bg-vanilla/90 backdrop-blur-md text-[10px] font-semibold uppercase tracking-wider text-emerald-800 border border-emerald-700/15">
            100% Eggless
          </span>
          {discountPct > 0 && (
            <span className="px-2.5 py-1 rounded-full bg-chocolate text-vanilla text-[10px] font-semibold">
              {discountPct}% OFF
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <button
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(product.id);
            }}
            aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
            className={`w-9 h-9 rounded-full backdrop-blur-md flex items-center justify-center transition-all shadow-sm ${
              isWishlisted
                ? "bg-rose-blush text-chocolate"
                : "bg-vanilla/90 text-chocolate/75 hover:text-chocolate"
            }`}
          >
            <Heart
              className="w-4 h-4"
              fill={isWishlisted ? "currentColor" : "none"}
            />
          </button>

          <button
            onClick={(e) => {
              e.preventDefault();
              setQuickViewProduct(product);
            }}
            aria-label="Quick view product"
            className="w-9 h-9 rounded-full bg-vanilla/90 backdrop-blur-md text-chocolate/75 hover:text-chocolate flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all shadow-sm"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Details */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-3">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[11px] uppercase tracking-widest text-cocoa/65 font-medium">
              {product.flavour || product.category}
            </span>
            <div className="flex items-center gap-1 text-xs font-semibold text-chocolate">
              <Star className="w-3.5 h-3.5 text-gold fill-gold" />
              <span>{product.rating.toFixed(1)}</span>
              <span className="text-cocoa/50 font-normal">({product.reviewCount})</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            className="text-left"
          >
            <h3 className="font-editorial text-xl font-semibold text-chocolate leading-snug line-clamp-2 group-hover:text-gold transition-colors">
              {product.name}
            </h3>
          </button>

          {/* Weight Pills */}
          {product.variants.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {product.variants.slice(0, 4).map((v, idx) => (
                <button
                  key={v.id}
                  onClick={() => setSelectedVariantIdx(idx)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors border ${
                    idx === selectedVariantIdx
                      ? "bg-chocolate text-vanilla border-chocolate"
                      : "bg-cream/60 text-cocoa border-chocolate/10 hover:border-chocolate/30"
                  }`}
                >
                  {v.weight}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Price + Add to Cart */}
        <div className="pt-3 border-t border-chocolate/8 flex items-center justify-between gap-3">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-bold text-chocolate">
                {formatPrice(variant?.price ?? 599)}
              </span>
              {variant?.compareAtPrice && variant.compareAtPrice > variant.price && (
                <span className="text-xs text-cocoa/50 line-through">
                  {formatPrice(variant.compareAtPrice)}
                </span>
              )}
            </div>
          </div>

          <motion.button
            whileTap={{ scale: 0.94 }}
            onClick={handleAdd}
            className={`px-4 py-2.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm ${
              added
                ? "bg-emerald-700 text-white"
                : "bg-chocolate text-vanilla hover:bg-cocoa"
            }`}
          >
            {added ? (
              <>
                <Check className="w-3.5 h-3.5" /> Added
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" /> Add
              </>
            )}
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
