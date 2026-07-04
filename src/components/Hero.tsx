import React, { useState, useEffect } from "react";
import { MessageCircle, ArrowRight, Star, ShieldCheck, Truck, Sparkles, Award } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { BRAND_NAME, WHATSAPP_NUMBER, PRODUCTS } from "../data";

interface HeroProps {
  onShopNowClick: () => void;
}

export default function Hero({ onShopNowClick }: HeroProps) {
  const featuredProducts = PRODUCTS.filter(p => p.isTrending);
  const [activeSlide, setActiveSlide] = useState(0);

  // Auto-cycle the featured product showcase on the right
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % featuredProducts.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [featuredProducts.length]);

  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-blue-50/20 to-white py-16 lg:py-24">
      {/* Background Orbs & Premium Lighting */}
      <div className="absolute top-1/4 left-1/10 h-72 w-72 rounded-full bg-blue-300/20 blur-3xl" />
      <div className="absolute bottom-1/5 right-1/10 h-96 w-96 rounded-full bg-indigo-300/20 blur-3xl" />
      <div className="absolute top-10 right-1/4 h-56 w-56 rounded-full bg-cyan-200/10 blur-2xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          
          {/* Left Text Content */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            {/* Promo Tag */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50/50 px-4 py-1.5 text-xs font-semibold text-blue-700 shadow-sm backdrop-blur-sm justify-center mx-auto lg:mx-0"
            >
              <Sparkles className="h-4 w-4 text-blue-500 animate-spin-slow" />
              <span>Premium Curated Gadget Boutique</span>
            </motion.div>

            {/* Headline */}
            <div className="space-y-4">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6xl"
              >
                Smart Gadgets.<br />
                <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-500 bg-clip-text text-transparent">
                  Fun Toys.
                </span><br />
                Amazing Deals.
              </motion.h1>

              {/* Subheading */}
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mx-auto lg:mx-0 max-w-xl text-base sm:text-lg text-slate-600 leading-relaxed font-light"
              >
                Discover unique imported gadgets, smart accessories, kids' toys, speakers, and trending products at highly affordable prices. Direct wholesale imports right to your doorstep.
              </motion.p>
            </div>

            {/* Bullet Points Highlights */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="grid grid-cols-2 gap-4 max-w-md mx-auto lg:mx-0 text-left pt-2"
            >
              <div className="flex items-center gap-2.5">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <span className="text-sm font-medium text-slate-700">100% Quality Checked</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                  <Truck className="h-4 w-4" />
                </div>
                <span className="text-sm font-medium text-slate-700">Cash On Delivery</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                  <MessageCircle className="h-4 w-4" />
                </div>
                <span className="text-sm font-medium text-slate-700">Easy WhatsApp Orders</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                  <Award className="h-4 w-4" />
                </div>
                <span className="text-sm font-medium text-slate-700">Uniquely Imported</span>
              </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4"
            >
              <button
                onClick={onShopNowClick}
                className="group relative flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 px-8 py-4 text-base font-bold text-white shadow-xl shadow-blue-500/20 hover:shadow-blue-500/30 transition-all cursor-pointer transform hover:-translate-y-0.5"
              >
                Shop Premium Collection
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20Smart%20Haven!%20I%20am%20interested%20in%20viewing%20your%20imported%20gadgets%20and%20toys%20catalog.`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 px-8 py-4 text-base font-bold text-slate-800 shadow-md transition-all cursor-pointer hover:border-green-300"
              >
                <MessageCircle className="h-5.5 w-5.5 text-green-500 fill-green-500/10" />
                Contact on WhatsApp
              </a>
            </motion.div>
          </div>

          {/* Right Product Showcase Carousel */}
          <div className="lg:col-span-5 relative flex justify-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative w-full max-w-[420px] aspect-square rounded-3xl border border-slate-200/60 bg-white/40 p-6 shadow-2xl backdrop-blur-md"
            >
              {/* Floating Glow elements */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-blue-500/10 to-indigo-500/10 opacity-30 blur-md pointer-events-none" />
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className="h-full flex flex-col justify-between"
                >
                  {/* Top Header of Showcase Card */}
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700 border border-amber-200/50">
                      <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                      {featuredProducts[activeSlide].rating} rating
                    </span>
                    <span className="text-xs font-semibold text-blue-600 tracking-wider uppercase font-mono">
                      {featuredProducts[activeSlide].category}
                    </span>
                  </div>

                  {/* Main Centered Product Image with Radial Backlight */}
                  <div className="relative my-4 flex justify-center items-center h-48">
                    <div className="absolute h-36 w-36 rounded-full bg-gradient-to-tr from-blue-100/50 to-indigo-100/50 blur-xl" />
                    <motion.img
                      src={featuredProducts[activeSlide].image}
                      alt={`${featuredProducts[activeSlide].name} - Premium Imported Gadget & Toy at Smart Haven Pakistan`}
                      referrerPolicy="no-referrer"
                      loading="eager"
                      className="max-h-44 max-w-full object-contain relative z-10 filter drop-shadow-xl hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  {/* Bottom Text Details */}
                  <div className="space-y-2">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-lg font-bold text-slate-900 line-clamp-1">
                        {featuredProducts[activeSlide].name}
                      </h3>
                      <span className="font-display text-xl font-extrabold text-blue-600 shrink-0">
                        Rs. {featuredProducts[activeSlide].price.toLocaleString()}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 line-clamp-2">
                      {featuredProducts[activeSlide].description}
                    </p>
                    
                    {/* Action in Showcase */}
                    <div className="pt-2 flex gap-2">
                      <a
                        href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20Smart%20Haven!%20I%20want%20to%20order%20the%20${encodeURIComponent(featuredProducts[activeSlide].name)}%20(Rs.%20${featuredProducts[activeSlide].price})%20directly.`}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 text-center bg-slate-900 hover:bg-black text-white text-xs font-bold py-2.5 rounded-xl transition-all shadow-sm flex items-center justify-center gap-1.5"
                      >
                        <MessageCircle className="h-3.5 w-3.5 fill-white/10" />
                        WhatsApp Buy Now
                      </a>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation Indicator Dots */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex gap-1.5">
                {featuredProducts.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveSlide(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      activeSlide === idx ? "w-6 bg-blue-600" : "w-2 bg-slate-300 hover:bg-slate-400"
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
