"use client";

import React, { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowRight, MapPin, CheckCircle2, AlertCircle, Zap } from "lucide-react";
import { validatePincode, VADODARA_PINCODES } from "@/data/business";
import { useStore } from "@/store/useStore";

const ExpressBoxCanvas = dynamic(
  () => import("@/components/three/ExpressBoxCanvas"),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center">
        <div className="w-56 h-56 rounded-3xl bg-peach/40 animate-pulse" />
      </div>
    ),
  }
);

export default function ExpressDeliverySection() {
  const selectedPincode = useStore((s) => s.selectedPincode);
  const setPincode = useStore((s) => s.setPincode);

  const [inputPin, setInputPin] = useState(selectedPincode || "");
  const [checked, setChecked] = useState<ReturnType<typeof validatePincode> | "invalid" | null>(
    () => (selectedPincode ? validatePincode(selectedPincode) : null)
  );

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validatePincode(inputPin);
    if (res) {
      setChecked(res);
      setPincode(res.pincode);
    } else {
      setChecked("invalid");
    }
  };

  return (
    <section className="py-20 sm:py-28 bg-cream/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2.5rem] bg-vanilla border border-chocolate/10 shadow-[0_24px_64px_rgba(44,24,16,0.08)] p-6 sm:p-12 lg:p-16 grid lg:grid-cols-12 gap-10 items-center">
          {/* Left 3D Delivery Box */}
          <div className="lg:col-span-5 h-[340px] sm:h-[400px] w-full relative">
            <ExpressBoxCanvas />
          </div>

          {/* Right Content & Pincode Verifier */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-peach text-chocolate text-xs font-semibold tracking-wide">
              <Zap className="w-3.5 h-3.5 text-gold fill-gold" />
              <span>60–90 Minute Express Cake Delivery</span>
            </div>

            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold text-chocolate leading-[1.06]">
              Your Happiness Can&apos;t Wait.
            </h2>

            <p className="text-base text-cocoa/80 max-w-xl leading-relaxed">
              Every express order is baked fresh in our Manjalpur live kitchen, packed in insulated chilled boxes, and hand-delivered across Vadodara within 60–90 minutes.
            </p>

            {/* Real Pincode Verifier */}
            <div className="p-5 rounded-3xl bg-cream/70 border border-chocolate/10 space-y-3 max-w-lg">
              <p className="text-xs font-semibold uppercase tracking-wider text-cocoa/75 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-gold" />
                Verify Vadodara Delivery Availability
              </p>

              <form onSubmit={handleCheck} className="flex gap-2">
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={inputPin}
                  onChange={(e) => setInputPin(e.target.value.replace(/\D/g, ""))}
                  placeholder="Enter 6-digit pincode (e.g. 390011)"
                  className="flex-1 px-4 py-3 rounded-full bg-vanilla border border-chocolate/15 text-sm text-chocolate placeholder:text-cocoa/45 focus:outline-none focus:border-gold"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-full bg-chocolate text-vanilla text-sm font-semibold hover:bg-cocoa transition-colors"
                >
                  Check
                </button>
              </form>

              {checked && checked !== "invalid" && (
                <div className="flex items-center gap-2 text-xs text-emerald-800 font-medium pt-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>
                    Express delivery available in <strong>{checked.area}</strong> ({checked.estimatedMinutes}).
                  </span>
                </div>
              )}

              {checked === "invalid" && (
                <div className="flex items-start gap-2 text-xs text-rose-700 font-medium pt-1">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    We currently deliver across Vadodara pincodes ({VADODARA_PINCODES.slice(0, 5).map((p) => p.pincode).join(", ")}…). Contact us on WhatsApp for special nearby deliveries.
                  </span>
                </div>
              )}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#bestsellers"
                className="px-8 py-4 rounded-full bg-chocolate text-vanilla text-sm font-semibold inline-flex items-center gap-2 hover:bg-cocoa transition-all shadow-lg"
              >
                Order Express Cakes <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#custom-cake"
                className="px-6 py-4 rounded-full border border-chocolate/20 text-sm font-semibold text-chocolate hover:bg-cream transition-colors"
              >
                Schedule Midnight Surprise
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
