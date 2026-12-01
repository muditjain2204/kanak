"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

const HERO_GALLERY_PANELS = [
  {
    src: "/images/hero/panel-1.jpg",
    alt: "Model adorned with heavy 22K gold chandbali earrings and layered royal gold choker necklace",
    href: "/collections/bridal",
    objectPosition: "object-[30%_34%]",
  },
  {
    src: "/images/hero/panel-2.jpg",
    alt: "Hand stacked with heavy sculpted 22K gold kadas, hammered cuff, and diamond statement rings",
    href: "/collections/bracelets",
    objectPosition: "object-center",
  },
  {
    src: "/images/hero/panel-3.jpg",
    alt: "Heavy sculpted 22K yellow gold heritage collar necklace and matching gold stud earrings on raw silk",
    href: "/collections/necklaces",
    objectPosition: "object-[center_46%]",
  },
  {
    src: "/images/hero/panel-4.jpg",
    alt: "Heavy 22K gold crest signet ring, polki diamond band, and sculpted dome cocktail ring on stone",
    href: "/collections/rings",
    objectPosition: "object-[center_58%]",
  },
  {
    src: "/images/hero/panel-5.jpg",
    alt: "Wrists and hands draped in stacked heavy 22K gold bangles, chunky link bracelets, and diamond rings",
    href: "/collections/modern-heirlooms",
    objectPosition: "object-[center_52%]",
  },
];

const GALLERY_TRACK_GROUPS = [0, 1, 2];

export default function HeroSection() {
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setScrollOffset(Math.min(window.scrollY * 0.22, 180));
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section className="relative w-full overflow-hidden bg-[#0A0A0B] text-[#FAF7F2] border-b border-[#C5A059]/20">
      {/* Subtle radial crown-light ambiance */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[320px] bg-[radial-gradient(ellipse_at_top,rgba(223,190,130,0.09),transparent_70%)]"
      />

      {/* Centered Royal Hero Copy */}
      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 pt-5 sm:pt-7 lg:pt-8 text-center">
        <h1 className="font-royal text-[25px] sm:text-4xl md:text-[42px] lg:text-[46px] xl:text-[50px] leading-[1.18] tracking-[0.07em] uppercase font-medium text-[#FAF7F2]">
          ADORN YOUR AMBITION WITH
          <br />
          <span className="bg-gradient-to-b from-[#FFFFFF] via-[#F7EFE0] to-[#DEC598] bg-clip-text text-transparent">
            EFFORTLESS RADIANCE
          </span>
        </h1>

        <p className="mt-3 sm:mt-4 max-w-[535px] mx-auto text-[13px] sm:text-[15px] text-[#A49F96] font-sans font-light leading-[1.6] tracking-[0.01em]">
          Invest in pieces that reflect your journey brilliantly. Luxury jewellery that speaks for itself
        </p>

        {/* Gold CTA Pill Button */}
        <div className="mt-5 sm:mt-6 flex justify-center">
          <Link
            href="/collections/all"
            className="group inline-flex items-center gap-2.5 px-6 sm:px-7 py-3 rounded-full bg-gradient-to-r from-[#C9A057] via-[#E6C88A] to-[#BC8F3F] text-[#0A0A0B] text-xs sm:text-[13px] font-semibold tracking-[0.03em] border border-[#F5DFA9]/55 shadow-[0_6px_26px_rgba(212,175,55,0.28)] hover:shadow-[0_10px_34px_rgba(230,200,138,0.45)] hover:brightness-105 transition-all duration-300"
          >
            <span>Discover our collection</span>
            <ChevronRight className="w-4 h-4 stroke-[2.2] text-[#0A0A0B] group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>

      {/* Signature 5-Panel Curved Concave Scrolling Heavy-Jewellery Gallery */}
      <div className="relative w-full mt-6 sm:mt-8 lg:mt-9 pb-14 sm:pb-16 lg:pb-20">
        <div className="hero-marquee-wrapper relative w-full h-[215px] sm:h-[265px] md:h-[305px] lg:h-[330px] xl:h-[350px] overflow-hidden">
          {/* Page-scroll horizontal drift wrapper */}
          <div
            className="h-full will-change-transform"
            style={{ transform: `translate3d(-${scrollOffset}px, 0, 0)` }}
          >
            {/* Seamless infinite horizontal marquee track */}
            <div className="animate-hero-marquee flex w-max h-full">
              {GALLERY_TRACK_GROUPS.map((groupIdx) => (
                <div
                  key={groupIdx}
                  aria-hidden={groupIdx > 0}
                  className="flex shrink-0 h-full gap-2 pr-2 sm:gap-3 sm:pr-3 lg:gap-4 lg:pr-4"
                >
                  {HERO_GALLERY_PANELS.map((panel) => (
                    <Link
                      key={`${groupIdx}-${panel.src}`}
                      href={panel.href}
                      tabIndex={groupIdx === 0 ? undefined : -1}
                      aria-label={groupIdx === 0 ? panel.alt : undefined}
                      className="group relative block h-full overflow-hidden bg-[#121214] w-[42vw] sm:w-[30vw] md:w-[calc((100vw-48px)/4)] lg:w-[calc((100vw-80px)/5)] shrink-0"
                    >
                      <Image
                        src={panel.src}
                        alt={groupIdx === 0 ? panel.alt : ""}
                        fill
                        priority={groupIdx === 0}
                        sizes="(max-width: 640px) 42vw, (max-width: 768px) 30vw, 20vw"
                        className={`object-cover ${panel.objectPosition} group-hover:scale-105 transition-transform duration-700 ease-out`}
                      />
                      <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors duration-300" />
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Smooth Concave Top Arch Overlay */}
          <svg
            viewBox="0 0 1440 80"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute -top-px left-0 w-full h-[22px] sm:h-[34px] md:h-[42px] lg:h-[48px] z-10"
          >
            <path
              d="M-2,-2 L1442,-2 L1442,2 Q720,158 -2,2 Z"
              fill="#0A0A0B"
            />
          </svg>

          {/* Smooth Concave Bottom Arch Overlay */}
          <svg
            viewBox="0 0 1440 80"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-px left-0 w-full h-[20px] sm:h-[30px] md:h-[36px] lg:h-[42px] z-10"
          >
            <path
              d="M-2,82 L1442,82 L1442,78 Q720,-78 -2,78 Z"
              fill="#0A0A0B"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
