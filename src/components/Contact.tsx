import React, { useState } from "react";
import { Mail, MessageCircle, Send, Check, Phone, MapPin, Sparkles, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { EMAIL, WHATSAPP_NUMBER } from "../data";

export default function Contact() {
  const [name, setName] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [whatsappInput, setWhatsappInput] = useState("");
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !message) return;

    setIsSending(true);

    // Simulate submission latency
    setTimeout(() => {
      setIsSending(false);
      setShowSuccessModal(true);
      // Reset inputs
      setName("");
      setEmailInput("");
      setWhatsappInput("");
      setMessage("");
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 bg-white relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold text-blue-700 uppercase tracking-widest">
            <Sparkles className="h-3.5 w-3.5 text-blue-500" />
            Support Hub
          </div>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Have Questions? Let's Connect!
          </h2>
          <p className="text-slate-600 font-light leading-relaxed">
            Whether you want to place a special bulk order, ask about specific gadgets, or need delivery tracking, we are here for you 24/7.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Side: Contact Coordinates and Interactive Map Widget */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <h3 className="font-display text-xl font-bold text-slate-900">Direct Contact Details</h3>
              
              <div className="space-y-4">
                {/* Email Item */}
                <a
                  href={`mailto:${EMAIL}`}
                  className="group flex items-center gap-4 p-4 rounded-2xl border border-slate-100 hover:border-blue-200 bg-slate-50/50 hover:bg-white transition-all cursor-pointer"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Send an Email</span>
                    <span className="text-sm font-semibold text-slate-800 group-hover:text-blue-600 transition-colors">
                      {EMAIL}
                    </span>
                  </div>
                </a>

                {/* WhatsApp Item */}
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-4 p-4 rounded-2xl border border-slate-100 hover:border-green-200 bg-slate-50/50 hover:bg-white transition-all cursor-pointer"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-all duration-300">
                    <MessageCircle className="h-5 w-5 fill-current/10" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Chat on WhatsApp</span>
                    <span className="text-sm font-semibold text-slate-800 group-hover:text-green-600 transition-colors">
                      +92 333 4733314
                    </span>
                  </div>
                </a>

                {/* Logistics Coordinates */}
                <div className="flex items-center gap-4 p-4 rounded-2xl border border-slate-100 bg-slate-50/50">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Warehouse Location</span>
                    <span className="text-sm font-semibold text-slate-800">
                      Karachi, Pakistan (Nationwide COD Available)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Premium Placeholder */}
            <div className="relative rounded-3xl overflow-hidden border border-slate-200 shadow-md h-64 bg-slate-100">
              {/* Styled Mock Vector Grid Map */}
              <div className="absolute inset-0 bg-sky-50 flex items-center justify-center overflow-hidden">
                {/* Simulated streets, water, and park lines */}
                <div className="absolute inset-0 opacity-15" style={{
                  backgroundImage: "radial-gradient(circle, #0284c7 1px, transparent 1px)",
                  backgroundSize: "24px 24px"
                }} />
                <div className="absolute h-full w-24 bg-slate-200/40 rotate-45 left-1/4" />
                <div className="absolute h-full w-16 bg-slate-200/40 -rotate-45 right-1/4" />
                <div className="absolute h-24 w-full bg-blue-100/60 top-1/3" />

                {/* Central map pin indicator */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white shadow-xl animate-bounce">
                    <MapPin className="h-5 w-5" />
                    <span className="absolute -inset-1 rounded-full border-2 border-blue-600/40 animate-ping" />
                  </div>
                  <div className="mt-2 bg-slate-900 text-white px-3 py-1 rounded-xl text-[10px] font-bold tracking-wider uppercase shadow-md border border-slate-700">
                    Smart Haven HQ
                  </div>
                </div>
              </div>

              {/* Map Footer Overlay with Directions trigger */}
              <div className="absolute bottom-3 left-3 right-3 bg-white/90 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/50 shadow-lg flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700">Lahore / Karachi Express Ship Hub</span>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-600 hover:text-blue-700 font-bold hover:underline"
                >
                  Get Directions
                </a>
              </div>
            </div>
          </div>

          {/* Right Side: Message Submission Form */}
          <div className="lg:col-span-7">
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
              <h3 className="font-display text-xl font-bold text-slate-900 mb-6">Send Us A Quick Message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Bilal Khan"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">WhatsApp Number (Optional)</label>
                    <input
                      type="tel"
                      placeholder="e.g. 0333 1234567"
                      value={whatsappInput}
                      onChange={(e) => setWhatsappInput(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Email Address (Optional)</label>
                  <input
                    type="email"
                    placeholder="e.g. support@gmail.com"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Your Question or Custom Order Request *</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Describe what gadget or toy you're looking for, or any question regarding shipping..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSending}
                  className="w-full py-4 rounded-xl bg-slate-900 hover:bg-black text-white text-sm font-bold shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:bg-slate-400"
                >
                  {isSending ? (
                    <>
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Submit Form Details
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccessModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="w-full max-w-sm bg-white p-6 rounded-3xl text-center shadow-2xl relative"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-4">
                <CheckCircle className="h-8 w-8" />
              </div>
              <h3 className="font-display text-lg font-bold text-slate-900">Message Received!</h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                Thank you for contacting Smart Haven, <span className="font-semibold text-slate-800">Bilal</span>! Our support team will reach out to you via email or WhatsApp shortly.
              </p>
              <button
                onClick={() => setShowSuccessModal(false)}
                className="mt-5 w-full bg-slate-900 hover:bg-black text-white py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer"
              >
                Done
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
