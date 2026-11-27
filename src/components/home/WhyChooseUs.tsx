"use client";

import React from "react";
import { motion } from "framer-motion";
import { Leaf, Flame, Zap, Award, Palette, ShieldCheck } from "lucide-react";

const PILLARS = [
  {
    icon: Leaf,
    title: "100% Eggless Cakes",
    desc: "Every single sponge, mousse, and ganache in our kitchen is 100% pure vegetarian and eggless.",
  },
  {
    icon: Flame,
    title: "Freshly Baked to Order",
    desc: "Live baking starts only after your order is placed—never frozen or kept on display for days.",
  },
  {
    icon: Zap,
    title: "Express Delivery",
    desc: "60–90 minute express delivery and midnight celebration slots across Vadodara.",
  },
  {
    icon: Award,
    title: "Premium Ingredients",
    desc: "Crafted with rich Belgian cocoa, fresh seasonal fruits, and dairy cream.",
  },
  {
    icon: Palette,
    title: "Custom Cake Designs",
    desc: "Bespoke multi-tier, theme, and edible photo cakes tailored to your celebration.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payments",
    desc: "Razorpay protected checkout with UPI, Cards, NetBanking, and Cash on Delivery.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-20 sm:py-28 bg-vanilla">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs uppercase tracking-[0.26em] text-gold font-semibold">
            The Cake Connection Promise
          </p>
          <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-chocolate mt-2">
            Crafted with Care, Trusted Since 2013
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PILLARS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="p-7 rounded-3xl bg-cream/55 border border-chocolate/8 hover:bg-cream transition-colors"
              >
                <div className="w-12 h-12 rounded-2xl bg-vanilla border border-chocolate/10 flex items-center justify-center text-gold shadow-sm mb-5">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-editorial text-2xl font-semibold text-chocolate">
                  {item.title}
                </h3>
                <p className="text-sm text-cocoa/75 mt-2 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
