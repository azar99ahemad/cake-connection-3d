import React from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, MessageCircle, ShieldCheck } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";

export default function Footer() {
  return (
    <footer id="contact" className="bg-chocolate text-vanilla/90 pt-16 pb-8 border-t border-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-vanilla/10">
          {/* Brand */}
          <div className="space-y-4">
            <div>
              <span className="font-editorial text-2xl font-semibold tracking-[0.14em] text-vanilla">
                CAKE CONNECTION
              </span>
              <p className="text-xs uppercase tracking-[0.22em] text-gold mt-1">
                Est. 2013 · Vadodara
              </p>
            </div>
            <p className="text-sm text-vanilla/75 leading-relaxed">
              Vadodara&apos;s premier FSSAI-certified, 100% Pure Veg &amp; Eggless Live Cake bakery. Handcrafted fresh to order by Head Chef Mr. Bipul Singh and delivered with love till midnight.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Cake Connection"
                className="w-10 h-10 rounded-full bg-vanilla/10 hover:bg-gold hover:text-chocolate flex items-center justify-center transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-vanilla/10 hover:bg-gold hover:text-chocolate flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href={BUSINESS_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-vanilla/10 hover:bg-gold hover:text-chocolate flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-editorial text-xl font-semibold text-vanilla mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-vanilla/75">
              <li><a href="#bestsellers" className="hover:text-gold transition-colors">Bestselling Cakes</a></li>
              <li><a href="#flowers" className="hover:text-gold transition-colors">Fresh Flowers</a></li>
              <li><a href="#combos" className="hover:text-gold transition-colors">Gift Combos</a></li>
              <li><a href="#custom-cake" className="hover:text-gold transition-colors">Custom Cakes</a></li>
              <li><a href="#about" className="hover:text-gold transition-colors">Our Story</a></li>
              <li><a href="#reviews" className="hover:text-gold transition-colors">Customer Reviews</a></li>
              <li><a href="#contact" className="hover:text-gold transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Cake Categories */}
          <div>
            <h4 className="font-editorial text-xl font-semibold text-vanilla mb-4">
              Occasions
            </h4>
            <ul className="space-y-2.5 text-sm text-vanilla/75">
              <li><a href="#occasions" className="hover:text-gold transition-colors">Birthday Cakes</a></li>
              <li><a href="#occasions" className="hover:text-gold transition-colors">Anniversary Cakes</a></li>
              <li><a href="#occasions" className="hover:text-gold transition-colors">Love &amp; Romance</a></li>
              <li><a href="#bestsellers" className="hover:text-gold transition-colors">Chocolate &amp; Truffle</a></li>
              <li><a href="#bestsellers" className="hover:text-gold transition-colors">Fresh Fruit Cakes</a></li>
              <li><a href="#custom-cake" className="hover:text-gold transition-colors">Custom Photo Cakes</a></li>
              <li><a href="#why-us" className="hover:text-gold transition-colors">100% Eggless Promise</a></li>
            </ul>
          </div>

          {/* Contact & Delivery */}
          <div className="space-y-3 text-sm text-vanilla/75">
            <h4 className="font-editorial text-xl font-semibold text-vanilla mb-4">
              Visit &amp; Contact
            </h4>
            <p className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-gold shrink-0 mt-1" />
              <span>{BUSINESS_INFO.address}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-gold shrink-0" />
              <a href={`tel:${BUSINESS_INFO.rawPhone}`} className="hover:text-gold">
                {BUSINESS_INFO.phone}
              </a>
            </p>
            <p className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-gold shrink-0" />
              <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-gold break-all">
                {BUSINESS_INFO.email}
              </a>
            </p>
            <p className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-gold shrink-0" />
              <span>{BUSINESS_INFO.hours}</span>
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-vanilla/60">
          <div className="flex flex-wrap items-center gap-4">
            <span>© {new Date().getFullYear()} Cake Connection Vadodara. All rights reserved.</span>
            <a href="#why-us" className="hover:text-gold">100% Eggless Promise</a>
            <a href="#contact" className="hover:text-gold">Delivery Info</a>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-vanilla/8 text-vanilla/80 border border-vanilla/10">
              <ShieldCheck className="w-3.5 h-3.5 text-gold" />
              Razorpay Protected · UPI · Cards · NetBanking · COD
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
