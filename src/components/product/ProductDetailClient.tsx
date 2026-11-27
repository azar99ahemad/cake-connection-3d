"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Star,
  Heart,
  ShoppingBag,
  MapPin,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  Leaf,
  Clock,
} from "lucide-react";
import { Product } from "@/types/product";
import { formatPrice, getImageUrl, validatePincode } from "@/data/business";
import { useStore } from "@/store/useStore";
import ProductCard from "@/components/product/ProductCard";

export default function ProductDetailClient({
  product,
  related,
}: {
  product: Product;
  related: Product[];
}) {
  const router = useRouter();
  const [variantIdx, setVariantIdx] = useState(0);
  const [cakeMessage, setCakeMessage] = useState("");
  const [pinInput, setPinInput] = useState("");
  const [pinResult, setPinResult] = useState<ReturnType<typeof validatePincode> | "invalid" | null>(null);

  const wishlist = useStore((s) => s.wishlist);
  const toggleWishlist = useStore((s) => s.toggleWishlist);
  const addToCart = useStore((s) => s.addToCart);
  const setPincode = useStore((s) => s.setPincode);

  const variant = product.variants[variantIdx] ?? product.variants[0];
  const isWishlisted = wishlist.includes(product.id);
  const imgUrl = getImageUrl(product.images[0]?.url);

  const handleAddToCart = (redirectCheckout = false) => {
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
      cakeMessage: cakeMessage.trim() || undefined,
      eggless: true,
    });
    if (redirectCheckout) {
      router.push("/checkout");
    }
  };

  const handlePinCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validatePincode(pinInput);
    if (res) {
      setPinResult(res);
      setPincode(res.pincode);
    } else {
      setPinResult("invalid");
    }
  };

  return (
    <div className="pt-28 pb-20 min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href={`/${product.category === "cakes" ? "cakes" : product.category === "flowers" ? "flowers" : "combos"}`}
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cocoa/70 hover:text-chocolate mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Back to {product.category}
        </Link>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Product Image */}
          <div className="lg:col-span-6">
            <div className="relative aspect-square rounded-[2rem] overflow-hidden bg-vanilla border border-chocolate/10 shadow-[0_20px_50px_rgba(44,24,16,0.08)]">
              <Image
                src={imgUrl}
                alt={product.images[0]?.alt || product.name}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 600px"
              />
              <span className="absolute top-5 left-5 px-3.5 py-1.5 rounded-full bg-vanilla/90 backdrop-blur-md text-xs font-semibold text-emerald-800 border border-emerald-700/15 flex items-center gap-1.5">
                <Leaf className="w-3.5 h-3.5" /> 100% Pure Veg &amp; Eggless
              </span>
            </div>
          </div>

          {/* Product Details */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex items-center gap-3 text-xs text-cocoa/75 mb-2">
                <span className="uppercase tracking-widest font-semibold text-gold">
                  {product.flavour || product.category}
                </span>
                <span>·</span>
                <span className="flex items-center gap-1 font-semibold text-chocolate">
                  <Star className="w-3.5 h-3.5 text-gold fill-gold" />
                  {product.rating.toFixed(1)} ({product.reviewCount} ratings)
                </span>
              </div>

              <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-chocolate leading-tight">
                {product.name}
              </h1>

              <div className="mt-4 flex items-baseline gap-3">
                <span className="text-3xl font-bold text-chocolate">
                  {formatPrice(variant?.price ?? 599)}
                </span>
                {variant?.compareAtPrice && variant.compareAtPrice > variant.price && (
                  <span className="text-lg text-cocoa/50 line-through">
                    {formatPrice(variant.compareAtPrice)}
                  </span>
                )}
              </div>

              <p className="text-sm sm:text-base text-cocoa/80 mt-4 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Variants */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-cocoa/75 mb-2.5">
                Select Weight / Pack
              </p>
              <div className="flex flex-wrap gap-2.5">
                {product.variants.map((v, idx) => (
                  <button
                    key={v.id}
                    onClick={() => setVariantIdx(idx)}
                    className={`px-4 py-2.5 rounded-2xl text-xs font-semibold border transition-all ${
                      idx === variantIdx
                        ? "bg-chocolate text-vanilla border-chocolate shadow-sm"
                        : "bg-vanilla text-chocolate border-chocolate/15 hover:border-chocolate/40"
                    }`}
                  >
                    {v.weight} — {formatPrice(v.price)}
                  </button>
                ))}
              </div>
            </div>

            {/* Message on Cake */}
            {product.category === "cakes" && (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-cocoa/75 mb-2">
                  Message on Cake (Optional)
                </label>
                <input
                  type="text"
                  maxLength={40}
                  value={cakeMessage}
                  onChange={(e) => setCakeMessage(e.target.value)}
                  placeholder="e.g., Happy Birthday Riya!"
                  className="w-full px-4 py-3 rounded-2xl bg-vanilla border border-chocolate/15 text-sm text-chocolate placeholder:text-cocoa/45 focus:outline-none focus:border-gold"
                />
              </div>
            )}

            {/* Pincode Checker */}
            <div className="p-4 rounded-2xl bg-cream/60 border border-chocolate/10 space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-cocoa/75 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-gold" />
                Check Delivery in Vadodara
              </p>
              <form onSubmit={handlePinCheck} className="flex gap-2">
                <input
                  type="text"
                  maxLength={6}
                  inputMode="numeric"
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value.replace(/\D/g, ""))}
                  placeholder="Enter pincode (e.g. 390011)"
                  className="flex-1 px-4 py-2.5 rounded-full bg-vanilla border border-chocolate/15 text-xs text-chocolate focus:outline-none focus:border-gold"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-full bg-chocolate text-vanilla text-xs font-semibold hover:bg-cocoa"
                >
                  Verify
                </button>
              </form>
              {pinResult && pinResult !== "invalid" && (
                <p className="text-xs text-emerald-800 flex items-center gap-1.5 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Deliverable to {pinResult.area} ({pinResult.estimatedMinutes})
                </p>
              )}
              {pinResult === "invalid" && (
                <p className="text-xs text-rose-700 flex items-center gap-1.5 font-medium">
                  <AlertCircle className="w-4 h-4" />
                  Pincode outside standard Vadodara express zones. Contact us on WhatsApp.
                </p>
              )}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => handleAddToCart(false)}
                className="flex-1 min-w-[180px] py-4 px-6 rounded-full bg-chocolate text-vanilla text-sm font-semibold flex items-center justify-center gap-2 hover:bg-cocoa transition-colors shadow-lg"
              >
                <ShoppingBag className="w-4 h-4" /> Add to Bag
              </button>
              <button
                onClick={() => handleAddToCart(true)}
                className="flex-1 min-w-[160px] py-4 px-6 rounded-full bg-gold text-chocolate text-sm font-semibold hover:opacity-90 transition-opacity shadow-md"
              >
                Buy Now
              </button>
              <button
                onClick={() => toggleWishlist(product.id)}
                aria-label="Toggle wishlist"
                className={`p-4 rounded-full border transition-colors ${
                  isWishlisted
                    ? "bg-rose-blush border-rose-blush text-chocolate"
                    : "bg-vanilla border-chocolate/15 text-chocolate hover:bg-cream"
                }`}
              >
                <Heart
                  className="w-5 h-5"
                  fill={isWishlisted ? "currentColor" : "none"}
                />
              </button>
            </div>

            <div className="flex items-center gap-4 text-xs text-cocoa/70 pt-2">
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-gold" /> Same-day &amp; Midnight delivery
              </span>
              <span>·</span>
              <span>Free standard delivery above ₹499</span>
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-24">
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-chocolate mb-8">
              You May Also Love
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
