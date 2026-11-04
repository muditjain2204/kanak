"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, X, ArrowRight, Sparkles } from "lucide-react";
import { PRODUCTS } from "@/lib/data";
import { formatPrice } from "@/lib/utils";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.materials.some((m) => m.toLowerCase().includes(q)) ||
        (p.collection && p.collection.toLowerCase().includes(q))
    );
  }, [query]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const popularSearches = ["Solitaire", "Emerald", "South Sea Pearl", "Bridal Polki", "18K Gold Bangle"];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/60 backdrop-blur-xs transition-opacity animate-in fade-in">
      <div className="relative w-full max-w-2xl bg-[#FAF7F2] rounded-xl shadow-2xl border border-[#DFCEB8] overflow-hidden">
        {/* Search Input Bar */}
        <div className="p-4 sm:p-6 border-b border-[#EBE3D7] flex items-center space-x-3 bg-white">
          <Search className="w-5 h-5 text-[#9E7335]" />
          <input
            type="text"
            placeholder="Search diamond rings, emerald pendants, gold bangles..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="w-full bg-transparent text-base sm:text-lg text-[#1C1917] placeholder-[#9E948A] focus:outline-none font-sans"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="text-[#9E948A] hover:text-[#1C1917] p-1"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="ml-2 text-xs uppercase tracking-widest px-3 py-1.5 rounded-full border border-[#D8C7B0] text-[#7A7067] hover:bg-[#F4EFEA]"
          >
            Esc
          </button>
        </div>

        {/* Content Area */}
        <div className="max-h-[60vh] overflow-y-auto p-4 sm:p-6">
          {query.trim() === "" ? (
            <div>
              <p className="text-xs uppercase tracking-wider text-[#9E7335] font-semibold mb-3 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Popular Searches
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {popularSearches.map((term) => (
                  <button
                    key={term}
                    onClick={() => setQuery(term)}
                    className="text-xs font-sans px-3 py-1.5 rounded-full bg-[#F3ECE2] text-[#2A2420] hover:bg-[#B88D44] hover:text-white transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>

              <p className="text-xs uppercase tracking-wider text-[#7A7067] font-semibold mb-3">
                Curated Collections
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  { name: "Modern Heirlooms", slug: "modern-heirlooms" },
                  { name: "Color of Elegance", slug: "color-of-elegance" },
                  { name: "Everyday Essentials", slug: "everyday-essentials" },
                  { name: "Forever Begins Here", slug: "forever-begins-here" },
                  { name: "Solitaire Diamond Rings", slug: "rings" },
                  { name: "Bridal Jewellery", slug: "bridal" },
                ].map((item) => (
                  <Link
                    key={item.slug}
                    href={`/collections/${item.slug}`}
                    onClick={onClose}
                    className="text-xs text-[#2A2420] hover:text-[#B88D44] py-2 px-3 bg-white rounded border border-[#EFE8DC] transition-colors flex items-center justify-between"
                  >
                    <span>{item.name}</span>
                    <ArrowRight className="w-3 h-3 text-[#B88D44]" />
                  </Link>
                ))}
              </div>
            </div>
          ) : results.length > 0 ? (
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-wider text-[#7A7067] font-medium">
                Found {results.length} piece{results.length > 1 ? "s" : ""}
              </p>
              <div className="divide-y divide-[#EBE3D7]">
                {results.map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.slug}`}
                    onClick={onClose}
                    className="flex items-center gap-4 py-3 hover:bg-white/80 px-2 rounded-lg transition-colors group"
                  >
                    <div className="relative w-14 h-14 bg-white rounded-md overflow-hidden border border-[#EFE8DC] shrink-0">
                      <Image
                        src={product.images[0]?.url || ""}
                        alt={product.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-serif font-medium text-[#1C1917] group-hover:text-[#B88D44] transition-colors truncate">
                        {product.name}
                      </h4>
                      <p className="text-xs text-[#7A7067] capitalize truncate">
                        {product.category} • {product.materials[0]}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-sm font-semibold text-[#1C1917]">
                        {formatPrice(product.price)}
                      </div>
                      <span className="text-[10px] text-[#B88D44] uppercase tracking-wider font-medium">
                        View Piece →
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <div className="py-8 text-center text-[#7A7067]">
              <p className="font-serif text-lg text-[#1C1917] mb-1">No jewellery found</p>
              <p className="text-xs text-[#7A7067]">
                We could not find matching pieces for &ldquo;{query}&rdquo;. Try browsing our collections or contacting our private concierge.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
