"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { X, Plus, Minus, Trash2, ShoppingBag, ShieldCheck, ArrowRight, CheckCircle2 } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/utils";

export default function CartDrawer() {
  const { isCartOpen, closeCart, cart, updateQuantity, removeFromCart, cartTotal, clearCart } =
    useCart();
  const [couponCode, setCouponCode] = useState("");
  const [discountApplied, setDiscountApplied] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutComplete, setCheckoutComplete] = useState(false);

  if (!isCartOpen) return null;

  const discountAmount = discountApplied ? Math.round(cartTotal * 0.05) : 0;
  const finalTotal = cartTotal - discountAmount;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCode.trim().toUpperCase() === "KANAKROYAL" || couponCode.trim().toUpperCase() === "HERITAGE") {
      setDiscountApplied(true);
    } else {
      alert("Try code 'KANAKROYAL' for 5% royal savings.");
    }
  };

  const handleSimulateCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      setCheckoutComplete(true);
      clearCart();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity animate-in fade-in"
        onClick={closeCart}
      />

      {/* Drawer panel */}
      <div className="relative z-10 w-full max-w-md bg-[#FAF7F2] shadow-2xl flex flex-col h-full border-l border-[#DFCEB8] animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="p-5 border-b border-[#E8DEC8] flex items-center justify-between bg-white">
          <div className="flex items-center space-x-2.5">
            <ShoppingBag className="w-5 h-5 text-[#9E7335]" />
            <h3 className="font-serif text-lg font-semibold text-[#1C1917] tracking-wide">
              Your Shopping Bag
            </h3>
            <span className="text-xs bg-[#F3ECE2] text-[#7A7067] px-2 py-0.5 rounded-full font-medium">
              {cart.reduce((sum, item) => sum + item.quantity, 0)}
            </span>
          </div>
          <button
            onClick={closeCart}
            className="p-1.5 text-[#7A7067] hover:text-[#1C1917] hover:bg-[#F4EFEA] rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping & White Glove Banner */}
        <div className="bg-[#F6EFE3] px-5 py-2.5 border-b border-[#E8DEC8] text-xs text-[#7A572C] flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-[#B88D44] shrink-0" />
            <span>Complimentary Insured Delivery & Heirloom Gift Box Included</span>
          </div>
        </div>

        {/* Content body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {checkoutComplete ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#EBF7EE] text-[#2E7D32] flex items-center justify-center">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h4 className="font-serif text-xl font-bold text-[#1C1917]">
                Order Confirmed with KANAK
              </h4>
              <p className="text-xs text-[#7A7067] leading-relaxed">
                Thank you for your order. A bespoke concierge has been assigned to prepare your handcrafted piece. An insured tracking confirmation has been sent to your registered email.
              </p>
              <button
                onClick={() => {
                  setCheckoutComplete(false);
                  closeCart();
                }}
                className="mt-4 px-6 py-2.5 bg-[#B88D44] hover:bg-[#9E7335] text-white text-xs font-semibold uppercase tracking-widest rounded transition-colors"
              >
                Continue Discovering
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#F3ECE2] text-[#9E7335] flex items-center justify-center">
                <ShoppingBag className="w-8 h-8 opacity-75" />
              </div>
              <h4 className="font-serif text-lg font-medium text-[#1C1917]">
                Your Bag is Empty
              </h4>
              <p className="text-xs text-[#7A7067] max-w-xs leading-relaxed">
                Discover our signature diamond solitaires, luminous South Sea pearls, and royal heirlooms.
              </p>
              <button
                onClick={closeCart}
                className="mt-2 px-6 py-2.5 bg-[#2A2420] hover:bg-[#B88D44] text-white text-xs font-medium uppercase tracking-widest rounded transition-colors"
              >
                Explore Signature Pieces
              </button>
            </div>
          ) : (
            cart.map((item, index) => (
              <div
                key={`${item.product.id}-${item.selectedMetal}-${item.selectedSize}-${index}`}
                className="p-3 bg-white rounded-lg border border-[#EBE3D7] flex gap-3 relative group"
              >
                {/* Thumbnail */}
                <div className="relative w-20 h-20 bg-[#FAF7F2] rounded-md overflow-hidden shrink-0 border border-[#EFE8DC]">
                  <Image
                    src={item.product.images[0]?.url || ""}
                    alt={item.product.name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0 pr-6">
                  <Link
                    href={`/products/${item.product.slug}`}
                    onClick={closeCart}
                    className="font-serif text-sm font-medium text-[#1C1917] hover:text-[#B88D44] transition-colors truncate block"
                  >
                    {item.product.name}
                  </Link>
                  <p className="text-[11px] text-[#7A7067] mt-0.5">
                    {item.selectedMetal || item.product.materials[0]}
                    {item.selectedSize ? ` • Size: ${item.selectedSize}` : ""}
                  </p>
                  <div className="text-xs font-semibold text-[#1C1917] mt-1.5">
                    {formatPrice(item.product.price)}
                  </div>

                  {/* Quantity modifier */}
                  <div className="flex items-center space-x-2 mt-2">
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
                        className="p-1 hover:bg-[#EFE8DC] text-[#7A7067] transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2 text-xs font-medium text-[#1C1917]">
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
                        className="p-1 hover:bg-[#EFE8DC] text-[#7A7067] transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Remove button */}
                <button
                  onClick={() =>
                    removeFromCart(item.product.id, item.selectedSize, item.selectedMetal)
                  }
                  className="absolute top-3 right-3 text-[#B0A59A] hover:text-[#A93226] transition-colors p-1"
                  aria-label="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer calculation & action */}
        {cart.length > 0 && !checkoutComplete && (
          <div className="p-5 border-t border-[#E8DEC8] bg-white space-y-3">
            {/* Coupon form */}
            {!discountApplied ? (
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Royal Promo (e.g. KANAKROYAL)"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="flex-1 text-xs px-3 py-2 bg-[#FAF7F2] border border-[#D8C7B0] rounded focus:outline-none focus:border-[#B88D44] font-sans"
                />
                <button
                  type="submit"
                  className="px-3 py-2 text-xs font-medium uppercase tracking-wider bg-[#2A2420] text-white rounded hover:bg-[#B88D44] transition-colors"
                >
                  Apply
                </button>
              </form>
            ) : (
              <div className="flex items-center justify-between text-xs bg-[#EAF5EC] text-[#256029] px-3 py-1.5 rounded border border-[#BDE0C3]">
                <span>Royal Privileges (5% applied)</span>
                <span className="font-semibold">-{formatPrice(discountAmount)}</span>
              </div>
            )}

            {/* Subtotal */}
            <div className="space-y-1 text-xs text-[#7A7067] pt-1">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-[#1C1917] font-medium">{formatPrice(cartTotal)}</span>
              </div>
              {discountApplied && (
                <div className="flex justify-between text-[#256029]">
                  <span>Member Benefit</span>
                  <span>-{formatPrice(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Insured Global Shipping</span>
                <span className="text-[#256029] font-medium">Complimentary</span>
              </div>
              <div className="flex justify-between text-sm font-semibold text-[#1C1917] pt-2 border-t border-[#EFE8DC]">
                <span>Estimated Total</span>
                <span>{formatPrice(finalTotal)}</span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="space-y-2 pt-2">
              <button
                disabled={isCheckingOut}
                onClick={handleSimulateCheckout}
                className="w-full btn-gold !py-3 shadow-sm hover:shadow transition-all disabled:opacity-60"
              >
                <span>{isCheckingOut ? "Securing Order..." : "Proceed to Checkout"}</span>
                {!isCheckingOut && <ArrowRight className="w-3.5 h-3.5" />}
              </button>

              <div className="flex gap-2">
                <Link
                  href="/cart"
                  onClick={closeCart}
                  className="flex-1 py-2 text-center text-xs font-medium uppercase tracking-wider text-[#2A2420] hover:text-[#B88D44] border border-[#D8C7B0] rounded hover:bg-[#FAF7F2] transition-colors"
                >
                  View Full Bag
                </Link>
                <Link
                  href="/consultation"
                  onClick={closeCart}
                  className="flex-1 py-2 text-center text-xs font-medium uppercase tracking-wider text-[#7A7067] hover:text-[#2A2420] border border-[#E5D8C5] rounded hover:bg-[#FAF7F2] transition-colors"
                >
                  Concierge Advice
                </Link>
              </div>
            </div>

            <p className="text-[10px] text-center text-[#9E948A] pt-1">
              Guaranteed Authenticity • 100% Insured Delivery • 30-Day Returns
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
