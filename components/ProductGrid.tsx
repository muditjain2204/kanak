"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductCard from "./ProductCard";
import { Product } from "@/types";

interface ProductGridProps {
  products: Product[];
  title?: string;
  eyebrow?: string;
  viewAllLink?: string;
}

export default function ProductGrid({
  products,
  title = "Loved Most",
  eyebrow = "OUR SIGNATURE SELECTION",
  viewAllLink = "/collections/all?filter=bestsellers",
}: ProductGridProps) {
  return (
    <section className="py-14 sm:py-20 bg-[#FAF7F2] border-b border-[#E8DEC8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12 border-b border-[#E8DEC8] pb-4">
          <div>
            <span className="text-[11px] font-sans uppercase tracking-[0.25em] text-[#9E7335] font-semibold block mb-1">
              {eyebrow}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#1C1917] font-normal">
              {title}
            </h2>
          </div>

          {viewAllLink && (
            <Link
              href={viewAllLink}
              className="mt-3 sm:mt-0 inline-flex items-center space-x-1.5 text-xs font-sans uppercase tracking-[0.18em] font-semibold text-[#8A6738] hover:text-[#72532A] transition-colors group"
            >
              <span>View All Best Sellers</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          )}
        </div>

        {/* Product Cards Grid - 6 products on desktop matching reference mockup */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 sm:gap-5">
          {products.map((product, idx) => (
            <ProductCard key={product.id} product={product} priority={idx < 2} />
          ))}
        </div>
      </div>
    </section>
  );
}
