"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, ArrowUpRight } from "lucide-react";
import { useStore } from "@/store/useStore";
import { searchCatalog } from "@/lib/catalog";
import { formatPrice, getImageUrl } from "@/data/business";

const SUGGESTED_TERMS = ["Chocolate Truffle", "Red Velvet", "Fruit Cake", "Roses", "Anniversary", "Tier Cake"];

export default function SearchModal() {
  const { isSearchOpen, setSearchOpen, setQuickViewProduct } = useStore();
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    if (!query.trim()) return [];
    return searchCatalog(query).slice(0, 8);
  }, [query]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-chocolate/45 backdrop-blur-md flex items-start justify-center pt-20 px-4"
          onClick={() => setSearchOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.98 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-vanilla rounded-3xl shadow-2xl border border-chocolate/10 overflow-hidden"
          >
            <div className="flex items-center gap-3 px-6 py-4 border-b border-chocolate/10">
              <Search className="w-5 h-5 text-cocoa/70" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search chocolate truffle, red velvet, roses, combos..."
                className="flex-1 bg-transparent text-chocolate placeholder:text-cocoa/50 focus:outline-none text-base"
              />
              <button
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="p-2 rounded-full hover:bg-chocolate/5"
              >
                <X className="w-5 h-5 text-chocolate" />
              </button>
            </div>

            <div className="p-6 max-h-[65vh] overflow-y-auto">
              {!query.trim() ? (
                <div>
                  <p className="text-xs uppercase tracking-widest text-cocoa/65 font-semibold mb-3">
                    Popular Searches
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {SUGGESTED_TERMS.map((term) => (
                      <button
                        key={term}
                        onClick={() => setQuery(term)}
                        className="px-3.5 py-1.5 rounded-full bg-cream text-xs font-medium text-chocolate hover:bg-peach transition-colors"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              ) : results.length === 0 ? (
                <p className="text-sm text-cocoa/75 text-center py-8">
                  No treats matched &ldquo;{query}&rdquo;. Try searching for Truffle, Pineapple, or Roses.
                </p>
              ) : (
                <div className="grid sm:grid-cols-2 gap-3">
                  {results.map((p) => {
                    const price = p.variants[0]?.price ?? 599;
                    return (
                      <button
                        type="button"
                        key={p.id}
                        onClick={() => {
                          setSearchOpen(false);
                          setQuickViewProduct(p);
                        }}
                        className="w-full text-left flex items-center gap-3 p-2.5 rounded-2xl hover:bg-cream/80 transition-colors group"
                      >
                        <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-white shrink-0">
                          <Image
                            src={getImageUrl(p.images[0]?.url)}
                            alt={p.name}
                            fill
                            className="object-cover"
                            sizes="56px"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-chocolate truncate group-hover:text-gold">
                            {p.name}
                          </p>
                          <p className="text-xs text-cocoa/75">
                            {formatPrice(price)} · {p.category}
                          </p>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-cocoa/40 group-hover:text-chocolate" />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
