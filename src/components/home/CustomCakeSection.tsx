"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Upload, MessageCircle, Sparkles, CheckCircle2 } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { useStore } from "@/store/useStore";

const FLAVORS = [
  "Belgian Choco Truffle",
  "Red Velvet Cream Cheese",
  "Exotic Fresh Fruit",
  "Pineapple Crunch",
  "Strawberry Velvet",
  "Butterscotch Praline",
  "Lotus Biscoff",
];

const WEIGHTS = ["500g", "1kg", "1.5kg (2-Tier)", "2kg (2-Tier)", "3kg+ (Grand Tier)"];

const THEMES = [
  "Minimalist Floral",
  "Birthday Milestone",
  "Anniversary Gold & Ivory",
  "Kids Cartoon / Superhero",
  "Edible Photo Cake",
  "Engagement / Wedding",
];

export default function CustomCakeSection() {
  const addCustomRequest = useStore((s) => s.addCustomRequest);

  const [flavor, setFlavor] = useState(FLAVORS[0]);
  const [weight, setWeight] = useState(WEIGHTS[1]);
  const [theme, setTheme] = useState(THEMES[0]);
  const [message, setMessage] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [deliverySlot, setDeliverySlot] = useState("Evening (4 PM – 8 PM)");
  const [phone, setPhone] = useState("");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>("");
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => setPreviewUrl(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `CC-CUST-${Date.now().toString().slice(-6)}`;
    addCustomRequest({
      id,
      flavor,
      weight,
      theme,
      message,
      deliveryDate,
      deliverySlot,
      referenceImageName: fileName || undefined,
      customerPhone: phone,
      createdAt: new Date().toISOString(),
    });
    setSubmittedId(id);
  };

  const whatsappText = encodeURIComponent(
    `Hi Cake Connection! I'd like to customize a 100% eggless cake:\n• Flavor: ${flavor}\n• Weight: ${weight}\n• Theme: ${theme}\n• Message: ${message || "None"}\n• Date: ${deliveryDate || "Flexible"} (${deliverySlot})`
  );

  return (
    <section id="custom-cake" className="py-20 sm:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Storytelling */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pastel-pink/55 text-chocolate text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-gold" />
              <span>Bespoke Patisserie Studio</span>
            </div>

            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold text-chocolate leading-[1.06]">
              Your Imagination. Our Creation.
            </h2>

            <p className="text-base text-cocoa/80 leading-relaxed">
              Share your vision, theme, or reference photo with Head Chef Mr. Bipul Singh&apos;s team. Every custom cake is handcrafted 100% eggless from scratch in our Vadodara kitchen.
            </p>

            <div className="relative h-64 sm:h-72 rounded-3xl overflow-hidden shadow-lg border border-chocolate/10">
              <Image
                src="https://www.cakeconnection.in/images/cakes/2-step-overloaded-chocolate-tier-cake.jpg"
                alt="Custom Multi-Tier Cake Craftsmanship"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 450px"
              />
            </div>

            <a
              href={`https://wa.me/${BUSINESS_INFO.rawPhone}?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors shadow-md"
            >
              <MessageCircle className="w-4 h-4" />
              Consult Directly on WhatsApp
            </a>
          </div>

          {/* Right Interactive Builder Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="bg-vanilla rounded-[2rem] p-6 sm:p-10 border border-chocolate/10 shadow-[0_20px_50px_rgba(44,24,16,0.06)] space-y-6"
            >
              {submittedId && (
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start gap-3 text-emerald-900">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-semibold">
                      Customization Request Saved ({submittedId})
                    </p>
                    <p className="text-emerald-800/85 mt-0.5">
                      For instant confirmation &amp; pricing, tap &ldquo;Consult Directly on WhatsApp&rdquo; or our team will reach out on {phone}.
                    </p>
                  </div>
                </div>
              )}

              {/* Flavor */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-cocoa/75 mb-2.5">
                  1. Select Cake Flavor
                </label>
                <div className="flex flex-wrap gap-2">
                  {FLAVORS.map((f) => (
                    <button
                      type="button"
                      key={f}
                      onClick={() => setFlavor(f)}
                      className={`px-3.5 py-2 rounded-full text-xs font-medium border transition-colors ${
                        flavor === f
                          ? "bg-chocolate text-vanilla border-chocolate"
                          : "bg-cream/60 text-chocolate border-chocolate/10 hover:border-chocolate/30"
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              {/* Weight & Theme */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-cocoa/75 mb-2">
                    2. Size &amp; Weight
                  </label>
                  <select
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl bg-cream/60 border border-chocolate/15 text-sm text-chocolate focus:outline-none focus:border-gold"
                  >
                    {WEIGHTS.map((w) => (
                      <option key={w} value={w}>
                        {w}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-cocoa/75 mb-2">
                    3. Cake Theme
                  </label>
                  <select
                    value={theme}
                    onChange={(e) => setTheme(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl bg-cream/60 border border-chocolate/15 text-sm text-chocolate focus:outline-none focus:border-gold"
                  >
                    {THEMES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Reference Photo Upload */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-cocoa/75 mb-2">
                  4. Upload Reference Photo (Optional)
                </label>
                <label className="flex items-center gap-4 p-4 rounded-2xl border border-dashed border-chocolate/25 bg-cream/40 hover:bg-cream/70 cursor-pointer transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-vanilla flex items-center justify-center border border-chocolate/10 shrink-0 overflow-hidden">
                    {previewUrl ? (
                      <img
                        src={previewUrl}
                        alt="Reference preview"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Upload className="w-5 h-5 text-cocoa/70" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-chocolate truncate">
                      {fileName || "Choose inspiration or photo cake image"}
                    </p>
                    <p className="text-xs text-cocoa/65">
                      PNG, JPG up to 10MB
                    </p>
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Message & Phone */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-cocoa/75 mb-2">
                    5. Custom Message on Cake
                  </label>
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="e.g., Happy 25th Anniversary!"
                    className="w-full px-4 py-3 rounded-2xl bg-cream/60 border border-chocolate/15 text-sm text-chocolate placeholder:text-cocoa/45 focus:outline-none focus:border-gold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-cocoa/75 mb-2">
                    6. Your Phone / WhatsApp
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-4 py-3 rounded-2xl bg-cream/60 border border-chocolate/15 text-sm text-chocolate placeholder:text-cocoa/45 focus:outline-none focus:border-gold"
                  />
                </div>
              </div>

              {/* Date & Time */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-cocoa/75 mb-2">
                    7. Preferred Delivery Date
                  </label>
                  <input
                    type="date"
                    required
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl bg-cream/60 border border-chocolate/15 text-sm text-chocolate focus:outline-none focus:border-gold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-cocoa/75 mb-2">
                    8. Preferred Time Slot
                  </label>
                  <select
                    value={deliverySlot}
                    onChange={(e) => setDeliverySlot(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl bg-cream/60 border border-chocolate/15 text-sm text-chocolate focus:outline-none focus:border-gold"
                  >
                    <option>Morning (9 AM – 12 PM)</option>
                    <option>Afternoon (12 PM – 4 PM)</option>
                    <option>Evening (4 PM – 8 PM)</option>
                    <option>Midnight (11 PM – 12 AM)</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-full bg-chocolate text-vanilla text-sm font-semibold hover:bg-cocoa transition-colors shadow-lg"
              >
                Submit Custom Cake Request
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
