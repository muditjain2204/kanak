"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronRight, Clock } from "lucide-react";
import { JOURNAL_ARTICLES } from "@/lib/data";

export default function JournalListPage() {
  return (
    <div className="bg-[#FAF7F2] py-12 sm:py-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-xs text-[#7A7067] mb-6 font-sans">
          <Link href="/" className="hover:text-[#B88D44] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3 h-3 text-[#D8C7B0]" />
          <span className="text-[#1C1917] font-medium">The Journal</span>
        </nav>

        {/* Editorial Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-[11px] font-sans uppercase tracking-[0.25em] text-[#9E7335] font-semibold block mb-2">
            Stories & Curations
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#1C1917] font-normal mb-3">
            The KANAK Journal
          </h1>
          <p className="text-sm text-[#7A7067] font-sans font-light leading-relaxed">
            Delve into diamond masterclasses, bridal traditions, trends from Paris to Jaipur, and memoirs from our heritage atelier.
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
          {JOURNAL_ARTICLES.map((article) => (
            <Link
              key={article.id}
              href={`/journal/${article.slug}`}
              className="bg-white rounded-2xl overflow-hidden border border-[#EBE3D7] hover:border-[#C5A059] shadow-xs hover:shadow-md transition-all group flex flex-col justify-between"
            >
              <div className="relative aspect-16/10 bg-[#FAF7F2] overflow-hidden">
                <Image
                  src={article.imageUrl}
                  alt={article.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-xs text-[#8A6738] text-[10px] font-sans uppercase tracking-widest px-3 py-1 rounded-full font-semibold">
                  {article.category}
                </div>
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center space-x-3 text-xs text-[#7A7067] font-sans">
                    <span>{article.date}</span>
                    <span>•</span>
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-[#8A6738]" />
                      <span>{article.readTime}</span>
                    </span>
                  </div>

                  <h2 className="font-serif text-xl sm:text-2xl text-[#1C1917] group-hover:text-[#9E7335] transition-colors leading-snug">
                    {article.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-[#6B6156] font-sans font-light leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#EFE8DC] flex items-center justify-between text-xs font-sans">
                  <span className="text-[#7A7067]">{article.author}</span>
                  <span className="inline-flex items-center space-x-1 text-[#8A6738] font-semibold uppercase tracking-wider group-hover:underline">
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
