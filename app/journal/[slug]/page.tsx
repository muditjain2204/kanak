"use client";

import React from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Clock, Sparkles } from "lucide-react";
import { JOURNAL_ARTICLES } from "@/lib/data";

export default function JournalDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const article = JOURNAL_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-6 text-center">
        <h2 className="font-serif text-2xl text-[#1C1917] mb-2">Article Not Found</h2>
        <Link
          href="/journal"
          className="px-6 py-2.5 bg-[#8A6738] text-white text-xs font-semibold uppercase tracking-widest rounded"
        >
          View All Journal Articles
        </Link>
      </div>
    );
  }

  const relatedArticles = JOURNAL_ARTICLES.filter((a) => a.id !== article.id).slice(0, 2);

  return (
    <article className="bg-[#FAF7F2] py-10 sm:py-16 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-xs text-[#7A7067] mb-8 font-sans">
          <Link href="/" className="hover:text-[#B88D44] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3 h-3 text-[#D8C7B0]" />
          <Link href="/journal" className="hover:text-[#B88D44] transition-colors">
            The Journal
          </Link>
          <ChevronRight className="w-3 h-3 text-[#D8C7B0]" />
          <span className="text-[#1C1917] font-medium truncate">{article.title}</span>
        </nav>

        {/* Header */}
        <div className="space-y-4 mb-8 text-center sm:text-left">
          <span className="text-xs uppercase tracking-[0.25em] text-[#9E7335] font-semibold bg-[#F5ECE0] px-3 py-1 rounded-full inline-block">
            {article.category}
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#1C1917] leading-tight font-normal">
            {article.title}
          </h1>
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-[#7A7067] font-sans pt-2 border-b border-[#E8DEC8] pb-6">
            <span>By {article.author}</span>
            <span>•</span>
            <span>{article.date}</span>
            <span>•</span>
            <span className="flex items-center space-x-1">
              <Clock className="w-3.5 h-3.5 text-[#8A6738]" />
              <span>{article.readTime}</span>
            </span>
          </div>
        </div>

        {/* Featured Image */}
        <div className="relative aspect-16/9 rounded-2xl overflow-hidden border border-[#DFCEB8] shadow-md mb-10">
          <Image
            src={article.imageUrl}
            alt={article.title}
            fill
            priority
            className="object-cover"
          />
        </div>

        {/* Editorial Body Text */}
        <div className="prose prose-stone max-w-none text-[#3E3832] font-sans text-base sm:text-lg leading-relaxed space-y-6">
          <p className="font-serif text-xl sm:text-2xl italic text-[#1C1917] leading-relaxed border-l-2 border-[#8A6738] pl-5 my-6">
            &ldquo;{article.excerpt}&rdquo;
          </p>

          {article.content.map((paragraph, index) => (
            <p key={index} className="text-sm sm:text-base text-[#524B43] leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>

        {/* Atelier CTA Banner */}
        <div className="my-12 p-8 bg-white rounded-2xl border border-[#DFCEB8] shadow-xs text-center space-y-4">
          <Sparkles className="w-8 h-8 text-[#B88D44] mx-auto" />
          <h3 className="font-serif text-2xl text-[#1C1917]">
            Experience Bespoke Artistry at KANAK
          </h3>
          <p className="text-xs sm:text-sm text-[#7A7067] max-w-lg mx-auto leading-relaxed">
            Whether seeking an engagement solitaire or private consultation on family heirloom redesign, our master jewelers are at your disposal.
          </p>
          <div className="pt-2">
            <Link
              href="/consultation"
              className="btn-gold shadow-sm transition-all"
            >
              <span>Schedule a Private Consultation</span>
            </Link>
          </div>
        </div>

        {/* Related Articles */}
        <div className="mt-16 pt-10 border-t border-[#E8DEC8]">
          <h4 className="font-serif text-2xl text-[#1C1917] mb-6">Further Reading</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {relatedArticles.map((rel) => (
              <Link
                key={rel.id}
                href={`/journal/${rel.slug}`}
                className="bg-white rounded-xl p-4 border border-[#EBE3D7] hover:border-[#8A6738] flex gap-4 transition-all group"
              >
                <div className="relative w-24 h-24 rounded-lg overflow-hidden shrink-0 bg-[#FAF7F2]">
                  <Image src={rel.imageUrl} alt={rel.title} fill className="object-cover" />
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] text-[#9E7335] uppercase tracking-wider block font-medium">
                      {rel.category}
                    </span>
                    <h5 className="font-serif text-sm text-[#1C1917] group-hover:text-[#9E7335] transition-colors line-clamp-2 mt-0.5">
                      {rel.title}
                    </h5>
                  </div>
                  <span className="text-[11px] text-[#8A6738] font-semibold uppercase tracking-wider">
                    Read Story →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
