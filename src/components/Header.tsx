import React, { useState } from "react";
import { Search, ShoppingBag, Heart, Menu, X, Sparkles, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { BRAND_NAME, WHATSAPP_NUMBER } from "../data";

interface HeaderProps {
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  scrollToSection: (id: string) => void;
}

export default function Header({
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  searchQuery,
  setSearchQuery,
  scrollToSection,
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const navItems = [
    { label: "Home", id: "home" },
    { label: "Shop", id: "shop" },
    { label: "Why Choose Us", id: "why-us" },
    { label: "Reviews", id: "reviews" },
    { label: "About", id: "about" },
    { label: "Contact", id: "contact" },
  ];

  const handleNavClick = (id: string) => {
    scrollToSection(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-md">
        {/* Promo Top Bar */}
        <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-black px-4 py-1.5 text-center text-xs font-medium text-white tracking-wide">
          <div className="mx-auto flex max-w-7xl items-center justify-between">
            <span className="hidden sm:inline-flex items-center gap-1">
              <Sparkles className="h-3.5 w-3.5 text-blue-400 animate-pulse" /> 
              Premium Imported Gadgets & Toys
            </span>
            <span className="mx-auto sm:mx-0 font-semibold text-blue-200">
              ⚡ Limited Time Offer: Free Delivery on orders above Rs. 2,000!
            </span>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:flex items-center gap-1 text-xs text-green-400 hover:text-green-300 transition-colors"
            >
              <MessageCircle className="h-3.5 w-3.5 fill-green-400/20" /> Order Fast via WhatsApp
            </a>
          </div>
        </div>

        <div className="mx-auto flex max-w-7xl h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <div 
            onClick={() => handleNavClick("home")}
            className="flex cursor-pointer items-center gap-2 group"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 shadow-md shadow-blue-500/20 text-white transition-transform group-hover:scale-105">
              <span className="font-display text-lg font-bold">S</span>
            </div>
            <div>
              <span className="font-display text-xl font-extrabold tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors">
                Smart<span className="text-blue-600 font-normal">Haven</span>
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8 font-medium text-sm text-slate-600">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="hover:text-blue-600 transition-colors py-2 relative group cursor-pointer"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-blue-600 transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </nav>

          {/* Search, Cart, Wishlist, Mobile Trigger */}
          <div className="flex items-center gap-4">
            {/* Search Bar */}
            <div className={`hidden md:flex items-center relative rounded-full border bg-slate-50 transition-all duration-300 ${
              isSearchFocused ? "border-blue-500 ring-2 ring-blue-100 w-64 bg-white" : "border-slate-200 w-48"
            }`}>
              <Search className="h-4 w-4 text-slate-400 ml-3 pointer-events-none" />
              <input
                type="text"
                placeholder="Search gadgets & toys..."
                aria-label="Search premium imported gadgets and toys"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                className="w-full bg-transparent py-1.5 pl-2 pr-4 text-sm outline-none text-slate-800 placeholder-slate-400"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search query"
                  className="absolute right-2 text-slate-400 hover:text-slate-600 text-xs font-semibold px-1 rounded"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Wishlist Icon */}
            <button
              onClick={onOpenWishlist}
              className="p-2 text-slate-600 hover:text-rose-600 hover:bg-rose-50 rounded-full transition-all relative cursor-pointer"
              title="View Wishlist"
              aria-label={`View Wishlist, ${wishlistCount} items`}
            >
              <Heart className="h-5.5 w-5.5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white shadow-sm ring-2 ring-white">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Shopping Cart Icon */}
            <button
              onClick={onOpenCart}
              className="p-2 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-all relative cursor-pointer"
              title="View Cart"
              aria-label={`View Shopping Cart, ${cartCount} items`}
            >
              <ShoppingBag className="h-5.5 w-5.5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white shadow-sm ring-2 ring-white">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-slate-600 hover:text-blue-600 hover:bg-slate-100 rounded-lg lg:hidden transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Search - Visible under Header on small screens */}
        <div className="md:hidden border-t border-slate-100 bg-slate-50/50 px-4 py-2 flex items-center">
          <div className="flex w-full items-center relative rounded-full border border-slate-200 bg-white px-3 py-1.5">
            <Search className="h-4 w-4 text-slate-400 mr-2" />
            <input
              type="text"
              placeholder="Search unique gadgets..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent text-sm outline-none text-slate-800 placeholder-slate-400"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="text-xs text-slate-400 font-medium"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed top-26 left-0 right-0 z-30 w-full border-b border-slate-200 bg-white shadow-lg lg:hidden overflow-hidden"
          >
            <div className="space-y-1 px-4 py-4 max-h-[70vh] overflow-y-auto">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className="flex w-full items-center rounded-lg px-4 py-3 text-base font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-4 border-t border-slate-100 flex flex-col gap-3 px-4">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl bg-green-500 py-3 text-center text-sm font-bold text-white shadow-md hover:bg-green-600 transition-all cursor-pointer"
                >
                  <MessageCircle className="h-5 w-5 fill-white/10" />
                  Order on WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
