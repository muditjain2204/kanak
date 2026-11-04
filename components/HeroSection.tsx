"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-r from-[#F6F0E6] via-[#FAF7F2] to-[#F3ECE0] border-b border-[#E8DEC8]">
      {/* Subtle luxury background radial light */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#DFBE82]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/3 w-80 h-80 bg-[#B88D44]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[580px] lg:min-h-[640px] items-center">
          {/* Left Editorial Content (lg:col-span-6) */}
          <div className="py-12 sm:py-16 lg:py-20 lg:col-span-6 z-10 space-y-6">
            {/* Eyebrow */}
            <div className="inline-flex items-center space-x-2">
              <span className="w-6 h-px bg-[#B88D44]" />
              <span className="text-[11px] sm:text-xs font-sans tracking-[0.25em] uppercase text-[#9E7335] font-semibold">
                The Art of Adornment
              </span>
              <span className="w-6 h-px bg-[#B88D44]" />
            </div>

            {/* Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[68px] leading-[1.08] text-[#1C1917] tracking-tight font-normal">
              Timeless <br />
              <span className="italic font-normal text-[#9E7335] bg-gradient-to-r from-[#9E7335] via-[#C5A059] to-[#805F35] bg-clip-text text-transparent">
                Brilliance
              </span>
            </h1>

            {/* Supporting Copy */}
            <p className="text-sm sm:text-base md:text-lg text-[#6B6156] font-sans font-light max-w-lg leading-relaxed">
              Exquisite designs, masterfully crafted for life&apos;s most meaningful moments. Rare gemstones and certified solitaires set in pure 18K and 22K gold.
            </p>

            {/* Action Buttons */}
            <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link
                href="/collections/all"
                className="btn-gold group"
              >
                <span>Discover Signature Pieces</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/consultation"
                className="btn-outline-gold"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#B88D44]" />
                <span>Bespoke Atelier</span>
              </Link>
            </div>

            {/* Trust Micro-Badges */}
            <div className="pt-6 border-t border-[#DFCEB8]/70 flex items-center space-x-6 text-[11px] text-[#7A7067] tracking-wider uppercase font-medium">
              <div>• 100% Certified Diamonds</div>
              <div>• BIS Hallmarked Gold</div>
              <div>• Insured Doorstep Delivery</div>
            </div>
          </div>

          {/* Right Model Photography (lg:col-span-6) */}
          <div className="relative lg:col-span-6 h-[420px] sm:h-[500px] lg:h-[640px] w-full flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-lg lg:max-w-none h-full overflow-hidden rounded-2xl lg:rounded-none">
              <Image
                src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=85&w=1200&auto=format&fit=crop"
                alt="Fine jewellery editorial model wearing KANAK diamond necklace and drop earrings"
                fill
                priority
                className="object-cover object-top lg:object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Soft overlay vignette gradient to blend seamlessly into warm ivory */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#F6F0E6]/80 via-transparent to-transparent lg:bg-gradient-to-l lg:from-transparent lg:via-transparent lg:to-[#FAF7F2]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
