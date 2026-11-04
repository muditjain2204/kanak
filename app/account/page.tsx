"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Crown,
  Package,
  MapPin,
  Heart,
  LogOut,
  Calendar,
  Sparkles,
} from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/utils";

export default function AccountPage() {
  const router = useRouter();
  const { user, isAuthenticated, logout, loginWithDemo, isLoading } = useAuth();
  const { wishlistCount } = useCart();

  if (isLoading) {
    return (
      <div className="bg-[#FAF7F2] py-24 min-h-[70vh] flex items-center justify-center">
        <div className="text-center font-serif text-lg text-[#7A7067]">
          Verifying KANAK credentials...
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return (
      <div className="bg-[#FAF7F2] py-20 min-h-[70vh] flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-2xl p-8 border border-[#DFCEB8] text-center shadow-lg space-y-5">
          <div className="w-16 h-16 rounded-full bg-[#FAF7F2] border border-[#D8C7B0] flex items-center justify-center mx-auto text-[#B88D44]">
            <Crown className="w-8 h-8 stroke-[1.6]" />
          </div>
          <span className="text-[10px] tracking-[0.25em] uppercase text-[#9E7335] font-semibold block">
            Protected Client Area
          </span>
          <h2 className="font-serif text-2xl text-[#1C1917]">Private Patron Portal</h2>
          <p className="text-xs text-[#7A7067] leading-relaxed">
            Please sign in to view your orders, bespoke commission requests, and saved addresses.
          </p>
          <div className="pt-2 space-y-3">
            <Link
              href="/sign-in"
              className="w-full py-3 bg-[#8A6738] hover:bg-[#72532A] text-white text-xs font-semibold uppercase tracking-widest rounded block transition-colors"
            >
              Sign In to Your Account
            </Link>
            <button
              onClick={() => loginWithDemo()}
              className="w-full py-2.5 border border-[#D8C7B0] text-[#2A2420] hover:bg-[#FAF7F2] text-xs font-medium uppercase tracking-wider rounded transition-colors"
            >
              Log in with VIP Demo Account
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleSignOut = () => {
    logout();
    router.push("/");
  };

  return (
    <div className="bg-[#FAF7F2] py-10 sm:py-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Profile Banner */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#EBE3D7] shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-tr from-[#9E7335] to-[#E0BF82] text-white font-serif text-2xl font-bold flex items-center justify-center shadow-md">
              {user.name.charAt(0)}
            </div>
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <h1 className="font-serif text-2xl sm:text-3xl text-[#1C1917]">{user.name}</h1>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-sans uppercase tracking-wider font-semibold bg-[#F5ECE0] text-[#8A6738] border border-[#DFCEB8] flex items-center gap-1">
                  <Crown className="w-3 h-3" /> {user.memberTier}
                </span>
              </div>
              <p className="text-xs text-[#7A7067] font-sans">
                {user.email} • Client since {user.joinedDate}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3 w-full md:w-auto justify-end">
            <Link
              href="/consultation"
              className="px-4 py-2.5 bg-[#FAF7F2] hover:bg-[#F5ECE0] border border-[#DFCEB8] text-[#8A6738] text-xs font-semibold uppercase tracking-wider rounded flex items-center space-x-1.5 transition-colors"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Atelier Visit</span>
            </Link>
            <button
              onClick={handleSignOut}
              className="px-4 py-2.5 bg-white border border-[#D8C7B0] hover:border-[#A93226] text-[#A93226] text-xs font-semibold uppercase tracking-wider rounded flex items-center space-x-1.5 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Orders & Activity (lg:col-span-8) */}
          <div className="lg:col-span-8 space-y-8">
            {/* Orders Section */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#EBE3D7] shadow-xs space-y-5">
              <div className="flex items-center justify-between border-b border-[#E8DEC8] pb-4">
                <div className="flex items-center space-x-2">
                  <Package className="w-5 h-5 text-[#8A6738]" />
                  <h2 className="font-serif text-xl text-[#1C1917]">Order History & Dossiers</h2>
                </div>
                <span className="text-xs text-[#7A7067]">
                  {user.orders?.length || 0} Acquisitions
                </span>
              </div>

              {user.orders && user.orders.length > 0 ? (
                <div className="divide-y divide-[#EFE8DC]">
                  {user.orders.map((order) => (
                    <div key={order.id} className="py-4 space-y-2 first:pt-0 last:pb-0">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-1">
                        <div className="font-semibold text-[#1C1917] flex items-center space-x-2">
                          <span>{order.id}</span>
                          <span className="text-[10px] font-normal text-[#7A7067]">• {order.date}</span>
                        </div>
                        <span className="px-2 py-0.5 rounded text-[10px] uppercase font-semibold bg-[#EAF5EC] text-[#256029] self-start sm:self-auto">
                          {order.status}
                        </span>
                      </div>

                      <div className="flex justify-between items-center text-xs">
                        <span className="text-[#6B6156]">
                          {order.items.join(", ")}
                        </span>
                        <span className="font-semibold text-[#1C1917]">
                          {formatPrice(order.totalAmount)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-8 text-center text-[#7A7067]">
                  <p className="text-xs">No orders placed under this account yet.</p>
                </div>
              )}
            </div>

            {/* Saved Addresses */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#EBE3D7] shadow-xs space-y-5">
              <div className="flex items-center justify-between border-b border-[#E8DEC8] pb-4">
                <div className="flex items-center space-x-2">
                  <MapPin className="w-5 h-5 text-[#8A6738]" />
                  <h2 className="font-serif text-xl text-[#1C1917]">Saved Addresses</h2>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {user.savedAddresses?.map((addr) => (
                  <div
                    key={addr.id}
                    className="p-4 rounded-xl border border-[#DFCEB8] bg-[#FAF7F2] space-y-1 text-xs relative"
                  >
                    <div className="flex items-center justify-between font-semibold text-[#1C1917]">
                      <span>{addr.type}</span>
                      {addr.isDefault && (
                        <span className="text-[10px] bg-[#E8DEC8] text-[#8A6738] px-2 py-0.5 rounded">
                          Default
                        </span>
                      )}
                    </div>
                    <p className="text-[#6B6156] leading-relaxed pt-1">
                      {addr.addressLine}
                      <br />
                      {addr.city}, {addr.state} — {addr.pincode}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Quick Links & Privileges (lg:col-span-4) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Wishlist Summary Card */}
            <div className="bg-white rounded-2xl p-6 border border-[#EBE3D7] shadow-xs space-y-4">
              <div className="flex items-center space-x-2 text-[#8A6738]">
                <Heart className="w-5 h-5 fill-current" />
                <h3 className="font-serif text-lg text-[#1C1917]">Saved Wishlist</h3>
              </div>
              <p className="text-xs text-[#7A7067] leading-relaxed">
                You currently have {wishlistCount} jewel{wishlistCount === 1 ? "" : "s"} saved to your private curation.
              </p>
              <Link
                href="/wishlist"
                className="w-full py-2.5 bg-[#FAF7F2] hover:bg-[#F5ECE0] border border-[#DFCEB8] text-[#8A6738] text-xs font-semibold uppercase tracking-wider rounded block text-center transition-colors"
              >
                View Wishlist ({wishlistCount}) →
              </Link>
            </div>

            {/* Solitaire Privileges */}
            <div className="bg-gradient-to-br from-[#2A2420] to-[#1C1917] text-[#FAF7F2] rounded-2xl p-6 shadow-md space-y-4">
              <div className="flex items-center space-x-2 text-[#DFBE82]">
                <Sparkles className="w-5 h-5" />
                <h3 className="font-serif text-lg text-white">VIP Concierge Service</h3>
              </div>
              <p className="text-xs text-[#DFCEB8]/80 leading-relaxed font-light">
                As a valued member, enjoy direct WhatsApp access to our chief gemologist, priority invitations to high jewellery launches, and complimentary annual ultrasonic maintenance.
              </p>
              <div className="pt-2">
                <Link
                  href="/consultation"
                  className="w-full py-2.5 bg-[#8A6738] hover:bg-[#A37B44] text-white text-xs font-semibold uppercase tracking-wider rounded block text-center transition-colors"
                >
                  Schedule Private Viewing
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
