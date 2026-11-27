"use client";

import React, { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { Product } from "@/types/product";
import ProductCard from "@/components/product/ProductCard";

interface CatalogClientProps {
  title: string;
  subtitle: string;
  products: Product[];
  initialFilter?: string;
  filterOptions?: { label: string; value: string }[];
}

export default function CatalogClient({
  title,
  subtitle,
  products,
  initialFilter = "all",
  filterOptions = [],
}: CatalogClientProps) {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState(initialFilter);
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc" | "rating">("featured");

  const filtered = useMemo(() => {
    let list = [...products];

    if (activeFilter !== "all") {
      const f = activeFilter.toLowerCase();
      list = list.filter(
        (p) =>
          p.subcategory?.toLowerCase() === f ||
          p.flavour?.toLowerCase() === f ||
          p.tags?.some((t) => t.toLowerCase().includes(f)) ||
          p.name.toLowerCase().includes(f)
      );
    }

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.flavour?.toLowerCase().includes(q) ||
          p.tags?.some((t) => t.toLowerCase().includes(q))
      );
    }

    if (sortBy === "price-asc") {
      list.sort((a, b) => (a.variants[0]?.price ?? 0) - (b.variants[0]?.price ?? 0));
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => (b.variants[0]?.price ?? 0) - (a.variants[0]?.price ?? 0));
    } else if (sortBy === "rating") {
      list.sort((a, b) => b.rating - a.rating);
    }

    return list;
  }, [products, activeFilter, search, sortBy]);

  return (
    <div className="pt-28 pb-20 min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-10">
          <p className="text-xs uppercase tracking-[0.26em] text-gold font-semibold">
            100% Pure Veg &amp; Eggless · Vadodara
          </p>
          <h1 className="font-editorial text-4xl sm:text-6xl font-semibold text-chocolate mt-2">
            {title}
          </h1>
          <p className="text-sm sm:text-base text-cocoa/80 mt-3">{subtitle}</p>
        </div>

        {/* Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 mb-8 border-b border-chocolate/10">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveFilter("all")}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors border ${
                activeFilter === "all"
                  ? "bg-chocolate text-vanilla border-chocolate"
                  : "bg-vanilla text-chocolate border-chocolate/12 hover:border-chocolate/35"
              }`}
            >
              All ({products.length})
            </button>
            {filterOptions.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setActiveFilter(opt.value)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors border ${
                  activeFilter === opt.value
                    ? "bg-chocolate text-vanilla border-chocolate"
                    : "bg-vanilla text-chocolate border-chocolate/12 hover:border-chocolate/35"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-cocoa/55 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter by name or flavour..."
                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-vanilla border border-chocolate/15 text-xs text-chocolate placeholder:text-cocoa/45 focus:outline-none focus:border-gold"
              />
            </div>

            <div className="flex items-center gap-2 bg-vanilla border border-chocolate/15 rounded-full px-3.5 py-2">
              <SlidersHorizontal className="w-3.5 h-3.5 text-cocoa/70" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="bg-transparent text-xs font-medium text-chocolate focus:outline-none"
              >
                <option value="featured">Featured</option>
                <option value="rating">Top Rated</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20 bg-vanilla rounded-3xl border border-chocolate/10">
            <p className="font-editorial text-2xl text-chocolate">
              No items matched your filter
            </p>
            <button
              onClick={() => {
                setActiveFilter("all");
                setSearch("");
              }}
              className="mt-4 px-6 py-2.5 rounded-full bg-chocolate text-vanilla text-xs font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
