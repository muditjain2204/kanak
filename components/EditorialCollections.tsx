"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { EDITORIAL_COLLECTIONS } from "@/lib/data";

export default function EditorialCollections() {
  return (
    <section className="py-14 sm:py-18 bg-[#FAF7F2] border-b border-[#E8DEC8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {EDITORIAL_COLLECTIONS.map((item) => (
            <Link
              key={item.id}
              href={`/collections/${item.slug}`}
              className="group relative h-80 sm:h-96 rounded-xl overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between p-6 border border-[#E8DEC8]"
            >
              {/* Background Image with warm filter */}
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-106 transition-transform duration-700 ease-out"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />

              {/* Gradient Scrim for readable typography */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/35 group-hover:via-black/20 transition-all duration-300" />

              {/* Top Text Content */}
              <div className="relative z-10 space-y-1.5">
                <h3 className="font-serif text-xl sm:text-2xl text-white font-normal tracking-wide">
                  {item.title}
                </h3>
                <p className="text-xs text-[#EFE8DC]/90 font-sans font-light leading-relaxed max-w-[220px]">
                  {item.subtitle}
                </p>
              </div>

              {/* Bottom CTA */}
              <div className="relative z-10">
                <span className="inline-flex items-center space-x-1.5 text-[11px] font-sans uppercase tracking-[0.2em] font-semibold text-[#DFBE82] group-hover:text-white transition-colors">
                  <span>Explore</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
