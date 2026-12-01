"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search,
  User,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
  Sparkles,
  Crown,
  Calendar,
  LogOut,
} from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { useAuth } from "@/lib/auth-context";
import SearchModal from "./SearchModal";
import CartDrawer from "./CartDrawer";

export default function SiteHeader() {
  const pathname = usePathname();
  const isLandingPage = pathname === "/";

  const { cartCount, wishlistCount, openCart, toastMessage } = useCart();
  const { user, isAuthenticated, logout } = useAuth();

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  const collectionsMenu = [
    { name: "Modern Heirlooms", desc: "Timeless pieces for every generation", slug: "modern-heirlooms" },
    { name: "Color of Elegance", desc: "Zambian emeralds & Ceylon sapphires", slug: "color-of-elegance" },
    { name: "Everyday Essentials", desc: "Subtle brilliance for everyday wear", slug: "everyday-essentials" },
    { name: "Forever Begins Here", desc: "Fine bridal sets & eternity bands", slug: "forever-begins-here" },
  ];

  const jewelleryMenu = [
    { name: "Rings", desc: "Solitaires, eternity bands & cocktail rings", slug: "rings" },
    { name: "Necklaces", desc: "Diamond pendants & choker heirlooms", slug: "necklaces" },
    { name: "Earrings", desc: "South Sea pearl drops & studs", slug: "earrings" },
    { name: "Bracelets", desc: "Venetian links & 18K gold bangles", slug: "bracelets" },
    { name: "Bridal Collection", desc: "Royal Polki & Jadau trousseau", slug: "bridal" },
  ];

  return (
    <>
      {isLandingPage ? (
        <header
          className={`sticky top-0 z-40 w-full transition-all duration-300 ${
            isScrolled
              ? "bg-[#0A0A0B]/95 backdrop-blur-md border-b border-white/10"
              : "bg-[#0A0A0B] border-b border-transparent"
          }`}
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <div className="flex items-center justify-between h-16 sm:h-[72px]">
              {/* Left Royal Brand Wordmark */}
              <Link
                href="/"
                className="font-editorial font-semibold text-[28px] sm:text-[32px] tracking-[0.02em] text-[#FAF7F2] hover:text-[#E5CAA0] transition-colors leading-none"
              >
                Kanak
              </Link>

              {/* Center Navigation Links */}
              <nav
                aria-label="Primary"
                className="hidden md:flex items-center space-x-8 lg:space-x-10 text-[13px] font-sans tracking-[0.02em]"
              >
                <Link
                  href="/"
                  className="text-white font-medium transition-colors"
                >
                  Home
                </Link>
                <Link
                  href="/collections/all"
                  className="text-[#9E9A92] hover:text-white transition-colors"
                >
                  Shop
                </Link>
                <Link
                  href="/#craftsmanship"
                  className="text-[#9E9A92] hover:text-white transition-colors"
                >
                  About
                </Link>
                <Link
                  href="/contact"
                  className="text-[#9E9A92] hover:text-white transition-colors"
                >
                  Contact us
                </Link>
              </nav>

              {/* Right Auth Pills + Mobile Menu Trigger */}
              <div className="flex items-center space-x-3">
                {cartCount > 0 && (
                  <button
                    onClick={openCart}
                    className="relative p-2 text-[#FAF7F2] hover:text-[#E5CAA0] transition-colors cursor-pointer"
                    aria-label="Shopping bag"
                  >
                    <ShoppingBag className="w-4 h-4 stroke-[1.8]" />
                    <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#C5A059] text-[#0A0A0B] text-[9px] font-bold flex items-center justify-center">
                      {cartCount}
                    </span>
                  </button>
                )}

                <div className="hidden md:flex items-center space-x-3">
                  {isAuthenticated ? (
                    <>
                      <Link
                        href="/account"
                        className="px-5 py-2 rounded-full border border-white/25 text-[#FAF7F2] text-xs font-medium tracking-wide hover:border-white/70 hover:bg-white/5 transition-all"
                      >
                        {user?.name?.split(" ")[0] || "Account"}
                      </Link>
                      <button
                        onClick={logout}
                        className="px-5 py-2 rounded-full bg-[#FAF7F2] text-[#0A0A0B] text-xs font-semibold tracking-wide hover:bg-[#EAE0CE] transition-all cursor-pointer"
                      >
                        Sign out
                      </button>
                    </>
                  ) : (
                    <>
                      <Link
                        href="/sign-in"
                        className="px-5 py-2 rounded-full border border-white/25 text-[#FAF7F2] text-xs font-medium tracking-wide hover:border-white/70 hover:bg-white/5 transition-all"
                      >
                        Log in
                      </Link>
                      <Link
                        href="/sign-up"
                        className="px-5 py-2 rounded-full bg-[#FAF7F2] text-[#0A0A0B] text-xs font-semibold tracking-wide hover:bg-[#EAE0CE] transition-all"
                      >
                        Sign up
                      </Link>
                    </>
                  )}
                </div>

                {/* Mobile menu toggle */}
                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="md:hidden p-2 text-[#FAF7F2] hover:text-[#E5CAA0] cursor-pointer"
                  aria-label="Toggle Navigation Menu"
                >
                  {isMobileMenuOpen ? (
                    <X className="w-6 h-6 stroke-[1.8]" />
                  ) : (
                    <Menu className="w-6 h-6 stroke-[1.8]" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Dark Obsidian Drawer */}
          {isMobileMenuOpen && (
            <div className="md:hidden bg-[#101012] border-t border-white/10 px-5 py-6 space-y-5">
              <div className="space-y-3 text-sm font-sans">
                <Link
                  href="/"
                  onClick={closeMobileMenu}
                  className="block py-1.5 text-white font-medium"
                >
                  Home
                </Link>
                <Link
                  href="/collections/all"
                  onClick={closeMobileMenu}
                  className="block py-1.5 text-[#B5B0A6] hover:text-white"
                >
                  Shop
                </Link>
                <Link
                  href="/#craftsmanship"
                  onClick={closeMobileMenu}
                  className="block py-1.5 text-[#B5B0A6] hover:text-white"
                >
                  About
                </Link>
                <Link
                  href="/contact"
                  onClick={closeMobileMenu}
                  className="block py-1.5 text-[#B5B0A6] hover:text-white"
                >
                  Contact us
                </Link>
              </div>

              <div className="flex items-center space-x-4 pt-3 border-t border-white/10 text-xs text-[#B5B0A6]">
                <button
                  onClick={() => {
                    closeMobileMenu();
                    setIsSearchOpen(true);
                  }}
                  className="flex items-center space-x-1.5 hover:text-white cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                  <span>Search</span>
                </button>
                <Link
                  href="/wishlist"
                  onClick={closeMobileMenu}
                  className="flex items-center space-x-1.5 hover:text-white"
                >
                  <Heart className="w-4 h-4" />
                  <span>Wishlist ({wishlistCount})</span>
                </Link>
                <button
                  onClick={() => {
                    closeMobileMenu();
                    openCart();
                  }}
                  className="flex items-center space-x-1.5 hover:text-white cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Bag ({cartCount})</span>
                </button>
              </div>

              <div className="flex items-center gap-3 pt-2">
                {isAuthenticated ? (
                  <>
                    <Link
                      href="/account"
                      onClick={closeMobileMenu}
                      className="flex-1 text-center py-2.5 rounded-full border border-white/25 text-[#FAF7F2] text-xs font-medium"
                    >
                      My Account
                    </Link>
                    <button
                      onClick={() => {
                        logout();
                        closeMobileMenu();
                      }}
                      className="flex-1 text-center py-2.5 rounded-full bg-[#FAF7F2] text-[#0A0A0B] text-xs font-semibold cursor-pointer"
                    >
                      Sign out
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href="/sign-in"
                      onClick={closeMobileMenu}
                      className="flex-1 text-center py-2.5 rounded-full border border-white/25 text-[#FAF7F2] text-xs font-medium"
                    >
                      Log in
                    </Link>
                    <Link
                      href="/sign-up"
                      onClick={closeMobileMenu}
                      className="flex-1 text-center py-2.5 rounded-full bg-[#FAF7F2] text-[#0A0A0B] text-xs font-semibold"
                    >
                      Sign up
                    </Link>
                  </>
                )}
              </div>
            </div>
          )}
        </header>
      ) : (
        <header
          className={`sticky top-0 z-40 w-full transition-all duration-300 ${
            isScrolled
              ? "bg-[#FAF7F2]/95 backdrop-blur-md shadow-xs border-b border-[#E8DEC8]"
              : "bg-[#FAF7F2] border-b border-[#E8DEC8]/80"
          }`}
        >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 sm:h-22">
            {/* Left brand logo */}
            <div className="flex items-center space-x-6">
              <Link href="/" className="group flex flex-col items-center">
                <div className="flex items-center space-x-1.5 text-[#B88D44] group-hover:text-[#9E7335] transition-colors">
                  <Crown className="w-4 h-4 stroke-[1.8]" />
                </div>
                <span className="font-serif text-2xl sm:text-3xl tracking-[0.22em] font-semibold text-[#1C1917] uppercase group-hover:text-[#9E7335] transition-colors leading-none mt-1">
                  KANAK
                </span>
                <span className="text-[9px] tracking-[0.35em] uppercase text-[#7A7067] font-sans mt-0.5 font-medium">
                  Fine Jewels
                </span>
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-7 text-xs font-sans tracking-[0.15em] uppercase font-medium text-[#2A2420]">
              <Link
                href="/collections/all?filter=new"
                className="hover:text-[#B88D44] transition-colors py-2"
              >
                New In
              </Link>

              {/* Collections Dropdown */}
              <div
                className="relative group py-2"
                onMouseEnter={() => setActiveDropdown("collections")}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className="flex items-center space-x-1 hover:text-[#B88D44] transition-colors cursor-pointer">
                  <span>Collections</span>
                  <ChevronDown className="w-3 h-3 text-[#7A7067] group-hover:rotate-180 transition-transform duration-200" />
                </button>

                {activeDropdown === "collections" && (
                  <div className="absolute top-full -left-8 w-80 bg-white rounded-lg shadow-xl border border-[#DFCEB8] p-4 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                    <p className="text-[10px] uppercase tracking-widest text-[#B88D44] font-semibold mb-2 px-3">
                      Curated Series
                    </p>
                    <div className="space-y-1">
                      {collectionsMenu.map((item) => (
                        <Link
                          key={item.slug}
                          href={`/collections/${item.slug}`}
                          className="block px-3 py-2 rounded-md hover:bg-[#FAF7F2] transition-colors group/item"
                        >
                          <div className="text-xs font-serif font-medium text-[#1C1917] group-hover/item:text-[#B88D44] transition-colors">
                            {item.name}
                          </div>
                          <div className="text-[10px] text-[#7A7067] normal-case tracking-normal">
                            {item.desc}
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Jewellery Dropdown */}
              <div
                className="relative group py-2"
                onMouseEnter={() => setActiveDropdown("jewellery")}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className="flex items-center space-x-1 hover:text-[#B88D44] transition-colors cursor-pointer">
                  <span>Jewellery</span>
                  <ChevronDown className="w-3 h-3 text-[#7A7067] group-hover:rotate-180 transition-transform duration-200" />
                </button>

                {activeDropdown === "jewellery" && (
                  <div className="absolute top-full -left-8 w-84 bg-white rounded-lg shadow-xl border border-[#DFCEB8] p-4 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                    <p className="text-[10px] uppercase tracking-widest text-[#B88D44] font-semibold mb-2 px-3">
                      By Category
                    </p>
                    <div className="space-y-1">
                      {jewelleryMenu.map((item) => (
                        <Link
                          key={item.slug}
                          href={`/collections/${item.slug}`}
                          className="block px-3 py-2 rounded-md hover:bg-[#FAF7F2] transition-colors group/item"
                        >
                          <div className="text-xs font-serif font-medium text-[#1C1917] group-hover/item:text-[#B88D44] transition-colors">
                            {item.name}
                          </div>
                          <div className="text-[10px] text-[#7A7067] normal-case tracking-normal">
                            {item.desc}
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <Link
                href="/collections/bridal"
                className="hover:text-[#B88D44] transition-colors py-2"
              >
                Bridal
              </Link>
              <Link
                href="/collections/all?filter=gifts"
                className="hover:text-[#B88D44] transition-colors py-2"
              >
                Gifts
              </Link>
              <Link
                href="/#craftsmanship"
                className="hover:text-[#B88D44] transition-colors py-2"
              >
                About Us
              </Link>
            </nav>

            {/* Right Action Icons & Consultation Button */}
            <div className="flex items-center space-x-2 sm:space-x-4">
              {/* Search Icon */}
              <button
                onClick={() => setIsSearchOpen(true)}
                className="p-2 text-[#2A2420] hover:text-[#B88D44] transition-colors cursor-pointer"
                aria-label="Search jewels"
              >
                <Search className="w-5 h-5 stroke-[1.8]" />
              </button>

              {/* User Account */}
              <div className="relative group">
                <Link
                  href={isAuthenticated ? "/account" : "/sign-in"}
                  className="p-2 text-[#2A2420] hover:text-[#B88D44] transition-colors flex items-center"
                  aria-label="Account"
                >
                  <User className="w-5 h-5 stroke-[1.8]" />
                  {isAuthenticated && (
                    <span className="hidden xl:inline ml-1.5 text-[11px] font-sans font-medium text-[#7A7067] max-w-[80px] truncate">
                      {user?.name.split(" ")[0]}
                    </span>
                  )}
                </Link>
              </div>

              {/* Wishlist */}
              <Link
                href="/wishlist"
                className="p-2 text-[#2A2420] hover:text-[#B88D44] transition-colors relative"
                aria-label="Wishlist"
              >
                <Heart className="w-5 h-5 stroke-[1.8]" />
                {wishlistCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#B88D44] text-white text-[9px] font-bold flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* Shopping Bag */}
              <button
                onClick={openCart}
                className="p-2 text-[#2A2420] hover:text-[#B88D44] transition-colors relative cursor-pointer"
                aria-label="Shopping bag"
              >
                <ShoppingBag className="w-5 h-5 stroke-[1.8]" />
                {cartCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#2A2420] text-white text-[9px] font-bold flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Private Consultation Button */}
              <Link
                href="/consultation"
                className="hidden md:inline-flex btn-gold !py-2.5 !px-4 !text-[11px]"
              >
                <span>Private Consultation</span>
              </Link>

              {/* Mobile menu toggle */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 text-[#2A2420] hover:text-[#B88D44] cursor-pointer"
                aria-label="Toggle Navigation Menu"
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6 stroke-[1.8]" />
                ) : (
                  <Menu className="w-6 h-6 stroke-[1.8]" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-[#FAF7F2] border-b border-[#DFCEB8] px-4 py-6 space-y-4 animate-in slide-in-from-top-2 duration-200">
            <div className="space-y-1 text-sm font-sans uppercase tracking-wider text-[#2A2420]">
              <Link
                href="/collections/all?filter=new"
                onClick={closeMobileMenu}
                className="block py-2.5 border-b border-[#EFE8DC] font-medium"
              >
                New In
              </Link>
              <div className="py-2.5 border-b border-[#EFE8DC]">
                <div className="font-medium text-[#B88D44] mb-2 text-xs">Categories</div>
                <div className="grid grid-cols-2 gap-2 text-xs normal-case">
                  <Link href="/collections/rings" onClick={closeMobileMenu} className="py-1 text-[#2A2420]">
                    Rings
                  </Link>
                  <Link href="/collections/necklaces" onClick={closeMobileMenu} className="py-1 text-[#2A2420]">
                    Necklaces
                  </Link>
                  <Link href="/collections/earrings" onClick={closeMobileMenu} className="py-1 text-[#2A2420]">
                    Earrings
                  </Link>
                  <Link href="/collections/bracelets" onClick={closeMobileMenu} className="py-1 text-[#2A2420]">
                    Bracelets
                  </Link>
                  <Link href="/collections/bridal" onClick={closeMobileMenu} className="py-1 text-[#2A2420]">
                    Bridal Sets
                  </Link>
                  <Link href="/collections/all" onClick={closeMobileMenu} className="py-1 text-[#2A2420]">
                    All Jewellery
                  </Link>
                </div>
              </div>

              <div className="py-2.5 border-b border-[#EFE8DC]">
                <div className="font-medium text-[#B88D44] mb-2 text-xs">Editorial Series</div>
                <div className="space-y-1 text-xs normal-case">
                  <Link href="/collections/modern-heirlooms" onClick={closeMobileMenu} className="block py-1 text-[#2A2420]">
                    Modern Heirlooms
                  </Link>
                  <Link href="/collections/color-of-elegance" onClick={closeMobileMenu} className="block py-1 text-[#2A2420]">
                    Color of Elegance
                  </Link>
                  <Link href="/collections/everyday-essentials" onClick={closeMobileMenu} className="block py-1 text-[#2A2420]">
                    Everyday Essentials
                  </Link>
                  <Link href="/collections/forever-begins-here" onClick={closeMobileMenu} className="block py-1 text-[#2A2420]">
                    Forever Begins Here
                  </Link>
                </div>
              </div>

              <Link href="/#craftsmanship" onClick={closeMobileMenu} className="block py-2.5 border-b border-[#EFE8DC] font-medium">
                Our Craftsmanship & Story
              </Link>
              <Link href="/contact" onClick={closeMobileMenu} className="block py-2.5 border-b border-[#EFE8DC] font-medium">
                Contact Concierge
              </Link>
            </div>

            <div className="pt-2">
              <Link
                href="/consultation"
                onClick={closeMobileMenu}
                className="w-full flex items-center justify-center space-x-2 bg-[#8A6738] text-white py-3 text-xs uppercase tracking-widest rounded-xs"
              >
                <Calendar className="w-4 h-4" />
                <span>Book a Private Consultation</span>
              </Link>
            </div>

            <div className="pt-2 text-xs text-[#7A7067] flex justify-between items-center border-t border-[#EFE8DC]">
              {isAuthenticated ? (
                <>
                  <span>Signed in as {user?.name}</span>
                  <button onClick={logout} className="text-[#A93226] font-medium flex items-center gap-1 cursor-pointer">
                    <LogOut className="w-3.5 h-3.5" /> Sign Out
                  </button>
                </>
              ) : (
                <Link href="/sign-in" onClick={closeMobileMenu} className="text-[#B88D44] font-medium underline">
                  Sign In to KANAK Account
                </Link>
              )}
            </div>
          </div>
        )}
      </header>
      )}

      {/* Floating Toast notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#2A2420] text-[#FAF7F2] px-5 py-3 rounded-lg shadow-2xl border border-[#DFCEB8]/30 flex items-center space-x-3 text-xs font-sans animate-in fade-in slide-in-from-bottom-2">
          <Sparkles className="w-4 h-4 text-[#DFBE82]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Modals and Drawers */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <CartDrawer />
    </>
  );
}
