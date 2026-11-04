"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingBag, Trash2, ArrowRight } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/utils";

export default function WishlistPage() {
  const { wishlist, removeFromWishlist, moveWishlistToCart, wishlistCount } = useCart();

  if (wishlist.length === 0) {
    return (
      <div className="bg-[#FAF7F2] py-24 min-h-[70vh] flex items-center justify-center">
        <div className="max-w-md mx-auto text-center space-y-5 px-4">
          <div className="w-20 h-20 bg-white border border-[#DFCEB8] rounded-full flex items-center justify-center mx-auto text-[#B88D44]">
            <Heart className="w-8 h-8 stroke-[1.5]" />
          </div>
          <h1 className="font-serif text-3xl text-[#1C1917]">Your Wishlist is Empty</h1>
          <p className="text-xs sm:text-sm text-[#7A7067] leading-relaxed">
            Curate your personal collection of treasured jewellery. Click the heart icon on any piece while exploring to save it for your special moment.
          </p>
          <div className="pt-2">
            <Link
              href="/collections/all"
              className="inline-flex items-center space-x-2 px-8 py-3.5 bg-[#8A6738] hover:bg-[#72532A] text-white text-xs font-semibold uppercase tracking-widest rounded shadow-md transition-all"
            >
              <span>Explore Signature Pieces</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF7F2] py-10 sm:py-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center sm:text-left">
          <span className="text-[11px] font-sans uppercase tracking-[0.25em] text-[#9E7335] font-semibold block mb-1">
            Personal Portfolio
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#1C1917]">
            My Saved Jewels ({wishlistCount})
          </h1>
          <p className="text-xs sm:text-sm text-[#7A7067] mt-1 font-light">
            Your favored creations, preserved for your private consultation or acquisition.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlist.map((item) => (
            <div
              key={item.product.id}
              className="bg-white rounded-xl border border-[#EBE3D7] hover:border-[#8A6738] overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="relative aspect-square bg-[#FAF7F2]">
                <Image
                  src={item.product.images[0]?.url || ""}
                  alt={item.product.name}
                  fill
                  className="object-contain p-4"
                />
                <button
                  onClick={() => removeFromWishlist(item.product.id)}
                  aria-label="Remove from wishlist"
                  className="absolute top-3 right-3 p-1.5 bg-white/90 hover:bg-white text-[#A93226] rounded-full shadow-xs"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <span className="text-[10px] font-sans uppercase tracking-widest text-[#9E7335] block">
                    {item.product.category}
                  </span>
                  <Link
                    href={`/products/${item.product.slug}`}
                    className="font-serif text-base text-[#1C1917] hover:text-[#9E7335] transition-colors block mt-1"
                  >
                    {item.product.name}
                  </Link>
                  <p className="text-xs text-[#7A7067] line-clamp-1 mt-0.5">
                    {item.product.materials.join(" • ")}
                  </p>
                  <div className="text-sm font-semibold text-[#1C1917] mt-2">
                    {formatPrice(item.product.price)}
                  </div>
                </div>

                <div className="pt-2 border-t border-[#EFE8DC] flex gap-2">
                  <button
                    onClick={() => moveWishlistToCart(item.product)}
                    className="flex-1 py-2.5 bg-[#8A6738] hover:bg-[#72532A] text-white text-xs font-semibold uppercase tracking-wider rounded flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Move to Bag</span>
                  </button>
                  <Link
                    href={`/products/${item.product.slug}`}
                    className="px-3 py-2.5 border border-[#D8C7B0] hover:border-[#8A6738] text-[#2A2420] text-xs uppercase tracking-wider rounded flex items-center justify-center transition-colors"
                  >
                    Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
