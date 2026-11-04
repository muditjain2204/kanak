"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { JOURNAL_ARTICLES } from "@/lib/data";

export default function JournalSection() {
  return (
    <section className="py-16 sm:py-22 bg-[#FAF7F2] border-b border-[#E8DEC8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12 border-b border-[#E8DEC8] pb-4">
          <div>
            <span className="text-[11px] font-sans uppercase tracking-[0.25em] text-[#9E7335] font-semibold block mb-1">
              The Journal
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#1C1917] font-normal">
              Inspiration & Stories
            </h2>
          </div>

          <Link
            href="/journal"
            className="mt-3 sm:mt-0 inline-flex items-center space-x-1.5 text-xs font-sans uppercase tracking-[0.18em] font-semibold text-[#8A6738] hover:text-[#72532A] transition-colors group"
          >
            <span>View All Articles</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {JOURNAL_ARTICLES.map((article) => (
            <Link
              key={article.id}
              href={`/journal/${article.slug}`}
              className="group flex flex-col space-y-3"
            >
              {/* Image Container */}
              <div className="relative aspect-4/3 rounded-xl overflow-hidden bg-[#F6EFE6] border border-[#EBE3D7]">
                <Image
                  src={article.imageUrl}
                  alt={article.title}
                  fill
                  className="object-cover group-hover:scale-106 transition-transform duration-500 ease-out"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>

              {/* Meta & Title */}
              <div className="space-y-1">
                <span className="text-[10px] font-sans uppercase tracking-widest text-[#9E7335] font-medium block">
                  {article.date} • {article.category}
                </span>
                <h3 className="font-serif text-base text-[#1C1917] group-hover:text-[#9E7335] transition-colors line-clamp-2 leading-snug">
                  {article.title}
                </h3>
                <p className="text-xs text-[#7A7067] font-sans font-light line-clamp-2 leading-relaxed">
                  {article.excerpt}
                </p>
              </div>

              <div className="pt-1">
                <span className="inline-flex items-center space-x-1 text-[11px] font-sans uppercase tracking-wider text-[#8A6738] font-semibold group-hover:underline">
                  <span>Read Story</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
