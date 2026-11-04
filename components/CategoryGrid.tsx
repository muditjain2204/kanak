"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { CATEGORIES } from "@/lib/data";

export default function CategoryGrid() {
  return (
    <section className="py-14 sm:py-18 bg-[#FAF7F2] border-b border-[#E8DEC8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category tiles */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {CATEGORIES.map((category) => (
            <Link
              key={category.id}
              href={`/collections/${category.slug}`}
              className="group flex flex-col items-center bg-[#FDFCFA] rounded-xl p-4 sm:p-5 border border-[#EBE3D7] hover:border-[#C5A059] shadow-xs hover:shadow-md transition-all duration-300"
            >
              {/* Image Container */}
              <div className="relative w-full aspect-square mb-4 rounded-lg overflow-hidden bg-[#F6EFE6]/40 flex items-center justify-center">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-contain p-2 group-hover:scale-108 transition-transform duration-500 ease-out"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                />
              </div>

              {/* Title & Accent Divider */}
              <div className="text-center w-full">
                <h3 className="font-serif text-xs sm:text-sm tracking-[0.2em] uppercase font-semibold text-[#1C1917] group-hover:text-[#9E7335] transition-colors">
                  {category.name}
                </h3>
                {/* Decorative micro divider */}
                <div className="flex items-center justify-center space-x-1 mt-2 text-[#D8C7B0] group-hover:text-[#9E7335] transition-colors">
                  <span className="w-2.5 h-px bg-current" />
                  <span className="w-1 h-1 rounded-full bg-current" />
                  <span className="w-2.5 h-px bg-current" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
