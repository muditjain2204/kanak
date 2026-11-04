"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ShieldCheck,
  Truck,
  RotateCcw,
  CheckCircle2,
} from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/utils";

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, clearCart, cartTotal } = useCart();
  const [coupon, setCoupon] = useState("");
  const [discountApplied, setDiscountApplied] = useState(false);
  const [isOrdering, setIsOrdering] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  const discountAmount = discountApplied ? Math.round(cartTotal * 0.05) : 0;
  const finalTotal = cartTotal - discountAmount;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (coupon.trim().toUpperCase() === "KANAKROYAL" || coupon.trim().toUpperCase() === "HERITAGE") {
      setDiscountApplied(true);
    } else {
      alert("Please use promotional code 'KANAKROYAL' for 5% royal privileges.");
    }
  };

  const handleSimulateCheckout = () => {
    setIsOrdering(true);
    setTimeout(() => {
      setIsOrdering(false);
      setOrderComplete(true);
      clearCart();
    }, 1200);
  };

  if (orderComplete) {
    return (
      <div className="bg-[#FAF7F2] py-20 min-h-[70vh] flex items-center justify-center">
        <div className="max-w-lg mx-auto bg-white p-8 sm:p-12 rounded-2xl border border-[#DFCEB8] text-center shadow-lg space-y-6">
          <div className="w-20 h-20 bg-[#EAF5EC] text-[#2E7D32] rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <span className="text-[11px] font-sans uppercase tracking-[0.25em] text-[#9E7335] font-semibold block">
            Order Confirmed
          </span>
          <h1 className="font-serif text-3xl text-[#1C1917]">
            Thank You for Entrusting KANAK
          </h1>
          <p className="text-xs sm:text-sm text-[#7A7067] leading-relaxed">
            Your piece is being prepared by our master artisans with white-glove packaging. A confirmation and insured tracking dossier have been transmitted to your email.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/collections/all"
              className="px-8 py-3.5 bg-[#8A6738] text-white text-xs font-semibold uppercase tracking-widest rounded"
            >
              Continue Exploring
            </Link>
            <Link
              href="/account"
              className="px-6 py-3.5 border border-[#D8C7B0] text-[#2A2420] text-xs font-semibold uppercase tracking-wider rounded hover:bg-[#FAF7F2]"
            >
              View My Account
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="bg-[#FAF7F2] py-24 min-h-[70vh] flex items-center justify-center">
        <div className="max-w-md mx-auto text-center space-y-5 px-4">
          <div className="w-20 h-20 bg-white border border-[#DFCEB8] rounded-full flex items-center justify-center mx-auto text-[#B88D44]">
            <ShoppingBag className="w-8 h-8 stroke-[1.5]" />
          </div>
          <h1 className="font-serif text-3xl text-[#1C1917]">Your Shopping Bag is Empty</h1>
          <p className="text-xs sm:text-sm text-[#7A7067] leading-relaxed">
            Every timeless jewelry collection begins with a single brilliant acquisition. Explore our certified solitaires, South Sea pearls, and royal heirlooms.
          </p>
          <div className="pt-2">
            <Link
              href="/collections/all"
              className="inline-flex items-center space-x-2 px-8 py-3.5 bg-[#8A6738] hover:bg-[#72532A] text-white text-xs font-semibold uppercase tracking-widest rounded shadow-md transition-all"
            >
              <span>Discover Signature Pieces</span>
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
        <div className="mb-8">
          <span className="text-[11px] font-sans uppercase tracking-[0.25em] text-[#9E7335] font-semibold block mb-1">
            Review Your Selection
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#1C1917]">
            Shopping Bag ({cart.reduce((s, i) => s + i.quantity, 0)})
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Cart Items List (lg:col-span-8) */}
          <div className="lg:col-span-8 space-y-4">
            {cart.map((item, idx) => (
              <div
                key={`${item.product.id}-${item.selectedMetal}-${item.selectedSize}-${idx}`}
                className="bg-white rounded-xl p-5 sm:p-6 border border-[#EBE3D7] flex flex-col sm:flex-row gap-5 relative shadow-xs"
              >
                {/* Thumbnail */}
                <div className="relative w-full sm:w-28 h-32 sm:h-28 bg-[#FAF7F2] rounded-lg overflow-hidden border border-[#EFE8DC] shrink-0">
                  <Image
                    src={item.product.images[0]?.url || ""}
                    alt={item.product.name}
                    fill
                    className="object-contain p-2"
                  />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0 space-y-2">
                  <div className="flex justify-between items-start pr-8">
                    <div>
                      <Link
                        href={`/products/${item.product.slug}`}
                        className="font-serif text-base sm:text-lg text-[#1C1917] hover:text-[#9E7335] transition-colors"
                      >
                        {item.product.name}
                      </Link>
                      <p className="text-xs text-[#7A7067] mt-0.5">
                        {item.selectedMetal} • Size: {item.selectedSize}
                      </p>
                      <p className="text-[11px] text-[#9E7335]">
                        SKU: {item.product.sku} • {item.product.certification}
                      </p>
                    </div>

                    <div className="text-right">
                      <div className="text-base font-semibold text-[#1C1917]">
                        {formatPrice(item.product.price * item.quantity)}
                      </div>
                      {item.quantity > 1 && (
                        <div className="text-[11px] text-[#9E948A]">
                          {formatPrice(item.product.price)} each
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Controls */}
                  <div className="pt-2 flex items-center justify-between">
                    <div className="inline-flex items-center border border-[#D8C7B0] rounded bg-[#FAF7F2]">
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.product.id,
                            item.quantity - 1,
                            item.selectedSize,
                            item.selectedMetal
                          )
                        }
                        className="p-1.5 hover:bg-[#EFE8DC] text-[#7A7067]"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3 text-xs font-semibold text-[#1C1917]">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.product.id,
                            item.quantity + 1,
                            item.selectedSize,
                            item.selectedMetal
                          )
                        }
                        className="p-1.5 hover:bg-[#EFE8DC] text-[#7A7067]"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button
                      onClick={() =>
                        removeFromCart(item.product.id, item.selectedSize, item.selectedMetal)
                      }
                      className="text-xs text-[#A93226] hover:underline flex items-center space-x-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}

            <div className="pt-2 flex justify-between items-center text-xs">
              <Link
                href="/collections/all"
                className="text-[#8A6738] hover:underline flex items-center space-x-1 font-semibold uppercase tracking-wider"
              >
                <span>← Continue Discovering Jewellery</span>
              </Link>
              <button
                onClick={clearCart}
                className="text-[#7A7067] hover:text-[#A93226] transition-colors"
              >
                Empty Entire Bag
              </button>
            </div>
          </div>

          {/* Order Summary Sidebar (lg:col-span-4) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-xl p-6 border border-[#EBE3D7] shadow-xs space-y-5">
              <h3 className="font-serif text-lg font-medium text-[#1C1917] border-b border-[#E8DEC8] pb-3">
                Order Summary
              </h3>

              {/* Coupon Form */}
              {!discountApplied ? (
                <form onSubmit={handleApplyCoupon} className="space-y-2">
                  <label className="text-[11px] font-sans uppercase tracking-wider text-[#7A7067] block">
                    Royal Privilege Code
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="e.g. KANAKROYAL"
                      value={coupon}
                      onChange={(e) => setCoupon(e.target.value)}
                      className="flex-1 text-xs px-3 py-2 bg-[#FAF7F2] border border-[#D8C7B0] rounded focus:outline-none focus:border-[#8A6738] uppercase font-sans"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-[#2A2420] text-white text-xs uppercase font-medium tracking-wider rounded hover:bg-[#8A6738] transition-colors"
                    >
                      Apply
                    </button>
                  </div>
                </form>
              ) : (
                <div className="text-xs bg-[#EAF5EC] text-[#256029] p-2.5 rounded border border-[#BDE0C3] flex justify-between items-center">
                  <span>Royal Member Privileges (5%)</span>
                  <span className="font-semibold">-{formatPrice(discountAmount)}</span>
                </div>
              )}

              {/* Financial Lines */}
              <div className="space-y-2.5 text-xs text-[#7A7067] pt-2 border-t border-[#EFE8DC]">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-[#1C1917] font-medium">{formatPrice(cartTotal)}</span>
                </div>
                {discountApplied && (
                  <div className="flex justify-between text-[#256029]">
                    <span>Discount</span>
                    <span>-{formatPrice(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Complimentary Insured Shipping</span>
                  <span className="text-[#256029] font-medium">Free</span>
                </div>
                <div className="flex justify-between">
                  <span>Luxury Silk Packaging</span>
                  <span className="text-[#256029] font-medium">Included</span>
                </div>
                <div className="flex justify-between text-base font-semibold text-[#1C1917] pt-3 border-t border-[#E8DEC8]">
                  <span>Total Amount</span>
                  <span>{formatPrice(finalTotal)}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                disabled={isOrdering}
                onClick={handleSimulateCheckout}
                className="w-full btn-gold !py-4 shadow-sm hover:shadow transition-all disabled:opacity-60"
              >
                <span>{isOrdering ? "Securing Reservation..." : "Proceed to Secure Checkout"}</span>
                {!isOrdering && <ArrowRight className="w-4 h-4" />}
              </button>

              <div className="pt-2 text-[10px] text-[#7A7067] space-y-1.5">
                <div className="flex items-center space-x-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#8A6738]" />
                  <span>256-Bit SSL Encrypted Demonstration Checkout</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <Truck className="w-3.5 h-3.5 text-[#8A6738]" />
                  <span>Signature-Required Insured Global Delivery</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <RotateCcw className="w-3.5 h-3.5 text-[#8A6738]" />
                  <span>30-Day Effortless Returns & Exchange Window</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
