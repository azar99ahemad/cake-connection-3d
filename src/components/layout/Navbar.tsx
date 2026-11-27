"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Heart,
  ShoppingBag,
  Menu,
  X,
} from "lucide-react";
import { useStore } from "@/store/useStore";

const NAV_LINKS = [
  { label: "Home", href: "#hero-section" },
  { label: "Occasions", href: "#occasions" },
  { label: "Cakes", href: "#bestsellers" },
  { label: "Flowers", href: "#flowers" },
  { label: "Gift Combos", href: "#combos" },
  { label: "Custom Cakes", href: "#custom-cake" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const cart = useStore((s) => s.cart);
  const wishlist = useStore((s) => s.wishlist);
  const setCartOpen = useStore((s) => s.setCartOpen);
  const setSearchOpen = useStore((s) => s.setSearchOpen);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
          scrolled
            ? "glass-cream shadow-[0_8px_32px_rgba(44,24,16,0.06)] py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#hero-section" className="group flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-full bg-chocolate text-vanilla flex items-center justify-center font-editorial text-lg font-semibold tracking-wider shadow-sm group-hover:scale-105 transition-transform">
              CC
            </span>
            <div className="flex flex-col">
              <span className="font-editorial text-lg sm:text-xl font-semibold tracking-[0.14em] text-chocolate leading-none">
                CAKE CONNECTION
              </span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-cocoa/70 mt-0.5">
                Vadodara · Est. 2013
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-chocolate/90">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-gold transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Icons */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search cakes and gifts"
              className="p-2.5 rounded-full hover:bg-chocolate/5 text-chocolate transition-colors"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            <a
              href="#bestsellers"
              aria-label="Wishlist items"
              className="p-2.5 rounded-full hover:bg-chocolate/5 text-chocolate transition-colors relative"
            >
              <Heart className="w-[18px] h-[18px]" />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-blush text-chocolate text-[10px] font-bold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </a>

            <button
              onClick={() => setCartOpen(true)}
              aria-label="Open shopping bag"
              className="flex items-center gap-2 pl-2.5 pr-3.5 py-2 rounded-full bg-chocolate text-vanilla hover:bg-cocoa transition-colors shadow-sm"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="text-xs font-semibold">{cartCount}</span>
            </button>

            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="lg:hidden p-2 rounded-full hover:bg-chocolate/5 text-chocolate"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-chocolate/40 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 top-0 bottom-0 w-80 max-w-[85vw] bg-vanilla p-6 flex flex-col justify-between shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-chocolate/10">
                  <span className="font-editorial text-xl font-semibold tracking-wider text-chocolate">
                    CAKE CONNECTION
                  </span>
                  <button
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    className="p-2 rounded-full hover:bg-chocolate/5"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="mt-6 flex flex-col gap-2">
                  {NAV_LINKS.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="px-4 py-3 rounded-2xl text-base font-medium text-chocolate hover:bg-peach/45 transition-colors"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-chocolate/10 text-xs text-cocoa/75">
                <p className="font-semibold text-chocolate">100% Pure Veg &amp; Eggless</p>
                <p className="mt-1">Manjalpur, Vadodara · Open till 12:00 AM</p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
