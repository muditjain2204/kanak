"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Crown, ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";

export default function SiteFooter() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && email.includes("@")) {
      setIsSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-[#211B17] text-[#FAF7F2] font-sans border-t border-[#382E26]">
      {/* Newsletter Bar */}
      <div className="border-b border-[#382E26] py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left space-y-1">
            <span className="text-[10px] tracking-[0.25em] uppercase text-[#DFBE82] font-semibold block">
              The KANAK Circle
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-normal text-white">
              Receive Private Previews & Bespoke Invitations
            </h3>
            <p className="text-xs text-[#A89C8F] font-light">
              Be the first to discover rare gemstone acquisitions and seasonal high jewellery debuts.
            </p>
          </div>

          <div className="w-full md:w-auto min-w-[320px]">
            {isSubscribed ? (
              <div className="flex items-center space-x-2 text-xs text-[#A3D9A5] bg-[#162B18] px-4 py-3 rounded border border-[#2B542E]">
                <CheckCircle2 className="w-4 h-4 text-[#7BC67E]" />
                <span>Thank you. You are now welcomed into the KANAK Circle.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="flex gap-2">
                <div className="relative flex-1">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2.5 bg-[#2B231E] border border-[#4A3E34] rounded text-xs text-white placeholder-[#786D62] focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#8A6738] hover:bg-[#A37B44] text-white text-xs font-semibold uppercase tracking-widest rounded transition-colors flex items-center space-x-1"
                >
                  <span>Join</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-flex flex-col items-start group">
              <div className="flex items-center space-x-1.5 text-[#DFBE82]">
                <Crown className="w-4 h-4 stroke-[1.8]" />
              </div>
              <span className="font-serif text-2xl tracking-[0.25em] font-medium text-white uppercase mt-1">
                KANAK
              </span>
              <span className="text-[9px] tracking-[0.38em] uppercase text-[#B5A593]">
                Fine Jewels
              </span>
            </Link>

            <p className="text-xs text-[#B5A593] font-light leading-relaxed max-w-sm">
              Celebrating heritage Indian craftsmanship and modern royal refinement. Every creation is individually hallmarked and fashioned with 100% conflict-free natural diamonds and precious metals.
            </p>

            <div className="pt-2 flex items-center space-x-4 text-xs text-[#DFBE82]">
              <div className="flex items-center space-x-1.5">
                <ShieldCheck className="w-4 h-4" />
                <span>BIS Hallmarked Gold</span>
              </div>
              <span>•</span>
              <div>IGI & GIA Certified Diamonds</div>
            </div>
          </div>

          {/* Column 1: Shop */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#DFBE82]">
              Shop Jewellery
            </h4>
            <ul className="space-y-2 text-xs text-[#B5A593] font-light">
              <li>
                <Link href="/collections/rings" className="hover:text-white transition-colors">
                  Solitaire Rings
                </Link>
              </li>
              <li>
                <Link href="/collections/necklaces" className="hover:text-white transition-colors">
                  Pendants & Necklaces
                </Link>
              </li>
              <li>
                <Link href="/collections/earrings" className="hover:text-white transition-colors">
                  Pearl & Diamond Earrings
                </Link>
              </li>
              <li>
                <Link href="/collections/bracelets" className="hover:text-white transition-colors">
                  Articulated Bracelets
                </Link>
              </li>
              <li>
                <Link href="/collections/bridal" className="hover:text-white transition-colors">
                  Royal Bridal Trousseau
                </Link>
              </li>
              <li>
                <Link href="/collections/all?filter=bestsellers" className="hover:text-white transition-colors">
                  Best Sellers
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Customer Care */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#DFBE82]">
              Client Services
            </h4>
            <ul className="space-y-2 text-xs text-[#B5A593] font-light">
              <li>
                <Link href="/consultation" className="hover:text-white transition-colors">
                  Book Private Consultation
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Concierge
                </Link>
              </li>
              <li>
                <Link href="/contact#shipping" className="hover:text-white transition-colors">
                  Insured Shipping Policy
                </Link>
              </li>
              <li>
                <Link href="/contact#returns" className="hover:text-white transition-colors">
                  30-Day Returns & Exchanges
                </Link>
              </li>
              <li>
                <Link href="/contact#sizing" className="hover:text-white transition-colors">
                  Jewellery Sizing Guide
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: The Maison */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#DFBE82]">
              The Maison
            </h4>
            <ul className="space-y-2 text-xs text-[#B5A593] font-light">
              <li>
                <Link href="/#craftsmanship" className="hover:text-white transition-colors">
                  Artisans & Craftsmanship
                </Link>
              </li>
              <li>
                <Link href="/journal" className="hover:text-white transition-colors">
                  The Journal & Editorial
                </Link>
              </li>
              <li>
                <Link href="/account" className="hover:text-white transition-colors">
                  My VIP Account
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="hover:text-white transition-colors">
                  My Saved Wishlist
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-white transition-colors">
                  Shopping Bag
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[#382E26] flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#8C7E72] space-y-4 sm:space-y-0">
          <div>
            © {new Date().getFullYear()} KANAK Fine Jewels Pvt. Ltd. All Rights Reserved.
          </div>
          <div className="flex space-x-6">
            <Link href="/contact" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Hallmark Verification
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
