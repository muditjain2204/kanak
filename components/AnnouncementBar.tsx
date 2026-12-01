"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calendar, ShieldCheck, Sparkles } from "lucide-react";

export default function AnnouncementBar() {
  const pathname = usePathname();
  if (pathname === "/") {
    return null;
  }

  return (
    <aside aria-label="Announcement" className="bg-[#2A2420] text-[#EFE8DC] text-[11px] font-sans tracking-widest uppercase border-b border-[#3D352E]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between">
        {/* Left message */}
        <div className="hidden sm:flex items-center space-x-2 text-[#C5A059]">
          <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
          <span className="text-[#E5D8C5]">Ethical Luxury, Beautifully Handcrafted</span>
        </div>

        {/* Center message */}
        <div className="flex-1 text-center sm:flex-initial flex items-center justify-center space-x-2">
          <Sparkles className="w-3 h-3 text-[#C5A059] hidden md:inline" />
          <span className="font-medium text-[#FAF7F2]/90">
            Complimentary Insured Shipping Worldwide on All Orders
          </span>
        </div>

        {/* Right action */}
        <div className="flex items-center space-x-4">
          <Link
            href="/consultation"
            className="flex items-center space-x-1.5 text-[#E5D8C5] hover:text-[#DFBE82] transition-colors"
          >
            <Calendar className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Book an Appointment</span>
          </Link>
        </div>
      </div>
    </aside>
  );
}
