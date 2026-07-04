import React from "react";
import { Sparkles, Trophy, ShieldCheck, Heart } from "lucide-react";
import { motion } from "motion/react";
import { BRAND_NAME } from "../data";
import imgAboutShowcase from "../assets/images/about_showcase_1783159738778.jpg";

export default function About() {
  return (
    <section id="about" className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Subtle details */}
      <div className="absolute top-1/3 right-0 h-96 w-96 rounded-full bg-blue-100/30 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Visual Showcase of Shelf Display */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200 bg-white p-2">
              <img
                src={imgAboutShowcase}
                alt="Smart Haven Curated Premium Showcase Display in Pakistan"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="rounded-2xl w-full object-cover aspect-[4/3] filter hover:scale-103 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent pointer-events-none" />
              
              {/* Overlapping Trust card */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-4 rounded-2xl border border-white/40 shadow-lg flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md shadow-blue-500/10">
                  <Trophy className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Import Quality King</h4>
                  <p className="text-[10px] text-slate-500 font-medium">Sourced directly from verified world manufacturers.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Text & Brand values */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3 text-center lg:text-left">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700 uppercase tracking-widest">
                <Heart className="h-3.5 w-3.5 text-blue-500" />
                Our Heritage
              </div>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                About Smart Haven
              </h2>
            </div>

            <p className="text-slate-600 text-base font-light leading-relaxed text-center lg:text-left">
              Smart Haven is your trusted destination for unique gadgets, smart accessories, and fun toys. We carefully select exciting products that combine quality, innovation, and affordability to bring happiness to every customer.
            </p>

            <p className="text-slate-600 text-sm font-light leading-relaxed text-center lg:text-left">
              We started with a simple belief: family gadgets and interactive toys should not cost a fortune. By managing the full import supply chain directly and skipping expensive mall rentals, we deliver high-fidelity products with double inspection checks. Our personalized support team is always just one WhatsApp chat away.
            </p>

            {/* Structured highlight metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 text-center lg:text-left border-t border-slate-200">
              <div className="p-4 rounded-2xl bg-white border border-slate-100">
                <div className="font-display text-2xl font-extrabold text-blue-600">10,000+</div>
                <div className="text-xs font-bold text-slate-800 mt-1">Happy Customers</div>
                <div className="text-[10px] text-slate-400 mt-0.5">And counting nationwide</div>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-slate-100">
                <div className="font-display text-2xl font-extrabold text-blue-600">100%</div>
                <div className="text-xs font-bold text-slate-800 mt-1">Checked Quality</div>
                <div className="text-[10px] text-slate-400 mt-0.5">Pre-shipment verification</div>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-slate-100">
                <div className="font-display text-2xl font-extrabold text-blue-600">24/7</div>
                <div className="text-xs font-bold text-slate-800 mt-1">WhatsApp Chat</div>
                <div className="text-[10px] text-slate-400 mt-0.5">Active order guidance</div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
