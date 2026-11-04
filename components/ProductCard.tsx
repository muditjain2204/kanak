"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Heart, ShoppingBag, Star } from "lucide-react";
import { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/lib/cart-context";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export default function ProductCard({ product, priority = false }: ProductCardProps) {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const isWishlisted = isInWishlist(product.id);

  // Drag-to-rotate multi angle support
  const touchStartX = useRef<number | null>(null);
  const isDragging = useRef(false);

  const images = product.images && product.images.length > 0
    ? product.images
    : [{ id: "fallback", url: "", angleName: "Front Elevation", alt: product.name }];

  const totalImages = images.length;

  const handleNextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % totalImages);
  };

  const handlePrevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + totalImages) % totalImages);
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  // Touch swipe support for touch devices
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        setCurrentImageIndex((prev) => (prev + 1) % totalImages);
      } else {
        setCurrentImageIndex((prev) => (prev - 1 + totalImages) % totalImages);
      }
    }
    touchStartX.current = null;
  };

  // Mouse drag support for smooth angle rotation
  const handleMouseDown = (e: React.MouseEvent) => {
    touchStartX.current = e.clientX;
    isDragging.current = true;
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    if (!isDragging.current || touchStartX.current === null) return;
    const diff = touchStartX.current - e.clientX;
    if (Math.abs(diff) > 35) {
      if (diff > 0) {
        setCurrentImageIndex((prev) => (prev + 1) % totalImages);
      } else {
        setCurrentImageIndex((prev) => (prev - 1 + totalImages) % totalImages);
      }
    }
    touchStartX.current = null;
    isDragging.current = false;
  };

  const activeImage = images[currentImageIndex] || images[0];

  return (
    <div
      className="group relative flex flex-col bg-[#FDFCFA] rounded-xl overflow-hidden border border-[#EBE3D7] hover:border-[#C5A059] shadow-xs hover:shadow-md transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image Viewer Container */}
      <div
        className="relative w-full aspect-square bg-[#FAF7F2] overflow-hidden select-none cursor-pointer"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
      >
        <Link href={`/products/${product.slug}`} className="block w-full h-full">
          <Image
            src={activeImage.url}
            alt={activeImage.alt || product.name}
            fill
            priority={priority}
            className="object-contain p-4 group-hover:scale-105 transition-all duration-500 ease-out"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </Link>

        {/* Wishlist Heart Button (Top Right) */}
        <button
          onClick={handleToggleWishlist}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className={`absolute top-3 right-3 z-20 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
            isWishlisted
              ? "bg-[#8A6738] text-white shadow-sm"
              : "bg-white/85 text-[#7A7067] hover:text-[#8A6738] hover:bg-white shadow-xs"
          }`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? "fill-current" : ""}`} />
        </button>

        {/* Quick Add To Bag Button (Bottom Right) */}
        <button
          onClick={handleQuickAdd}
          aria-label={`Add ${product.name} to shopping bag`}
          className="absolute bottom-3 right-3 z-20 w-8 h-8 rounded-full bg-white/90 hover:bg-[#8A6738] text-[#2A2420] hover:text-white shadow-xs flex items-center justify-center transition-colors"
          title="Quick Add to Bag"
        >
          <ShoppingBag className="w-4 h-4" />
        </button>

        {/* Multi-Angle Cycling Arrows */}
        {totalImages > 1 && (
          <>
            <button
              onClick={handlePrevImage}
              aria-label="Previous viewing angle"
              className={`absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-7 h-7 rounded-full bg-white/85 hover:bg-white text-[#2A2420] shadow-sm flex items-center justify-center transition-opacity duration-200 ${
                isHovered ? "opacity-100" : "opacity-0 sm:opacity-0"
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNextImage}
              aria-label="Next viewing angle"
              className={`absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-7 h-7 rounded-full bg-white/85 hover:bg-white text-[#2A2420] shadow-sm flex items-center justify-center transition-opacity duration-200 ${
                isHovered ? "opacity-100" : "opacity-0 sm:opacity-0"
              }`}
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Viewing Angle Badge & Dots */}
            <div className="absolute bottom-2.5 left-3 z-10 flex items-center space-x-1.5 bg-black/45 backdrop-blur-xs px-2 py-0.5 rounded-full text-white text-[10px]">
              <span className="font-medium tracking-tight">
                {currentImageIndex + 1}/{totalImages}
              </span>
              <span className="text-[9px] text-[#DFBE82] hidden md:inline truncate max-w-[80px]">
                {activeImage.angleName}
              </span>
            </div>
          </>
        )}

        {/* New Arrival or Bestseller Tag */}
        {product.isNewArrival && (
          <span className="absolute top-3 left-3 z-10 bg-[#2A2420] text-[#FAF7F2] text-[9px] font-sans uppercase tracking-widest px-2 py-0.5 rounded-xs">
            New Arrival
          </span>
        )}
      </div>

      {/* Product Details Section */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-2">
        <div>
          <Link href={`/products/${product.slug}`}>
            <h3 className="font-serif text-sm sm:text-base font-normal text-[#1C1917] hover:text-[#9E7335] transition-colors leading-snug">
              {product.name}
            </h3>
          </Link>
          <p className="text-[11px] text-[#7A7067] font-sans mt-0.5 truncate">
            {product.materials.join(" • ")}
          </p>
        </div>

        {/* Price and Rating */}
        <div className="pt-2 border-t border-[#EBE3D7]/60 flex items-baseline justify-between">
          <div>
            <span className="text-sm sm:text-base font-semibold text-[#1C1917]">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="ml-2 text-xs text-[#9E948A] line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          {/* Star Rating */}
          <div className="flex items-center space-x-1 text-[11px] text-[#7A7067]">
            <div className="flex text-[#C5A059]">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3 h-3 ${
                    i < Math.floor(product.rating)
                      ? "fill-current"
                      : "text-[#D8C7B0]"
                  }`}
                />
              ))}
            </div>
            <span className="text-[10px] text-[#9E948A]">({product.reviewCount})</span>
          </div>
        </div>
      </div>
    </div>
  );
}
