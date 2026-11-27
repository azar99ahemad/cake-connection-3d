"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, Sparkles } from "lucide-react";
import { useStore } from "@/store/useStore";
import { BUSINESS_INFO, formatPrice, getImageUrl } from "@/data/business";

export default function CartDrawer() {
  const { cart, isCartOpen, setCartOpen, updateQuantity, removeFromCart } = useStore();

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const freeRemaining = Math.max(0, BUSINESS_INFO.freeDeliveryThreshold - subtotal);
  const progress = Math.min(100, (subtotal / BUSINESS_INFO.freeDeliveryThreshold) * 100);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-chocolate/40 backdrop-blur-sm"
          onClick={() => setCartOpen(false)}
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 260 }}
            onClick={(e) => e.stopPropagation()}
            className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-vanilla shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-chocolate/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-chocolate" />
                <h2 className="font-editorial text-2xl font-semibold text-chocolate">
                  Your Celebration Bag
                </h2>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                aria-label="Close bag"
                className="p-2 rounded-full hover:bg-chocolate/5 text-chocolate"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Delivery Progress */}
            {cart.length > 0 && (
              <div className="px-6 py-3 bg-cream/70 border-b border-chocolate/10">
                <div className="flex items-center justify-between text-xs text-cocoa mb-1.5">
                  <span className="flex items-center gap-1.5 font-medium">
                    <Sparkles className="w-3.5 h-3.5 text-gold" />
                    {freeRemaining === 0
                      ? "You unlocked FREE standard delivery in Vadodara!"
                      : `Add ${formatPrice(freeRemaining)} more for FREE standard delivery`}
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-chocolate/10 overflow-hidden">
                  <div
                    className="h-full bg-gold rounded-full transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <div className="w-20 h-20 rounded-full bg-peach/50 flex items-center justify-center mb-4">
                    <ShoppingBag className="w-8 h-8 text-cocoa/60" />
                  </div>
                  <p className="font-editorial text-2xl text-chocolate">
                    Your bag is empty
                  </p>
                  <p className="text-sm text-cocoa/75 mt-1 max-w-xs">
                    Explore our freshly baked 100% eggless cakes, floral bouquets, and curated gift combos.
                  </p>
                  <a
                    href="#bestsellers"
                    onClick={() => setCartOpen(false)}
                    className="mt-6 px-6 py-3 rounded-full bg-chocolate text-vanilla text-sm font-medium hover:bg-cocoa transition-colors"
                  >
                    Explore Cakes
                  </a>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 p-3.5 rounded-2xl bg-cream/45 border border-chocolate/8"
                  >
                    <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-white">
                      <Image
                        src={getImageUrl(item.image)}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-sm font-semibold text-chocolate truncate">
                          {item.name}
                        </span>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          aria-label="Remove item"
                          className="text-cocoa/50 hover:text-rose-600 p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-cocoa/75 mt-0.5">
                        {item.weight} · 100% Eggless
                      </p>
                      {item.cakeMessage && (
                        <p className="text-[11px] text-cocoa/80 italic mt-1 truncate">
                          &ldquo;{item.cakeMessage}&rdquo;
                        </p>
                      )}
                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-full border border-chocolate/15 bg-vanilla">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1.5 text-chocolate hover:bg-cream rounded-l-full"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-xs font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1.5 text-chocolate hover:bg-cream rounded-r-full"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="text-sm font-bold text-chocolate">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-chocolate/10 bg-cream/40 space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-cocoa">Subtotal</span>
                  <span className="font-editorial text-2xl font-semibold text-chocolate">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <a
                  href={`https://wa.me/${BUSINESS_INFO.rawPhone}?text=${encodeURIComponent(
                    `Hi Cake Connection! I'd like to order:\n` +
                      cart
                        .map(
                          (c) =>
                            `• ${c.name} (${c.weight}) × ${c.quantity} = ${formatPrice(
                              c.price * c.quantity
                            )}`
                        )
                        .join("\n") +
                      `\nTotal: ${formatPrice(subtotal)}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-5 rounded-full bg-chocolate text-vanilla text-sm font-semibold flex items-center justify-center gap-2 hover:bg-cocoa transition-colors shadow-md"
                >
                  Order via WhatsApp <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
