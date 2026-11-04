"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, Hammer, Award, ArrowRight } from "lucide-react";

export default function CraftsmanshipSection() {
  const pillars = [
    {
      icon: Sparkles,
      title: "Ethically Sourced Materials",
      description: "100% conflict-free diamonds and responsibly mined gold.",
    },
    {
      icon: Hammer,
      title: "Handcrafted by Master Artisans",
      description: "Centuries-old Indian bench skills united with micro-setting precision.",
    },
    {
      icon: Award,
      title: "Heirloom Quality Guaranteed",
      description: "Rigorous 14-point laboratory inspections on every jewel.",
    },
  ];

  return (
    <section id="craftsmanship" className="py-16 sm:py-24 bg-[#F7F3EB] border-b border-[#E8DEC8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Text and Pillars (lg:col-span-6) */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-[11px] font-sans uppercase tracking-[0.25em] text-[#9E7335] font-semibold block">
              Crafted To Be Cherished
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#1C1917] font-normal leading-tight">
              The Beauty Behind <br />
              <span className="italic text-[#9E7335]">Every Detail</span>
            </h2>

            <p className="text-sm sm:text-base text-[#6B6156] font-sans font-light leading-relaxed max-w-xl">
              At KANAK, each creation is a celebration of artistry, heritage, and intention. Our master artisans handcraft every piece using ethically sourced gold and conflict-free diamonds, ensuring exceptional quality that lasts a lifetime.
            </p>

            {/* 3 Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-4">
              {pillars.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div key={idx} className="space-y-2">
                    <div className="w-10 h-10 rounded-full bg-[#FAF7F2] border border-[#DFCEB8] flex items-center justify-center text-[#B88D44]">
                      <IconComponent className="w-5 h-5 stroke-[1.6]" />
                    </div>
                    <h4 className="font-serif text-sm font-medium text-[#1C1917] leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-[11px] text-[#7A7067] font-sans font-light leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="pt-4">
              <Link
                href="/consultation"
                className="inline-flex items-center space-x-2 text-xs font-sans uppercase tracking-[0.18em] font-semibold text-[#8A6738] hover:text-[#72532A] transition-colors group"
              >
                <span>Visit Our Atelier Concierge</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Right Image: Jeweler working on ring with tweezers (lg:col-span-6) */}
          <div className="lg:col-span-6 relative">
            <div className="relative h-[380px] sm:h-[460px] rounded-2xl overflow-hidden shadow-lg border border-[#DFCEB8]">
              <Image
                src="https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?q=85&w=1200&auto=format&fit=crop"
                alt="KANAK master goldsmith examining diamond ring setting with jeweler tweezers"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white bg-black/40 backdrop-blur-xs p-3.5 rounded-lg border border-white/10 text-xs">
                <span className="font-serif text-sm block font-medium">Bespoke Workshop, Mumbai & Jaipur</span>
                <span className="text-[11px] text-[#EFE8DC]/80 font-light">
                  Hand-setting individual brilliant facets under 40x microscopic inspection.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
