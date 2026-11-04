import React from "react";
import { Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";

export default function Testimonials() {

  return (
    <section className="py-16 sm:py-22 bg-[#FAF7F2] border-b border-[#E8DEC8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <span className="text-[11px] font-sans uppercase tracking-[0.25em] text-[#9E7335] font-semibold block mb-1">
            Kind Words
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#1C1917] font-normal">
            Treasured by Our Clients
          </h2>
        </div>

        {/* Desktop 3-Card Grid matching reference */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="bg-[#FDFCFA] rounded-xl p-6 sm:p-8 border border-[#EBE3D7] flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow relative"
            >
              <div>
                <Quote className="w-6 h-6 text-[#DFBE82]/70 mb-3" />
                <p className="font-serif text-sm sm:text-base text-[#2A2420] italic leading-relaxed mb-6">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-[#EFE8DC] flex items-center justify-between">
                <div>
                  <h4 className="font-sans text-xs uppercase tracking-wider font-semibold text-[#1C1917]">
                    — {item.author}
                  </h4>
                  <span className="text-[10px] text-[#7A7067] tracking-normal">
                    {item.location} • Verified Client
                  </span>
                </div>

                {/* Stars */}
                <div className="flex text-[#C5A059] space-x-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
