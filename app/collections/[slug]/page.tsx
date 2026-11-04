"use client";

import React, { useState, useMemo } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ChevronRight, Filter, Sparkles } from "lucide-react";
import { PRODUCTS, CATEGORIES, EDITORIAL_COLLECTIONS } from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import { Product } from "@/types";

export default function CollectionPage() {
  const params = useParams();
  const slug = (params?.slug as string) || "all";

  const [selectedMetal, setSelectedMetal] = useState<string>("All");
  const [selectedPriceRange, setSelectedPriceRange] = useState<string>("All");
  const [sortBy, setSortBy] = useState<string>("featured");

  // Determine collection title & editorial intro
  const collectionInfo = useMemo(() => {
    if (slug === "all") {
      return {
        title: "All Fine Jewellery",
        description:
          "Explore the complete KANAK portfolio: certified solitaires, rare Colombian and Zambian gemstones, and royal heritage bridal sets.",
      };
    }

    const cat = CATEGORIES.find((c) => c.slug === slug);
    if (cat) {
      return {
        title: cat.name,
        description: `Handcrafted ${cat.name.toLowerCase()} sculpted in pure gold and conflict-free natural diamonds.`,
      };
    }

    const editorial = EDITORIAL_COLLECTIONS.find((e) => e.slug === slug);
    if (editorial) {
      return {
        title: editorial.title,
        description: editorial.subtitle,
      };
    }

    // fallback
    return {
      title: slug.replace(/-/g, " ").toUpperCase(),
      description: "Exclusive jewellery designs masterfully handcrafted by KANAK.",
    };
  }, [slug]);

  // Filter products
  const filteredProducts = useMemo(() => {
    let list: Product[] = [];

    if (slug === "all") {
      list = [...PRODUCTS];
    } else {
      list = PRODUCTS.filter((p) => {
        const matchesCategory = p.category === slug;
        const matchesCollection =
          p.collection?.toLowerCase().replace(/\s+/g, "-") === slug;
        return matchesCategory || matchesCollection;
      });
    }

    // Metal filter
    if (selectedMetal !== "All") {
      list = list.filter((p) =>
        p.materials.some((m) => m.toLowerCase().includes(selectedMetal.toLowerCase())) ||
        p.metalOptions?.some((m) => m.toLowerCase().includes(selectedMetal.toLowerCase()))
      );
    }

    // Price range filter
    if (selectedPriceRange === "under-150k") {
      list = list.filter((p) => p.price < 150000);
    } else if (selectedPriceRange === "150k-220k") {
      list = list.filter((p) => p.price >= 150000 && p.price <= 220000);
    } else if (selectedPriceRange === "over-220k") {
      list = list.filter((p) => p.price > 220000);
    }

    // Sorting
    if (sortBy === "price-low") {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      list.sort((a, b) => b.rating - a.rating);
    }

    return list;
  }, [slug, selectedMetal, selectedPriceRange, sortBy]);

  return (
    <div className="bg-[#FAF7F2] py-8 sm:py-14 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-xs text-[#7A7067] mb-6 font-sans">
          <Link href="/" className="hover:text-[#B88D44] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3 h-3 text-[#D8C7B0]" />
          <Link href="/collections/all" className="hover:text-[#B88D44] transition-colors">
            Collections
          </Link>
          <ChevronRight className="w-3 h-3 text-[#D8C7B0]" />
          <span className="text-[#1C1917] font-medium capitalize">{collectionInfo.title}</span>
        </nav>

        {/* Editorial Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <span className="text-[11px] font-sans uppercase tracking-[0.25em] text-[#9E7335] font-semibold block mb-2">
            The KANAK Collection
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#1C1917] font-normal mb-3">
            {collectionInfo.title}
          </h1>
          <p className="text-sm text-[#7A7067] font-sans font-light leading-relaxed">
            {collectionInfo.description}
          </p>
        </div>

        {/* Filter & Sort Toolbar */}
        <div className="bg-white rounded-xl p-4 sm:p-5 border border-[#EBE3D7] mb-8 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Metal Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-sans">
            <span className="text-[#7A7067] font-medium uppercase tracking-wider text-[11px] mr-1 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" /> Metal:
            </span>
            {["All", "Yellow Gold", "Rose Gold", "Platinum"].map((m) => (
              <button
                key={m}
                onClick={() => setSelectedMetal(m)}
                className={`px-3 py-1.5 rounded-full border transition-all ${
                  selectedMetal === m
                    ? "bg-[#2A2420] text-white border-[#2A2420]"
                    : "bg-[#FAF7F2] text-[#2A2420] border-[#D8C7B0] hover:border-[#8A6738]"
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          {/* Price Range & Sort Options */}
          <div className="flex flex-wrap items-center gap-3 text-xs font-sans w-full md:w-auto justify-between md:justify-end">
            {/* Price Filter */}
            <select
              value={selectedPriceRange}
              onChange={(e) => setSelectedPriceRange(e.target.value)}
              className="bg-[#FAF7F2] border border-[#D8C7B0] text-[#2A2420] rounded-lg px-3 py-2 focus:outline-none focus:border-[#8A6738]"
            >
              <option value="All">All Prices</option>
              <option value="under-150k">Under ₹1,50,000</option>
              <option value="150k-220k">₹1,50,000 – ₹2,20,000</option>
              <option value="over-220k">Above ₹2,20,000</option>
            </select>

            {/* Sort Selector */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-[#FAF7F2] border border-[#D8C7B0] text-[#2A2420] rounded-lg px-3 py-2 focus:outline-none focus:border-[#8A6738]"
            >
              <option value="featured">Featured Curations</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Client Rating</option>
            </select>

            <span className="text-[11px] text-[#7A7067] font-medium pl-1">
              {filteredProducts.length} Piece{filteredProducts.length === 1 ? "" : "s"}
            </span>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-12 text-center border border-[#EBE3D7] max-w-md mx-auto my-12 space-y-4">
            <Sparkles className="w-10 h-10 text-[#C5A059] mx-auto opacity-80" />
            <h3 className="font-serif text-xl text-[#1C1917]">No Jewellery Matches Filter</h3>
            <p className="text-xs text-[#7A7067] leading-relaxed">
              Try adjusting your metal or price criteria, or explore our complete catalog.
            </p>
            <button
              onClick={() => {
                setSelectedMetal("All");
                setSelectedPriceRange("All");
              }}
              className="px-5 py-2.5 bg-[#8A6738] text-white text-xs font-semibold uppercase tracking-wider rounded"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
