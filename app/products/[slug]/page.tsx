"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  ShoppingBag,
  Star,
  ShieldCheck,
  Truck,
  RotateCcw,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";
import { PRODUCTS } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/lib/cart-context";
import ProductCard from "@/components/ProductCard";

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const product = PRODUCTS.find((p) => p.slug === slug);

  const { addToCart, toggleWishlist, isInWishlist } = useCart();

  const [activeAngleIndex, setActiveAngleIndex] = useState(0);
  const [selectedMetal, setSelectedMetal] = useState<string>(
    product?.metalOptions?.[0] || "18K Yellow Gold"
  );
  const [selectedSize, setSelectedSize] = useState<string>(
    product?.availableSizes?.[0] || "US 6"
  );
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"details" | "certification" | "care" | "shipping">("details");

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-6 text-center">
        <h2 className="font-serif text-2xl text-[#1C1917] mb-2">Jewel Not Found</h2>
        <p className="text-sm text-[#7A7067] mb-6">The requested piece may be reserved or part of an archived collection.</p>
        <Link
          href="/collections/all"
          className="px-6 py-3 bg-[#8A6738] text-white text-xs font-semibold uppercase tracking-widest rounded"
        >
          Explore All Jewellery
        </Link>
      </div>
    );
  }

  const isWishlisted = isInWishlist(product.id);
  const images = product.images;
  const currentImage = images[activeAngleIndex] || images[0];

  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.collection === product.collection)
  ).slice(0, 4);

  const handleNextAngle = () => {
    setActiveAngleIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrevAngle = () => {
    setActiveAngleIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize, selectedMetal);
  };

  return (
    <div className="bg-[#FAF7F2] py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center space-x-2 text-xs text-[#7A7067] mb-8 font-sans">
          <Link href="/" className="hover:text-[#B88D44] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3 h-3 text-[#D8C7B0]" />
          <Link
            href={`/collections/${product.category}`}
            className="hover:text-[#B88D44] transition-colors capitalize"
          >
            {product.category}
          </Link>
          <ChevronRight className="w-3 h-3 text-[#D8C7B0]" />
          <span className="text-[#1C1917] font-medium truncate">{product.name}</span>
        </nav>

        {/* Product Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left Gallery & Angles (lg:col-span-7) */}
          <div className="lg:col-span-7 space-y-4">
            {/* Primary High-Resolution Viewer with Multi-Angle Controls */}
            <div className="relative aspect-square sm:aspect-4/3 lg:aspect-square bg-white rounded-2xl border border-[#DFCEB8] overflow-hidden group shadow-xs">
              <Image
                src={currentImage.url}
                alt={currentImage.alt}
                fill
                priority
                className="object-contain p-6 sm:p-10 transition-all duration-500 ease-out"
                sizes="(max-width: 1024px) 100vw, 60vw"
              />

              {/* Angle Navigation Arrows */}
              {images.length > 1 && (
                <>
                  <button
                    onClick={handlePrevAngle}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#2A2420] shadow-md flex items-center justify-center transition-all opacity-80 group-hover:opacity-100"
                    aria-label="Previous angle"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleNextAngle}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#2A2420] shadow-md flex items-center justify-center transition-all opacity-80 group-hover:opacity-100"
                    aria-label="Next angle"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              {/* Active Angle Pill */}
              <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-xs text-white px-3 py-1 rounded-full text-xs flex items-center space-x-2">
                <span className="text-[#DFBE82] font-semibold">{currentImage.angleName}</span>
                <span className="text-white/60">•</span>
                <span className="text-white/80">
                  {activeAngleIndex + 1} of {images.length} views
                </span>
              </div>

              {/* Hallmark Badge */}
              <div className="absolute top-4 left-4 bg-[#FAF7F2] border border-[#DFCEB8] text-[#8A6738] px-3 py-1 rounded-full text-[11px] font-sans font-medium flex items-center space-x-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>BIS Hallmarked Pure</span>
              </div>
            </div>

            {/* Thumbnail Angle Selectors */}
            <div className="grid grid-cols-4 gap-3">
              {images.map((img, index) => (
                <button
                  key={img.id}
                  onClick={() => setActiveAngleIndex(index)}
                  className={`relative aspect-square rounded-xl overflow-hidden bg-white border transition-all ${
                    activeAngleIndex === index
                      ? "border-[#8A6738] ring-2 ring-[#8A6738]/30 shadow-sm"
                      : "border-[#EBE3D7] hover:border-[#C5A059] opacity-75 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={img.url}
                    alt={img.alt}
                    fill
                    className="object-contain p-2"
                  />
                  <div className="absolute bottom-1 inset-x-1 text-center bg-white/90 text-[9px] font-sans uppercase tracking-wider text-[#7A7067] truncate px-1 rounded-xs">
                    {img.angleName}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right Product Details & Buy Actions (lg:col-span-5) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              {/* Category & Collection Tag */}
              <div className="flex items-center space-x-2 text-xs font-sans uppercase tracking-[0.2em] text-[#9E7335] font-semibold">
                <span>{product.collection || "Signature Masterpiece"}</span>
                <span>•</span>
                <span className="capitalize">{product.category}</span>
              </div>

              {/* Title */}
              <h1 className="font-serif text-3xl sm:text-4xl text-[#1C1917] font-normal leading-tight">
                {product.name}
              </h1>

              {/* Tagline */}
              {product.tagline && (
                <p className="text-sm text-[#7A7067] font-sans italic">
                  &ldquo;{product.tagline}&rdquo;
                </p>
              )}

              {/* Rating & Reviews */}
              <div className="flex items-center space-x-3 text-xs text-[#7A7067]">
                <div className="flex text-[#C5A059]">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < Math.floor(product.rating) ? "fill-current" : "text-[#D8C7B0]"
                      }`}
                    />
                  ))}
                </div>
                <span className="font-medium text-[#1C1917]">{product.rating}</span>
                <span>•</span>
                <span className="underline">{product.reviewCount} Client Reviews</span>
              </div>

              {/* Price */}
              <div className="pt-2 flex items-baseline space-x-3">
                <span className="text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-[#9E948A] line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
                <span className="text-xs text-[#2E7D32] bg-[#EBF7EE] px-2 py-0.5 rounded font-medium">
                  Taxes Included • Free Insured Delivery
                </span>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-[#6B6156] font-sans font-light leading-relaxed pt-2">
                {product.description}
              </p>

              {/* Metal Selection */}
              {product.metalOptions && product.metalOptions.length > 0 && (
                <div className="space-y-2 pt-3">
                  <div className="flex justify-between text-xs font-sans">
                    <span className="font-semibold text-[#1C1917] uppercase tracking-wider">
                      Precious Metal
                    </span>
                    <span className="text-[#8A6738]">{selectedMetal}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {product.metalOptions.map((metal) => (
                      <button
                        key={metal}
                        onClick={() => setSelectedMetal(metal)}
                        className={`px-3 py-2 text-xs rounded-md border font-sans transition-all ${
                          selectedMetal === metal
                            ? "bg-[#2A2420] text-white border-[#2A2420] shadow-xs"
                            : "bg-white text-[#2A2420] border-[#D8C7B0] hover:border-[#8A6738]"
                        }`}
                      >
                        {metal}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Available Sizes (if applicable) */}
              {product.availableSizes && product.availableSizes.length > 0 && (
                <div className="space-y-2 pt-2">
                  <div className="flex justify-between text-xs font-sans">
                    <span className="font-semibold text-[#1C1917] uppercase tracking-wider">
                      Select Size
                    </span>
                    <Link
                      href="/contact#sizing"
                      className="text-[#8A6738] hover:underline flex items-center space-x-1"
                    >
                      <span>Sizing Guide</span>
                    </Link>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {product.availableSizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`w-14 py-2 text-xs rounded-md border font-sans text-center transition-all ${
                          selectedSize === size
                            ? "bg-[#8A6738] text-white border-[#8A6738] font-medium"
                            : "bg-white text-[#2A2420] border-[#D8C7B0] hover:border-[#8A6738]"
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div className="flex items-center space-x-4 pt-3">
                <span className="text-xs font-semibold text-[#1C1917] uppercase tracking-wider font-sans">
                  Quantity
                </span>
                <div className="inline-flex items-center border border-[#D8C7B0] rounded-md bg-white">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-3 py-1.5 text-sm hover:bg-[#F4EFEA] text-[#7A7067]"
                  >
                    -
                  </button>
                  <span className="px-3 py-1.5 text-xs font-semibold text-[#1C1917]">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="px-3 py-1.5 text-sm hover:bg-[#F4EFEA] text-[#7A7067]"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Primary Actions: Add to Bag & Wishlist */}
              <div className="pt-4 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 btn-gold !py-4 shadow-md hover:shadow-lg transition-all"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Shopping Bag</span>
                </button>

                <button
                  onClick={() => toggleWishlist(product)}
                  className={`px-5 py-4 rounded-xs border text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center space-x-2 ${
                    isWishlisted
                      ? "bg-[#2A2420] text-white border-[#2A2420]"
                      : "bg-white text-[#2A2420] border-[#D8C7B0] hover:border-[#8A6738]"
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? "fill-current" : ""}`} />
                  <span className="hidden sm:inline">
                    {isWishlisted ? "Saved" : "Save"}
                  </span>
                </button>
              </div>

              {/* Consultation / Bespoke CTA */}
              <div className="pt-2">
                <Link
                  href="/consultation"
                  className="w-full py-2.5 text-center block text-xs font-sans uppercase tracking-[0.15em] text-[#8A6738] hover:text-[#72532A] border border-[#DFCEB8] rounded bg-[#FAF7F2] hover:bg-[#F5ECE0] transition-colors"
                >
                  Request Bespoke Customization or Sizing Consultation →
                </Link>
              </div>

              {/* Trust Badges Row */}
              <div className="pt-4 border-t border-[#DFCEB8] grid grid-cols-3 gap-2 text-[11px] text-[#7A7067] font-sans">
                <div className="flex items-center space-x-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#8A6738]" />
                  <span>IGI / GIA Certified</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <Truck className="w-4 h-4 text-[#8A6738]" />
                  <span>Insured Delivery</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <RotateCcw className="w-4 h-4 text-[#8A6738]" />
                  <span>30-Day Returns</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabbed Specifications & Heritage Details */}
        <div className="mt-16 sm:mt-20 border-t border-[#E8DEC8] pt-10">
          <div className="flex space-x-8 border-b border-[#E8DEC8] overflow-x-auto text-xs font-sans uppercase tracking-widest font-medium pb-2">
            <button
              onClick={() => setActiveTab("details")}
              className={`pb-2 transition-colors cursor-pointer ${
                activeTab === "details"
                  ? "text-[#8A6738] border-b-2 border-[#8A6738] font-bold"
                  : "text-[#7A7067] hover:text-[#1C1917]"
              }`}
            >
              Artisan Story & Materials
            </button>
            <button
              onClick={() => setActiveTab("certification")}
              className={`pb-2 transition-colors cursor-pointer ${
                activeTab === "certification"
                  ? "text-[#8A6738] border-b-2 border-[#8A6738] font-bold"
                  : "text-[#7A7067] hover:text-[#1C1917]"
              }`}
            >
              Gemstone Specifications
            </button>
            <button
              onClick={() => setActiveTab("shipping")}
              className={`pb-2 transition-colors cursor-pointer ${
                activeTab === "shipping"
                  ? "text-[#8A6738] border-b-2 border-[#8A6738] font-bold"
                  : "text-[#7A7067] hover:text-[#1C1917]"
              }`}
            >
              Complimentary White-Glove Delivery
            </button>
            <button
              onClick={() => setActiveTab("care")}
              className={`pb-2 transition-colors cursor-pointer ${
                activeTab === "care"
                  ? "text-[#8A6738] border-b-2 border-[#8A6738] font-bold"
                  : "text-[#7A7067] hover:text-[#1C1917]"
              }`}
            >
              Jewellery Care Guide
            </button>
          </div>

          <div className="py-6 max-w-4xl text-sm font-sans text-[#6B6156] leading-relaxed">
            {activeTab === "details" && (
              <div className="space-y-4">
                <p>{product.story || product.description}</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
                  <div className="bg-white p-3 rounded-lg border border-[#EBE3D7]">
                    <span className="text-[10px] uppercase tracking-wider text-[#9E7335] block font-semibold">SKU Reference</span>
                    <span className="text-xs font-medium text-[#1C1917]">{product.sku}</span>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-[#EBE3D7]">
                    <span className="text-[10px] uppercase tracking-wider text-[#9E7335] block font-semibold">Precious Metal</span>
                    <span className="text-xs font-medium text-[#1C1917]">{product.materials.join(", ")}</span>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-[#EBE3D7]">
                    <span className="text-[10px] uppercase tracking-wider text-[#9E7335] block font-semibold">Hallmark</span>
                    <span className="text-xs font-medium text-[#1C1917]">BIS 750 / 916 Pure Gold</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "certification" && (
              <div className="space-y-4">
                <p>
                  Every natural diamond and precious gemstone set by KANAK is accompanied by an individualized report from the International Gemological Institute (IGI) or Gemological Institute of America (GIA), verifying color grade, cut symmetry, and ethical origin.
                </p>
                {product.gemstoneDetails && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
                    <div className="bg-white p-3 rounded-lg border border-[#EBE3D7]">
                      <span className="text-[10px] uppercase tracking-wider text-[#9E7335] block font-semibold">Stone</span>
                      <span className="text-xs font-medium text-[#1C1917]">{product.gemstoneDetails.gemstone}</span>
                    </div>
                    <div className="bg-white p-3 rounded-lg border border-[#EBE3D7]">
                      <span className="text-[10px] uppercase tracking-wider text-[#9E7335] block font-semibold">Carat Weight</span>
                      <span className="text-xs font-medium text-[#1C1917]">{product.gemstoneDetails.caratWeight}</span>
                    </div>
                    {product.gemstoneDetails.clarity && (
                      <div className="bg-white p-3 rounded-lg border border-[#EBE3D7]">
                        <span className="text-[10px] uppercase tracking-wider text-[#9E7335] block font-semibold">Clarity</span>
                        <span className="text-xs font-medium text-[#1C1917]">{product.gemstoneDetails.clarity}</span>
                      </div>
                    )}
                    <div className="bg-white p-3 rounded-lg border border-[#EBE3D7]">
                      <span className="text-[10px] uppercase tracking-wider text-[#9E7335] block font-semibold">Certification</span>
                      <span className="text-xs font-medium text-[#1C1917]">{product.certification}</span>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === "shipping" && (
              <div className="space-y-3">
                <p>
                  We provide complimentary, tamper-evident insured global shipping on all fine jewellery orders. Shipments require signature upon delivery to ensure maximum discretion and security.
                </p>
                <ul className="list-disc pl-5 space-y-1 text-xs text-[#7A7067]">
                  <li>Dispatched in discreet, unbranded exterior parcel boxes.</li>
                  <li>Accompanied by our signature velvet and silk jewelry case with wax seal certificate.</li>
                  <li>Estimated domestic delivery within 3–5 business days.</li>
                  <li>30-day hassle-free return and exchange guarantee.</li>
                </ul>
              </div>
            )}

            {activeTab === "care" && (
              <div className="space-y-3">
                <p>
                  Gold and diamonds are enduring treasures that thrive with gentle attentiveness:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-xs text-[#7A7067]">
                  <li>Store separately in your velvet KANAK pouch to prevent gemstones from scratching softer metals.</li>
                  <li>Apply perfumes, hairsprays, and lotions before putting on your jewellery.</li>
                  <li>Clean periodically using lukewarm water, mild organic soap, and an ultra-soft bristle brush.</li>
                  <li>Enjoy complimentary lifetime ultrasonic cleaning at any KANAK atelier.</li>
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Related Jewellery Recommendations */}
        {relatedProducts.length > 0 && (
          <div className="mt-16 sm:mt-24 border-t border-[#E8DEC8] pt-12">
            <div className="flex justify-between items-end mb-8">
              <div>
                <span className="text-[11px] font-sans uppercase tracking-[0.25em] text-[#9E7335] font-semibold block mb-1">
                  You May Also Admire
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#1C1917]">
                  Complementary Creations
                </h3>
              </div>
              <Link
                href="/collections/all"
                className="text-xs font-sans uppercase tracking-wider text-[#8A6738] hover:underline font-semibold"
              >
                View Collection →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
