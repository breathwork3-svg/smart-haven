import React from "react";
import { Globe, Tag, Award, Zap, MessageCircle, ShieldCheck, HeartHandshake, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { WHY_CHOOSE_US } from "../data";

export default function WhyChooseUs() {
  const iconMap = [
    <Globe className="h-6 w-6 text-blue-600" />,
    <Tag className="h-6 w-6 text-blue-600" />,
    <Award className="h-6 w-6 text-blue-600" />,
    <Zap className="h-6 w-6 text-blue-600" />,
    <MessageCircle className="h-6 w-6 text-blue-600" />,
    <ShieldCheck className="h-6 w-6 text-blue-600" />,
    <HeartHandshake className="h-6 w-6 text-blue-600" />,
  ];

  return (
    <section id="why-us" className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute top-1/2 left-0 h-80 w-80 rounded-full bg-blue-100/40 blur-3xl" />
      <div className="absolute bottom-0 right-10 h-72 w-72 rounded-full bg-indigo-100/30 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700 uppercase tracking-widest">
            <Sparkles className="h-3.5 w-3.5 text-blue-500" />
            Unmatched Standard
          </div>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Why Shop From Smart Haven?
          </h2>
          <p className="text-slate-600 font-light leading-relaxed">
            We bridge the gap between global innovations and local consumers, providing a risk-free, highly satisfying shopping experience from start to finish.
          </p>
        </div>

        {/* Perks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {WHY_CHOOSE_US.map((perk, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group relative flex flex-col items-start rounded-3xl border border-slate-200/55 bg-white p-6 shadow-sm hover:shadow-xl hover:border-slate-300/80 transition-all duration-300"
            >
              {/* Icon Stage */}
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 shadow-sm">
                <span className="group-hover:scale-110 transition-transform group-hover:text-white">
                  {React.cloneElement(iconMap[index % iconMap.length], {
                    className: "h-6 w-6 text-blue-600 group-hover:text-white transition-colors duration-300",
                  })}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-display text-base font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                {perk.title}
              </h3>

              {/* Description */}
              <p className="text-xs text-slate-500 leading-relaxed font-light">
                {perk.description}
              </p>

              {/* Decorative side color strip on hover */}
              <div className="absolute left-0 bottom-6 top-6 w-1 rounded-r-md bg-blue-600 scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-center" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
