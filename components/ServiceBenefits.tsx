"use client";

import React from "react";
import { Award, Lock, Gift, Globe, RotateCcw } from "lucide-react";

export default function ServiceBenefits() {
  const benefits = [
    {
      icon: Award,
      title: "Certified Quality",
      description: "IGI & GIA certified diamonds and hallmarked pure metals.",
    },
    {
      icon: Lock,
      title: "Secure Payment",
      description: "Your transactions are end-to-end encrypted and safe.",
    },
    {
      icon: Gift,
      title: "Signature Packaging",
      description: "Elegant silk-lined gift boxes for life's special moments.",
    },
    {
      icon: Globe,
      title: "Worldwide Shipping",
      description: "Complimentary insured delivery directly to your door.",
    },
    {
      icon: RotateCcw,
      title: "Hassle-Free Returns",
      description: "Easy 30-day returns & exchanges on eligible orders.",
    },
  ];

  return (
    <section className="py-12 bg-[#FAF7F2] border-b border-[#E8DEC8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-0 lg:divide-x lg:divide-[#E8DEC8]">
          {benefits.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="flex flex-col items-center text-center px-3 sm:px-4 space-y-2.5"
              >
                <div className="w-10 h-10 rounded-full bg-[#F5ECE0]/60 flex items-center justify-center text-[#9E7335]">
                  <Icon className="w-5 h-5 stroke-[1.6]" />
                </div>
                <h4 className="font-serif text-sm font-medium text-[#1C1917]">
                  {item.title}
                </h4>
                <p className="text-[11px] text-[#7A7067] font-sans font-light leading-relaxed max-w-[190px]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
