import React, { useState } from "react";
import { Mail, MessageCircle, ArrowUp, Send, Check, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { BRAND_NAME, TAGLINE, EMAIL, WHATSAPP_NUMBER } from "../data";

interface FooterProps {
  scrollToSection: (id: string) => void;
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
}

export default function Footer({ scrollToSection, onOpenPrivacy, onOpenTerms }: FooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;

    setIsSubscribed(true);
    setTimeout(() => {
      setNewsletterEmail("");
      setIsSubscribed(false);
    }, 3000);
  };

  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      
      {/* Upper Footer Segment */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Column 1: Brand Info & Coordinates */}
          <div className="md:col-span-4 space-y-4">
            <div 
              onClick={() => scrollToSection("home")}
              className="flex cursor-pointer items-center gap-2 group"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white font-display text-base font-bold shadow-md shadow-blue-500/20">
                S
              </div>
              <span className="font-display text-lg font-extrabold tracking-tight text-white group-hover:text-blue-400 transition-colors">
                Smart<span className="text-blue-400 font-normal">Haven</span>
              </span>
            </div>
            
            <p className="text-xs text-slate-400 leading-relaxed font-light">
              {TAGLINE} We import premium, inspected smart gadgets and children's action toys, delivering joy across Pakistan.
            </p>

            <div className="space-y-2 pt-2 text-xs font-light text-slate-400">
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4 text-blue-400" />
                <span>{EMAIL}</span>
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-green-400 fill-green-400/10" />
                <span>+92 333 4733314</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="font-display text-xs font-extrabold text-white uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-xs font-light text-slate-400">
              <li>
                <button onClick={() => scrollToSection("home")} className="hover:text-white transition-colors cursor-pointer">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("shop")} className="hover:text-white transition-colors cursor-pointer">
                  Shop Catalog
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("why-us")} className="hover:text-white transition-colors cursor-pointer">
                  Why Choose Us
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("reviews")} className="hover:text-white transition-colors cursor-pointer">
                  Reviews
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("about")} className="hover:text-white transition-colors cursor-pointer">
                  About Smart Haven
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("contact")} className="hover:text-white transition-colors cursor-pointer">
                  Contact Support
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal Policies */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="font-display text-xs font-extrabold text-white uppercase tracking-wider">Legal Pages</h4>
            <ul className="space-y-2 text-xs font-light text-slate-400">
              <li>
                <button onClick={onOpenPrivacy} className="hover:text-white transition-colors text-left cursor-pointer">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button onClick={onOpenTerms} className="hover:text-white transition-colors text-left cursor-pointer">
                  Terms & Conditions
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter Subscriber */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-display text-xs font-extrabold text-white uppercase tracking-wider">Exclusive Deals Newsletter</h4>
            <p className="text-xs text-slate-400 font-light leading-relaxed">
              Subscribe to get notified about flash sales, discount coupons, and new imported arrivals first!
            </p>

            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                required
                placeholder="Your email address"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="w-full rounded-xl bg-slate-900 border border-slate-800 px-4 py-2 text-xs text-white placeholder-slate-500 outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                disabled={isSubscribed}
                className={`px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center shrink-0 cursor-pointer ${
                  isSubscribed
                    ? "bg-emerald-600 text-white"
                    : "bg-blue-600 hover:bg-blue-700 text-white"
                }`}
              >
                {isSubscribed ? <Check className="h-4 w-4" /> : <Send className="h-4 w-4" />}
              </button>
            </form>
            <AnimatePresence>
              {isSubscribed && (
                <motion.p
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-[10px] text-emerald-400 font-bold"
                >
                  🎉 Coupon code sent! Check your inbox shortly.
                </motion.p>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>

      {/* Lower Copyright Strip */}
      <div className="border-t border-slate-900 bg-black/40 py-6 text-xs text-slate-500">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            &copy; 2026 {BRAND_NAME}. All Rights Reserved. Unique imported products delivered with trust.
          </div>
          <div className="flex gap-4 text-[10px] font-semibold tracking-wide uppercase">
            <span>Secured COD Ship</span>
            <span>Quality Guaranteed</span>
          </div>
        </div>
      </div>

    </footer>
  );
}
